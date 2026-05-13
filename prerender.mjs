/**
 * ZeraSpend — Static HTML pre-renderer
 * Uses Playwright to render each React route and saves self-contained HTML.
 * Run: node prerender.mjs
 */

import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const BASE_URL = 'http://localhost:3001';

const ROUTES = [
  { path: '/',              file: 'index.html',        title: 'Home' },
  { path: '/how-it-works', file: 'how-it-works.html',  title: 'How It Works' },
  { path: '/pricing',      file: 'pricing.html',       title: 'Pricing' },
  { path: '/contact',      file: 'contact.html',       title: 'Contact' },
  { path: '/privacy',      file: 'privacy.html',       title: 'Privacy Policy' },
  { path: '/terms',        file: 'terms.html',         title: 'Terms of Service' },
];

const OUT_DIR = join(__dirname, 'static-pages');

// ── helpers ─────────────────────────────────────────────────────────────────

/** Fetch a URL and return text. Returns empty string on failure. */
async function fetchText(url) {
  try {
    const r = await fetch(url);
    return r.ok ? await r.text() : '';
  } catch { return ''; }
}

/**
 * Given the raw HTML string, inline every <link rel="stylesheet"> and
 * every <script src="…"> with the actual file content so the page is
 * fully self-contained (no external deps except Google Fonts).
 */
async function inlineAssets(html, baseUrl) {
  // ── Inline stylesheets ──────────────────────────────────────────────────
  const styleRegex = /<link[^>]+rel=["']stylesheet["'][^>]*href=["']([^"']+)["'][^>]*\/?>/gi;
  const styleMatches = [...html.matchAll(styleRegex)];
  for (const match of styleMatches) {
    const href = match[1];
    if (href.startsWith('http') && !href.includes('localhost')) continue; // keep CDN fonts etc.
    const url = href.startsWith('http') ? href : `${baseUrl}${href.startsWith('/') ? '' : '/'}${href}`;
    const css = await fetchText(url);
    if (css) {
      html = html.replace(match[0], `<style data-inlined="${href}">${css}</style>`);
    }
  }

  // ── Inline scripts ──────────────────────────────────────────────────────
  const scriptRegex = /<script([^>]*?)src=["']([^"']+)["']([^>]*?)><\/script>/gi;
  const scriptMatches = [...html.matchAll(scriptRegex)];
  for (const match of scriptMatches) {
    const src = match[2];
    if (src.startsWith('http') && !src.includes('localhost')) continue;
    const url = src.startsWith('http') ? src : `${baseUrl}${src.startsWith('/') ? '' : '/'}${src}`;
    const js = await fetchText(url);
    if (js) {
      const attribs = (match[1] + match[3]).replace(/src=["'][^"']*["']/gi, '').trim();
      html = html.replace(match[0], `<script ${attribs} data-inlined="${src}">${js}</script>`);
    }
  }

  return html;
}

// ── main ─────────────────────────────────────────────────────────────────────

(async () => {
  console.log('\n🚀  ZeraSpend Static Prerenderer\n');

  if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    userAgent: 'Mozilla/5.0 (compatible; ZeraSpend-Prerenderer/1.0)',
  });

  for (const route of ROUTES) {
    console.log(`  Rendering ${route.title} (${route.path})…`);

    const page = await context.newPage();

    // Suppress noisy console output from the page
    page.on('console', () => {});
    page.on('pageerror', () => {});

    try {
      await page.goto(`${BASE_URL}${route.path}`, {
        waitUntil: 'networkidle',
        timeout: 30_000,
      });

      // Wait for Framer Motion initial animations to settle
      await page.waitForTimeout(1500);

      // ── Scroll through the entire page so all whileInView animations fire ──
      // Framer Motion uses IntersectionObserver; elements below the fold start
      // at opacity:0 and only become visible when scrolled into view.
      // We scroll incrementally to trigger every section before capturing.
      const pageHeight = await page.evaluate(() => document.body.scrollHeight);
      const viewportHeight = 900;
      let scrollPos = 0;
      while (scrollPos < pageHeight) {
        scrollPos = Math.min(scrollPos + viewportHeight, pageHeight);
        await page.evaluate((y) => window.scrollTo(0, y), scrollPos);
        await page.waitForTimeout(400); // let animations settle at each scroll position
      }
      // Scroll back to top for a clean capture
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(800);

      // Get the full serialised HTML
      let html = await page.content();

      // Fix all relative asset paths → absolute (so images load from anywhere)
      html = html.replace(
        /(src|href)=["']\/((?!\/)[^"']*?)["']/g,
        (_, attr, p) => `${attr}="${BASE_URL}/${p}"`
      );

      // Fix <link rel="stylesheet"> that Vite injects
      html = html.replace(
        /href=["'](\/[^"']+\.css)["']/g,
        (_, p) => `href="${BASE_URL}${p}"`
      );

      // Inline all local CSS + JS so the file is self-contained
      html = await inlineAssets(html, BASE_URL);

      // Patch <base> if missing so relative links resolve correctly when opened locally
      if (!/<base /i.test(html)) {
        html = html.replace('<head>', `<head>\n  <base href="${BASE_URL}/">`);
      }

      const outPath = join(OUT_DIR, route.file);
      writeFileSync(outPath, html, 'utf-8');
      console.log(`  ✅  Saved → static-pages/${route.file}  (${(html.length / 1024).toFixed(0)} KB)`);
    } catch (err) {
      console.error(`  ❌  Failed: ${route.path}`, err.message);
    } finally {
      await page.close();
    }
  }

  await browser.close();
  console.log('\n✨  All pages rendered into static-pages/\n');
})();
