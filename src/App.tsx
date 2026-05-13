import { motion, AnimatePresence } from 'motion/react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  ShieldCheck, 
  Sparkles, 
  Database, 
  TrendingUp, 
  CloudCheck, 
  Mail, 
  RefreshCw, 
  Quote, 
  Globe, 
  AtSign, 
  ChevronRight,
  ArrowRight,
  User,
  Banknote,
  FileText,
  Calendar,
  Calculator,
  ShieldAlert,
  X,
  Check,
  Building2,
  Rocket,
  Briefcase,
  AlertTriangle,
  MailPlus,
  BrainCircuit,
  Receipt,
  Target,
  BarChart3,
  Tag,
  Lock,
  ScrollText,
  FileSignature,
  Layers,
  Activity,
  LayoutDashboard,
  Zap,
  Users,
  Cloud,
  Menu,
  FileCheck,
  ChevronDown,
  CirclePlus,
  ArrowUpRight,
  Plus,
  Search,
  Inbox,
  CheckCircle2,
  Save,
  History,
  Bell,
  FileUp,
  Send,
  Eye,
  Clock,
  ArrowDown,
  Linkedin
} from 'lucide-react';
import React, { useState, useEffect } from 'react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" }
};

const stagger = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.1 }
};

function SEO({ title, description }: { title: string, description: string }) {
  useEffect(() => {
    document.title = title;
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    } else {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      metaDescription.setAttribute('content', description);
      document.head.appendChild(metaDescription);
    }
  }, [title, description]);
  return null;
}

function DemoPage({ onBack }: { onBack: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const form = e.target as HTMLFormElement;
    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/meengrjl", {
        method: "POST",
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setIsSuccess(true);
        setTimeout(() => {
          onBack();
        }, 3500);
      } else {
        alert("Oops! There was a problem submitting your request. Please try again.");
      }
    } catch (error) {
      alert("Oops! There was a network problem. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-6 selection:bg-primary-container">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }} 
          className="text-center space-y-6 max-w-md p-12 bg-white rounded-[2.5rem] tinted-shadow border border-slate-100"
        >
          <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-black tracking-tighter">Request Received!</h2>
          <p className="text-on-surface-variant font-medium text-lg leading-relaxed">
            Thanks for your interest. We'll be in touch within 24 hours to schedule your personalized walkthrough.
          </p>
          <div className="pt-4">
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
               <motion.div 
                 initial={{ width: 0 }} 
                 animate={{ width: "100%" }} 
                 transition={{ duration: 3.5, ease: "linear" }}
                 className="h-full bg-primary" 
               />
            </div>
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mt-4">Redirecting to home...</p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface selection:bg-primary-container selection:text-primary-dim">

      <div className="max-w-6xl mx-auto px-6 py-20 md:py-32 grid lg:grid-cols-2 gap-16 items-center min-h-screen">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
          <div className="flex items-center gap-3 mb-8">
            <img src="/ZeraSpend Logo v1.svg" alt="ZeraSpend Logo" className="h-10 w-auto object-contain" />
            <span className="text-3xl font-extrabold tracking-tighter text-slate-900">ZeraSpend</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter leading-tight mb-6">
            See how much you can <span className="text-primary">recover.</span>
          </h2>
          <p className="text-lg text-on-surface-variant mb-12 max-w-md leading-relaxed">
            Schedule a personalized walkthrough of ZeraSpend. We'll analyze a sample of your invoices and show you exactly where vendors are overcharging.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary"><ShieldCheck className="w-6 h-6" /></div>
              <div className="font-bold">Zero risk, 100% confidential.</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary"><Sparkles className="w-6 h-6" /></div>
              <div className="font-bold">Takes less than 15 minutes.</div>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-8 md:p-12 rounded-[2rem] tinted-shadow border border-slate-100">
          <h3 className="text-2xl font-extrabold mb-8">Book your session</h3>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-on-surface-variant">Full Name</label>
              <input name="name" required className="w-full px-6 py-4 bg-surface-container-low rounded-xl font-medium focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all outline-none" placeholder="Sarah Chen" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-on-surface-variant">Work Email</label>
              <input name="email" required type="email" className="w-full px-6 py-4 bg-surface-container-low rounded-xl font-medium focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all outline-none" placeholder="sarah@company.com" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-on-surface-variant">Company Name</label>
              <input name="company" required className="w-full px-6 py-4 bg-surface-container-low rounded-xl font-medium focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all outline-none" placeholder="Acme Corp" />
            </div>
            <button 
              disabled={isSubmitting}
              className={`w-full py-5 text-white rounded-xl font-bold text-lg hover:scale-[1.02] active:scale-95 transition-all tinted-shadow mt-4 flex items-center justify-center gap-3 ${isSubmitting ? 'bg-slate-400 cursor-not-allowed' : 'primary-gradient'}`}
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Sending...
                </>
              ) : (
                'Schedule Walkthrough'
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

function PrivacyPage({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-slate-50 selection:bg-primary-container selection:text-primary-dim font-sans text-slate-900">
      <SEO 
        title="Privacy Policy | ZeraSpend" 
        description="Read ZeraSpend's privacy policy to understand how we protect your data, secure your invoices, and maintain confidentiality." 
      />

      <div className="pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-[2.5rem] p-8 md:p-16 shadow-xl border border-slate-200">
            <div className="mb-12 border-b border-slate-100 pb-12 text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-4">Privacy Policy</h2>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Effective Date: May 5, 2026</p>
            </div>

            <div className="prose prose-slate prose-lg max-w-none space-y-16">
              <section>
                <h2 className="text-2xl font-extrabold mb-6 flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm">1</div> Overview</h2>
                <p className="text-slate-600 leading-relaxed">
                  ZeraSpend ("we," "our," or "us") is built on the foundation of financial transparency, and that extends to how we handle your data. We believe that your financial intelligence is your most valuable asset, and our role is strictly as its protector. This Privacy Policy is designed to provide you with a clear, comprehensive understanding of how we collect, use, and safeguard your information when you interact with our autonomous auditing platform.
                </p>
                <p className="text-slate-600 leading-relaxed mt-4">
                  Our core philosophy is <strong>Data Minimization</strong>: we only collect what is strictly necessary to run our audit algorithms and recover your overcharges. We do not participate in data brokerage, and we never will. By using our services, you are trusting us with your business's financial data, and we take that responsibility with extreme seriousness.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-extrabold mb-8 flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm">2</div> Information We Collect</h2>
                <p className="text-slate-600 leading-relaxed mb-8">
                  To provide real-time invoice checks before payment, we require access to certain financial documents. Unlike traditional tools that scan your entire inbox, ZeraSpend is designed to isolate only vendor-related communications. We collect information through two primary channels: direct provision and automated system logs.
                </p>
                
                <h3 className="text-xl font-bold mb-4 text-slate-800">Information you provide to us:</h3>
                <div className="overflow-x-auto rounded-2xl border border-slate-100 mb-8">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50">
                        <th className="p-4 font-bold text-slate-900 border-b border-slate-100">Category</th>
                        <th className="p-4 font-bold text-slate-900 border-b border-slate-100">Specific Examples</th>
                        <th className="p-4 font-bold text-slate-900 border-b border-slate-100">Purpose</th>
                      </tr>
                    </thead>
                    <tbody className="text-slate-600 text-sm">
                      <tr>
                        <td className="p-4 border-b border-slate-50 font-bold">Identity Data</td>
                        <td className="p-4 border-b border-slate-50">Legal name, business email, job title</td>
                        <td className="p-4 border-b border-slate-50">Account management & communication</td>
                      </tr>
                      <tr>
                        <td className="p-4 border-b border-slate-50 font-bold">Contract Data</td>
                        <td className="p-4 border-b border-slate-50 text-error font-medium">MSAs, SOWs, pricing exhibits (PDF/DOCX)</td>
                        <td className="p-4 border-b border-slate-50 font-bold text-slate-900">The "Baseline" for all audits</td>
                      </tr>
                      <tr>
                        <td className="p-4 border-b border-slate-50 font-bold">Transaction Data</td>
                        <td className="p-4 border-b border-slate-50">Vendor invoices, credit notes, receipts</td>
                        <td className="p-4 border-b border-slate-50">Detecting errors vs. contracts</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-bold">Financial Data</td>
                        <td className="p-4">Payment method (Stripe), billing address</td>
                        <td className="p-4">Processing ZeraSpend subscriptions</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-slate-500 text-sm italic border-l-4 border-primary/20 pl-4 py-2 bg-primary/5 rounded-r-lg">
                  <strong>Technical Note:</strong> When you connect your email, we do not download your personal messages. Our AI filters for "Invoice," "Bill," or "Statement" identifiers and only processes those specific attachments.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-extrabold mb-8 flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm">3</div> How We Use Your Information</h2>
                <p className="text-slate-600 leading-relaxed mb-8">
                  The primary use of your data is the operation of our <strong>Real-time Invoice Check Engine</strong>. This engine performs a multi-layer comparison between your ingested contracts and real-time invoices.
                </p>

                <div className="grid md:grid-cols-2 gap-6 mb-12">
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                    <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-primary" /> Contract Enforcement</h4>
                    <p className="text-sm text-slate-500">We extract line-item rates from your contracts and verify every invoice matches these terms exactly.</p>
                  </div>
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                    <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-primary" /> Auto-Dispute Engine</h4>
                    <p className="text-sm text-slate-500">If an error is flagged, we use your communication data to draft and send dispute emails to vendors on your behalf.</p>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-slate-100">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50">
                        <th className="p-4 font-bold text-slate-900 border-b border-slate-100">Business Use Case</th>
                        <th className="p-4 font-bold text-slate-900 border-b border-slate-100">Detailed Explanation</th>
                      </tr>
                    </thead>
                    <tbody className="text-slate-600 text-sm">
                      {[
                        ["AI Model Optimization", "We use anonymized, aggregated error patterns to improve our detection accuracy. Your specific PII (Personally Identifiable Information) is never used for training."],
                        ["Revenue Recovery", "Processing data to calculate potential savings and generating recovery reports for your finance team."],
                        ["Platform Security", "Monitoring log data to prevent unauthorized access or system-wide anomalies."],
                        ["Legal Compliance", "Retaining billing records for tax purposes as required by Indian and international law."]
                      ].map(([p, e], i) => (
                        <tr key={i}>
                          <td className="p-4 border-b border-slate-50 font-bold text-slate-800">{p}</td>
                          <td className="p-4 border-b border-slate-50">{e}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-extrabold mb-8 flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm">4</div> Data Security & Protection</h2>
                <p className="text-slate-600 leading-relaxed mb-8">
                  We employ a <strong>"Defense-in-Depth"</strong> strategy to ensure your financial documents are as secure as they would be in a high-security vault. We treat every piece of data as mission-critical.
                </p>
                
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  {[
                    { icon: <ShieldCheck />, title: "Encryption", desc: "AES-256 for data at rest and TLS 1.3 for data in transit." },
                    { icon: <Database />, title: "Isolation", desc: "Customer data is stored in logically separated containers." },
                    { icon: <RefreshCw />, title: "Backups", desc: "Automated, encrypted daily backups with 99.99% durability." }
                  ].map((s, i) => (
                    <div key={i} className="p-6 rounded-2xl border border-slate-100 bg-white shadow-sm">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">{s.icon}</div>
                      <h4 className="font-bold text-slate-900 mb-2">{s.title}</h4>
                      <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
                    </div>
                  ))}
                </div>

                <p className="text-slate-600 leading-relaxed text-sm">
                  Internal access to customer data is strictly limited. Only a subset of our engineering team has access to production databases, and all access is logged, audited, and requires multi-factor authentication (MFA). We conduct quarterly security audits and vulnerability assessments to stay ahead of emerging threats.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-extrabold mb-8 flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm">5</div> How We Share Your Information</h2>
                <p className="text-slate-600 leading-relaxed mb-6 font-bold text-xl">We do not sell your data. Ever.</p>
                <p className="text-slate-600 leading-relaxed mb-8">
                  ZeraSpend only shares data with third-party service providers who are essential to our infrastructure. These partners are bound by strict data processing agreements (DPAs) that prohibit them from using your data for any other purpose.
                </p>
                <div className="overflow-x-auto rounded-2xl border border-slate-100">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50">
                        <th className="p-4 font-bold text-slate-900 border-b border-slate-100">Partner Category</th>
                        <th className="p-4 font-bold text-slate-900 border-b border-slate-100">What they do</th>
                      </tr>
                    </thead>
                    <tbody className="text-slate-600 text-sm">
                      {[
                        ["AI Infrastructure", "OpenAI/Google Gemini: We use their secure APIs to structure unstructured PDF data. They are legally barred from using our API calls to train their generic models."],
                        ["Cloud Hosting", "Firebase/GCP: Our primary infrastructure where your data is stored in encrypted databases."],
                        ["Transactional Email", "Resend/SendGrid: Used to deliver your audit reports and vendor dispute notifications."],
                        ["Subscription Management", "Stripe: Handles your payments using bank-grade security; we never see your full credit card number."]
                      ].map(([r, w], i) => (
                        <tr key={i}>
                          <td className="p-4 border-b border-slate-50 font-bold text-slate-800">{r}</td>
                          <td className="p-4 border-b border-slate-50">{w}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-extrabold mb-8 flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm">6</div> International Compliance</h2>
                <p className="text-slate-600 leading-relaxed mb-8">
                  While ZeraSpend is based in India, we adhere to the highest global standards for data protection, including the principles outlined in the GDPR (Europe) and CCPA (California).
                </p>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-800"><Globe className="w-5 h-5 text-primary" /> GDPR Rights</h3>
                    <p className="text-slate-600 text-sm mb-4 leading-relaxed">If you are an EU resident, you have the "Right to be Forgotten" (Erasure) and the Right to Data Portability. We provide dedicated workflows for you to export your entire audit history in machine-readable formats.</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-800"><ShieldCheck className="w-5 h-5 text-primary" /> CCPA Protection</h3>
                    <p className="text-slate-600 text-sm mb-4 leading-relaxed">California residents can request a report of all data collected about them and have a right to non-discrimination for exercising these privacy choices.</p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-extrabold mb-8 flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm">7</div> Contact & Data Requests</h2>
                <p className="text-slate-600 leading-relaxed mb-8">
                  If you have any questions regarding this policy, or if you wish to request the deletion of your account and all associated data, please contact our Data Protection Officer.
                </p>
                <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-primary"><Mail className="w-6 h-6" /></div>
                      <div>
                        <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">Primary Contact</div>
                        <div className="text-xl font-bold">privacy@zeraspend.com</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-primary"><Globe className="w-6 h-6" /></div>
                      <div>
                        <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">Office Address</div>
                        <div className="text-xl font-bold">ZeraSpend HQ, India</div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
                </div>
              </section>
            </div>
            
            <div className="mt-16 pt-8 border-t border-slate-100 text-center">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest leading-loose">
                Last updated: May 5, 2026 <br />
                © 2026 ZeraSpend. All rights reserved.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <footer className="py-12 px-6 text-center">
        <button onClick={onBack} className="text-slate-400 hover:text-primary font-bold transition-colors flex items-center gap-2 mx-auto">
          <ArrowRight className="w-4 h-4 rotate-180" /> Return to Home
        </button>
      </footer>
    </div>
  );
}

function AboutPage({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-white selection:bg-primary-container selection:text-primary-dim">
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:py-8 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src="/ZeraSpend Logo v1.svg" alt="ZeraSpend Logo" className="h-8 w-auto object-contain" />
            <span className="text-xl font-extrabold tracking-tighter text-slate-900">ZeraSpend</span>
          </div>
          <button onClick={onBack} className="text-slate-600 hover:text-primary font-bold flex items-center gap-2 transition-colors px-4 py-2 rounded-full hover:bg-slate-50">
            <ArrowRight className="w-5 h-5 rotate-180" /> Back to Home
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-tight mb-8">
              We built ZeraSpend because we were tired of watching companies <span className="text-primary">overpay vendors.</span>
            </h2>
            <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-medium">
              Every month, thousands of small businesses lose 2–5% of their vendor spend to billing errors, price creep, and contract violations. We decided to fix that — with AI.
            </p>
          </motion.div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-20 md:py-32 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <div className="text-error font-extrabold tracking-widest uppercase text-xs mb-4">The Problem</div>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-6">The $50 Billion Blind Spot</h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>Every year, companies overpay vendors by an estimated $50 billion. Not because they don't care. But because manual invoice review simply cannot catch every error.</p>
                <p>Price creep happens slowly. Duplicate invoices slip through. Contract rates get ignored. And by the time someone notices, the money is already gone.</p>
                <p>Traditional AP automation is too expensive ($500+/month) and too complex for most small businesses. Spreadsheets are error-prone.</p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-100">
              <div className="space-y-8">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-error/10 text-error flex items-center justify-center shrink-0"><AlertTriangle /></div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xl mb-1">Manual Blind Spots</h4>
                    <p className="text-slate-500">Humans miss subtle price changes and complex contract violations.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-error/10 text-error flex items-center justify-center shrink-0"><ShieldAlert /></div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xl mb-1">Price Creep</h4>
                    <p className="text-slate-500">Vendors increase rates by 2-3% without formal notice.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-error/10 text-error flex items-center justify-center shrink-0"><Database /></div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xl mb-1">Scale Issues</h4>
                    <p className="text-slate-500">Traditional tools are built for enterprise budgets, not SMBs.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Solution Section */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} className="order-2 md:order-1 bg-primary p-8 md:p-12 rounded-[2.5rem] text-white shadow-2xl">
              <div className="space-y-8">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-white/10 text-white flex items-center justify-center shrink-0"><Sparkles /></div>
                  <div>
                    <h4 className="font-bold text-white text-xl mb-1">Real-time invoice checks before payment</h4>
                    <p className="text-primary-container">We compare invoices with your contracts, past pricing, and purchase records.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-white/10 text-white flex items-center justify-center shrink-0"><Banknote /></div>
                  <div>
                    <h4 className="font-bold text-white text-xl mb-1">Auto-Recovery</h4>
                    <p className="text-primary-container">We generate dispute-ready reports for your team to review and send, keeping you in full control.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-white/10 text-white flex items-center justify-center shrink-0"><ShieldCheck /></div>
                  <div>
                    <h4 className="font-bold text-white text-xl mb-1">Zero Risk</h4>
                    <p className="text-primary-container">Setup in minutes. See results in weeks.</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div {...fadeIn} className="order-1 md:order-2">
              <div className="text-primary font-extrabold tracking-widest uppercase text-xs mb-4">The Solution</div>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-6">Real-time invoice checks. Before payment.</h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>ZeraSpend is the world's simplest overcharge detection tool. Connect your email. Upload your contracts. Our AI does the rest.</p>
                <p>We make sure vendors charge exactly what you agreed. We compare invoices with your contracts, past pricing, and purchase records — line by line. Price mismatches, duplicate charges, expired rates, unauthorized fees. We catch them all before you pay.</p>
                <p>When we find an error, we generate a dispute-ready report for your team to review and send. You maintain full control over your vendor communications.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Founder Story Section */}
      <section className="py-20 md:py-32 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <div className="text-primary-container font-extrabold tracking-widest uppercase text-xs mb-4">Founder Story</div>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-8 leading-tight">From frustration <br className="hidden md:block" /> to solution.</h2>
              <div className="space-y-6 text-lg text-slate-400 leading-relaxed">
                <p>ZeraSpend was founded by <span className="text-white font-bold">Umesh Solse</span>, who experienced vendor overcharges firsthand while helping small businesses with their finances.</p>
                <p>He noticed that every month, companies were paying thousands of dollars more than their contracts allowed. When he tried to find a tool to fix it, everything was either too expensive, too complex, or didn't actually compare invoices to contracts.</p>
                <p>So he built ZeraSpend. Simple. Affordable. Effective.</p>
                <p>Today, ZeraSpend helps small and medium businesses protect their margins from vendor billing errors. And we are just getting started.</p>
              </div>
            </motion.div>
            <motion.div {...fadeIn} className="bg-white/5 border border-white/10 p-8 md:p-12 rounded-[2.5rem] relative">
              <Quote className="w-12 h-12 text-primary mb-8 opacity-50" />
              <blockquote className="text-2xl md:text-3xl font-bold tracking-tight italic leading-relaxed mb-8">
                "I built ZeraSpend for the business I wished existed when I needed it."
              </blockquote>
              <div className="flex items-center gap-6 md:gap-12">
                <div className="flex flex-col items-center md:items-start gap-4">
                  <div className="relative w-48 h-48 md:w-64 md:h-64 mb-6">
                    <img 
                      src="/Founder profile 1.png" 
                      alt="Umesh Solse" 
                      className="w-full h-full object-cover rounded-[2.5rem] border-8 border-white/5 shadow-2xl" 
                    />
                    <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-primary rounded-xl flex items-center justify-center border-4 border-slate-900 shadow-xl">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="text-center md:text-left">
                    <div className="text-xl font-bold">Umesh Solse</div>
                    <div className="text-slate-400 font-medium">Founder, ZeraSpend</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-24 md:py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div {...fadeIn} className="mb-20">
            <div className="text-primary font-extrabold tracking-widest uppercase text-xs mb-4">Our DNA</div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter">The Values That Drive Us</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div {...fadeIn} transition={{ delay: 0.1 }} className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 hover:border-primary/20 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6"><ShieldCheck /></div>
              <h4 className="text-xl font-bold mb-3">Radical Transparency</h4>
              <p className="text-slate-500 leading-relaxed">No hidden fees. No complex contracts. We show you exactly where every cent is going.</p>
            </motion.div>
            <motion.div {...fadeIn} transition={{ delay: 0.2 }} className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 hover:border-primary/20 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6"><Rocket /></div>
              <h4 className="text-xl font-bold mb-3">Relentless Efficiency</h4>
              <p className="text-slate-500 leading-relaxed">We automate the boring stuff so you can focus on growing your business, not auditing ledgers.</p>
            </motion.div>
            <motion.div {...fadeIn} transition={{ delay: 0.3 }} className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 hover:border-primary/20 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6"><Globe /></div>
              <h4 className="text-xl font-bold mb-3">Global Accessibility</h4>
              <p className="text-slate-500 leading-relaxed">Enterprise-grade financial tools, made affordable for every small business on the planet.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 md:py-40 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeIn}>
            <div className="text-primary font-extrabold tracking-widest uppercase text-xs mb-8">Our Mission</div>
            <h2 className="text-3xl md:text-6xl font-extrabold tracking-tighter leading-tight mb-12">
              Make overpaying vendors impossible for small businesses.
            </h2>
            <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-medium mb-16">
              We believe every company — regardless of size — deserves protection from billing errors. We make sure vendors charge exactly what you agreed.
            </p>
            <div className="inline-flex flex-col md:flex-row items-center gap-6 md:gap-12">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400"><Globe className="w-5 h-5" /></div>
                <span className="font-bold text-slate-900">Based in India. Serving worldwide.</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400"><ShieldCheck className="w-5 h-5" /></div>
                <span className="font-bold text-slate-900">AES-256 Encryption & TLS 1.3</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400"><Rocket className="w-5 h-5" /></div>
                <span className="font-bold text-slate-900">14-Day Free Trial</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Simple Footer for About Page */}
      <footer className="py-12 border-t border-slate-100 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
            <img src="/ZeraSpend Logo v1.svg" alt="ZeraSpend Logo" className="h-6 w-auto object-contain" />
            <span className="text-sm font-extrabold tracking-tighter text-slate-900">ZeraSpend</span>
          </div>
          <div className="flex gap-8">
            <button onClick={onBack} className="text-slate-500 hover:text-primary text-sm font-bold transition-colors">Home</button>
            <Link to="/features" onClick={() => window.scrollTo(0,0)} className="text-slate-500 hover:text-primary text-sm font-bold transition-colors">Features</Link>
            <Link to="/privacy" onClick={() => window.scrollTo(0,0)} className="text-slate-500 hover:text-primary text-sm font-bold transition-colors">Privacy</Link>
          </div>
          <p className="text-slate-400 font-bold text-[10px]">© 2026 ZeraSpend. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function SecurityPage({ onBack, onBookDemo }: { onBack: () => void, onBookDemo: () => void }) {
  return (
    <div className="min-h-screen bg-white selection:bg-primary-container selection:text-primary-dim font-sans text-slate-900 overflow-x-hidden">

      {/* Hero Section */}
      <section className="pt-48 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-8 text-slate-900">
            Your Data Stays Yours. Always.
          </h2>
          <p className="text-lg md:text-xl text-slate-500 font-medium max-w-2xl mx-auto mb-20">
            ZeraSpend reads invoices and contracts. Nothing else. No bank access. No automatic actions. No surprises.
          </p>

          {/* Hero Animation */}
          <div className="relative max-w-2xl mx-auto px-4 md:px-12 mb-12">
            <div className="flex justify-between items-center relative z-10">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl flex items-center justify-center border border-slate-100 shadow-sm"
              >
                <FileText className="w-8 h-8 md:w-10 md:h-10 text-slate-400" />
              </motion.div>

              <div className="flex-1 px-4 relative">
                <div className="h-[2px] w-full border-t-2 border-dotted border-slate-200" />
                <motion.div 
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-white border-2 border-slate-200 rounded-full flex items-center justify-center shadow-sm"
                >
                  <Lock className="w-3 h-3 text-primary" />
                </motion.div>
              </div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="w-20 h-20 md:w-24 md:h-24 bg-primary/5 rounded-3xl flex items-center justify-center border border-primary/10 shadow-xl shadow-primary/5 ring-4 ring-white"
              >
                <ShieldCheck className="w-10 h-10 md:w-12 md:h-12 text-primary" />
              </motion.div>

              <div className="flex-1 px-4 relative">
                <div className="h-[2px] w-full border-t-2 border-dotted border-slate-200" />
                <motion.div 
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.4 }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-white border-2 border-slate-200 rounded-full flex items-center justify-center shadow-sm"
                >
                  <Lock className="w-3 h-3 text-primary" />
                </motion.div>
              </div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.0, duration: 0.5 }}
                className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl flex items-center justify-center border border-slate-100 shadow-sm"
              >
                <LayoutDashboard className="w-8 h-8 md:w-10 md:h-10 text-slate-400" />
              </motion.div>
            </div>
            <p className="text-center mt-12 text-slate-400 text-sm font-bold tracking-tight">Your data flows in one direction — into insight, never out.</p>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="bg-slate-50 border-y border-slate-100 py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center items-center gap-x-8 md:gap-x-12 gap-y-4">
            {[
              "256-bit encryption",
              "Zero third party data sharing",
              "You approve every action",
              "Full audit trail"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-x-8 md:gap-x-12">
                <span className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-500">{text}</span>
                {i < 3 && <div className="hidden md:block w-[1px] h-4 bg-slate-200" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 1 — What We Actually Access */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-16 text-center">We only see what you show us.</h2>
          <div className="grid md:grid-cols-2 gap-px bg-slate-200 rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200">
            {/* Left Column: What we access */}
            <div className="bg-white p-10 md:p-14">
              <h4 className="text-emerald-600 font-black uppercase tracking-widest text-[11px] mb-10">What we access</h4>
              <div className="space-y-8">
                {[
                  "Invoice PDFs you upload or forward",
                  "Contracts you upload to your vendor library",
                  "Audit reports we generate for your team"
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.15 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-4"
                  >
                    <Check className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="font-bold text-slate-700 leading-snug">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Column: What we never touch */}
            <div className="bg-white p-10 md:p-14">
              <h4 className="text-red-500 font-black uppercase tracking-widest text-[11px] mb-10">What we never touch</h4>
              <div className="space-y-8">
                {[
                  "Your bank accounts or payment systems",
                  "Your accounting software or ERP",
                  "Your email account contents beyond invoices",
                  "Any data from third parties"
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.15 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-4"
                  >
                    <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    <span className="font-bold text-slate-700 leading-snug">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
          <p className="text-center mt-12 text-slate-400 font-medium text-sm">
            "You upload the documents. We analyse them. You see the results. That is the entire data flow."
          </p>
        </div>
      </section>

      {/* Section 2 — How Your Data Is Protected */}
      <section className="py-24 md:py-32 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-20 text-center">Protected at every step.</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { 
                icon: <Lock className="w-6 h-6" />, 
                title: "Encrypted in transit", 
                desc: "Every file you send to ZeraSpend travels over HTTPS. Unencrypted connections are blocked entirely." 
              },
              { 
                icon: <ShieldCheck className="w-6 h-6" />, 
                title: "Encrypted at rest", 
                desc: "Your invoices and contracts are stored with AES-256 encryption — the same standard used by banks." 
              },
              { 
                icon: <Users className="w-6 h-6" />, 
                title: "Access controls", 
                desc: "Only team members you invite can view your audit data. No one else — including us — can access your documents without your permission." 
              },
              { 
                icon: <Cloud className="w-6 h-6" />, 
                title: "Secure infrastructure", 
                desc: "ZeraSpend runs on enterprise-grade cloud infrastructure with automatic security patching and 99.9% uptime." 
              }
            ].map((card, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-200 hover:shadow-2xl transition-all group hover:-translate-y-1"
              >
                <div className="flex flex-col md:flex-row items-start gap-6">
                  <motion.div 
                    initial={{ scale: 1 }}
                    whileInView={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 0.6, delay: 0.5 + (i * 0.1) }}
                    viewport={{ once: true }}
                    className="w-14 h-14 bg-primary/5 text-primary rounded-2xl flex items-center justify-center shrink-0"
                  >
                    {card.icon}
                  </motion.div>
                  <div>
                    <h4 className="text-xl font-bold mb-3">{card.title}</h4>
                    <p className="text-slate-500 font-medium leading-relaxed">{card.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — What We Never Do */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-6 text-slate-900">Our hard limits. Non-negotiable.</h2>
            <p className="text-lg text-slate-500 font-medium">These are not policies that can change. They are architectural constraints built into how ZeraSpend works.</p>
          </div>
          <div className="space-y-4">
            {[
              "We never access your bank accounts or payment systems.",
              "We never send emails on your behalf without your explicit approval.",
              "We never modify your accounting records or ERP data.",
              "We never share your documents or audit results with any third party."
            ].map((text, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="flex items-center gap-6 p-8 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-red-100 transition-colors"
              >
                <motion.div 
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.2 + 0.5 }}
                  viewport={{ once: true }}
                  className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center shrink-0"
                >
                  <X className="w-4 h-4 text-red-500" />
                </motion.div>
                <span className="text-lg font-bold text-slate-900">{text}</span>
              </motion.div>
            ))}
          </div>
          <p className="text-center mt-12 text-slate-400 text-sm font-bold italic">
            "Every dispute email is drafted by our AI and reviewed by you before anything is sent. You have final say. Always."
          </p>
        </div>
      </section>

      {/* Section 4 — You Stay In Control */}
      <section className="py-24 md:py-32 px-6 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-6">Assistance, not automation.</h2>
            <p className="text-lg text-slate-500 font-medium">ZeraSpend surfaces the issues. Your team makes the decisions.</p>
          </div>

          <div className="relative">
            {/* Drawing Line */}
            <div className="hidden md:block absolute top-[40px] left-[15%] right-[15%] h-[2px] bg-slate-200 -z-0">
              <motion.div 
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="h-full bg-primary origin-left"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-16 relative z-10">
              {[
                { 
                  title: "AI flags the issue", 
                  desc: "Every overcharge, rate mismatch, and unlisted fee is identified and documented with the exact contract clause being violated." 
                },
                { 
                  title: "You review the evidence", 
                  desc: "Your finance team sees the full audit report — what was billed, what was contracted, and exactly what the discrepancy is." 
                },
                { 
                  title: "You decide the action", 
                  desc: "Approve the dispute email, edit it, or dismiss the flag entirely. Nothing leaves ZeraSpend without your sign-off." 
                }
              ].map((step, i) => (
                <div key={i} className="text-center flex flex-col items-center">
                  <motion.div 
                    initial={{ backgroundColor: "#f8fafc", color: "#94a3b8" }}
                    whileInView={{ backgroundColor: "#6a37d4", color: "#ffffff" }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 * i, duration: 0.5 }}
                    className="w-20 h-20 rounded-[2rem] flex items-center justify-center mb-8 shadow-xl font-black text-2xl"
                  >
                    {i + 1}
                  </motion.div>
                  <h4 className="text-xl font-bold mb-4">{step.title}</h4>
                  <p className="text-slate-500 font-medium leading-relaxed text-sm max-w-[280px]">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 — Audit Trail */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-6">Full visibility. Nothing hidden.</h2>
            <p className="text-lg text-slate-500 font-medium">Every action ZeraSpend takes is logged and available to your team at any time.</p>
          </div>

          <div className="relative pl-10 md:pl-16">
            {/* Vertical Line */}
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-slate-100 origin-top">
              <motion.div 
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "linear" }}
                className="h-full bg-primary"
              />
            </div>

            <div className="space-y-20">
              {[
                "Every invoice received is logged with timestamp and source",
                "Every audit result is saved with the full AI reasoning",
                "Every overcharge flagged is documented with the contract reference",
                "Every dispute draft is stored whether sent or dismissed"
              ].map((text, i) => (
                <div key={i} className="relative">
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.35 }}
                    className="absolute -left-[49px] md:-left-[73px] top-1.5 w-4 h-4 rounded-full bg-primary border-4 border-white shadow-lg"
                  />
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.35, duration: 0.5 }}
                    className="text-lg md:text-2xl font-bold text-slate-800 leading-tight"
                  >
                    {text}
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
          <p className="text-center mt-24 text-slate-400 font-bold text-sm tracking-tight">"You can export your full audit history at any time. Your data, your records."</p>
        </div>
      </section>

      {/* Section 6 — Works With What You Have */}
      <section className="py-24 md:py-32 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold tracking-tighter mb-20">No changes to your existing workflow.</h2>
          <div className="grid md:grid-cols-3 gap-16">
            {[
              { icon: <Mail className="w-10 h-10" />, text: "Forward invoices from any email client" },
              { icon: <Briefcase className="w-10 h-10" />, text: "No ERP changes required" },
              { icon: <Zap className="w-10 h-10" />, text: "Operational in under 2 minutes" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="flex flex-col items-center gap-6"
              >
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-slate-300 shadow-xl border border-slate-100 group hover:text-primary transition-colors">
                  {item.icon}
                </div>
                <p className="font-bold text-slate-600 text-sm max-w-[180px] leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-40 px-6 bg-[#1a0f44] relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-8 text-white">Secure your invoice workflow today.</h2>
            <p className="text-xl text-primary-container/80 mb-12 font-medium max-w-2xl mx-auto">
              Start detecting overcharges without changing your systems or sharing more than you are comfortable with.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={onBookDemo} className="w-full sm:w-auto px-10 py-5 bg-white text-[#1a0f44] rounded-full font-bold text-lg hover:scale-105 transition-all shadow-2xl">
                Start Free Audit
              </button>
              <button onClick={onBookDemo} className="w-full sm:w-auto px-10 py-5 bg-transparent text-white border-2 border-white/20 rounded-full font-bold text-lg hover:bg-white/10 transition-all">
                Book a Demo
              </button>
            </div>
            <p className="mt-10 text-white/30 text-[10px] font-black uppercase tracking-[0.2em]">
              No account required to start. Upload one invoice and one contract and we will show you what we find.
            </p>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -mr-64 -mt-64" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] -ml-64 -mb-64" />
      </section>

      <footer className="py-12 border-t border-white/5 bg-[#1a0f44] text-center">
        <button onClick={onBack} className="text-white/30 hover:text-white font-bold transition-colors flex items-center gap-2 mx-auto text-sm uppercase tracking-widest">
          <ArrowRight className="w-4 h-4 rotate-180" /> Return to Home
        </button>
      </footer>
    </div>
  );
}

const AUDIT_ISSUES = [
  { id: 1, type: "Rate Mismatch", line: "Cloud Infrastructure — 3 node cluster", contract: "$4,200 / month", invoice: "$4,500 / month", diff: "+$300 overcharged", amount: 300, trigger: 10 },
  { id: 2, type: "User Count Error", line: "Named User Licences", contract: "15 users at $22 each", invoice: "18 users at $22 each", diff: "+$66 overcharged — 3 unlicensed users billed", amount: 66, trigger: 25 },
  { id: 3, type: "Rate Mismatch", line: "DevOps Overtime Hours", contract: "$118.75 / hour", invoice: "$125.00 / hour", diff: "+$74.70 overcharged across 12 hours", amount: 74.70, trigger: 40 },
  { id: 4, type: "Missing Pre-Approval", line: "Emergency On-Call DevOps — INC-0291", contract: "Pre-approval required in writing before billing", invoice: "3 hours billed — no approval on file", diff: "$630.00 disputable — no written authorisation found", amount: 630, trigger: 55, disputable: true },
  { id: 5, type: "Unlisted Charge", line: "Infrastructure Expansion Setup Fee", contract: "No setup fees mentioned anywhere in contract", invoice: "$1,200 one-time charge", diff: "$1,200 fully disputable — not in contract", amount: 1200, trigger: 70, disputable: true },
  { id: 6, type: "Already Included", line: "Monthly Penetration Testing Report", contract: "Included free — Section 1.2", invoice: "$450 billed separately", diff: "$450 overcharged — service is included in base fee", amount: 450, trigger: 80 },
  { id: 7, type: "Unapproved Service", line: "Ad-Hoc Custom Report — Benchmark", contract: "Reports require written pre-approval", invoice: "$350 billed — no approval on file", diff: "$350 disputable", amount: 350, trigger: 90, disputable: true },
  { id: 8, type: "Data Rate Error", line: "Data Processing Overage", contract: "$0.018 per GB", invoice: "$0.022 per GB", diff: "+$0.72 — small but still a contract violation", amount: 0.72, trigger: 95 }
];

function LiveAuditPage({ onBack, onBookDemo }: { onBack: () => void, onBookDemo: () => void }) {
  const [scanProgress, setScanProgress] = useState(0);
  const [activeTab, setActiveTab] = useState<'invoice' | 'contract'>('invoice');
  const [detectedIssues, setDetectedIssues] = useState<any[]>([]);
  const [isScanComplete, setIsScanComplete] = useState(false);
  
  useEffect(() => {
    if (isScanComplete) return;

    const interval = setInterval(() => {
      setScanProgress(prev => {
        const next = prev + 1;
        if (next >= 100) {
          setIsScanComplete(true);
          return 100;
        }
        return next;
      });
    }, 80);

    return () => clearInterval(interval);
  }, [isScanComplete]);

  useEffect(() => {
    const foundIssues = AUDIT_ISSUES.filter(issue => issue.trigger <= scanProgress && !detectedIssues.some(d => d.id === issue.id));
    if (foundIssues.length > 0) {
      setDetectedIssues(prev => [...prev, ...foundIssues]);
    }
  }, [scanProgress]);

  const confirmedOvercharges = detectedIssues.filter(i => !i.disputable).reduce((acc, curr) => acc + curr.amount, 0);
  const additionalDisputable = detectedIssues.filter(i => i.disputable).reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-primary-container selection:text-primary-dim font-sans text-slate-900">

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1 bg-primary/10 rounded-full text-primary font-bold text-xs uppercase tracking-widest mb-4">
              Live Audit Example
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-4">Watch ZeraSpend Audit a Real Invoice</h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              We took a standard vendor contract and its corresponding invoice. Here is exactly what our AI found in under 60 seconds.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Side: Document Panel */}
            <div className="lg:col-span-7 bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col h-[700px]">
              <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary" />
                  <span className="font-bold text-sm text-slate-700 truncate max-w-[250px]">
                    {activeTab === 'invoice' ? 'Invoice #INV-CA-2024-0847 — CloudAxis Solutions Inc.' : 'Master Service Agreement — CloudAxis Solutions'}
                  </span>
                </div>
                <div className="flex bg-slate-100 p-1 rounded-lg">
                  <button 
                    onClick={() => setActiveTab('invoice')}
                    className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${activeTab === 'invoice' ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    Invoice
                  </button>
                  <button 
                    onClick={() => setActiveTab('contract')}
                    className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${activeTab === 'contract' ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    Contract
                  </button>
                </div>
              </div>

              <div className="flex-1 relative bg-slate-200 overflow-hidden">
                <div className="absolute inset-0 p-8 flex justify-center">
                   {/* Document Visuals */}
                   <motion.div 
                     initial={{ opacity: 0, y: 50 }}
                     animate={{ opacity: 1, y: 0 }}
                     className="bg-white w-full h-full rounded shadow-lg p-10 font-mono text-[10px] text-slate-400 relative overflow-hidden"
                   >
                     {activeTab === 'invoice' ? (
                       <div className="space-y-6">
                         <div className="flex justify-between border-b pb-4">
                           <div>
                             <div className="font-black text-slate-800 text-lg">CloudAxis</div>
                             <div>1240 Innovation Way, SF</div>
                           </div>
                           <div className="text-right">
                             <div className="font-bold text-slate-600">INVOICE</div>
                             <div>#INV-CA-2024-0847</div>
                           </div>
                         </div>
                         <div className="space-y-4">
                            {[
                              "Cloud Infrastructure — 3 node cluster ........ $4,500.00",
                              "Named User Licences (18 users @ $22) ........ $396.00",
                              "DevOps Overtime Hours (12 hrs @ $125) ....... $1,500.00",
                              "Emergency On-Call DevOps — INC-0291 ......... $630.00",
                              "Infrastructure Expansion Setup Fee .......... $1,200.00",
                              "Monthly Penetration Testing Report .......... $450.00",
                              "Ad-Hoc Custom Report — Benchmark ............ $350.00",
                              "Data Processing Overage (33 GB) ............. $0.72",
                              "Base Platform Fee ........................... $2,500.00",
                              "Support Tier 1 .............................. $500.00"
                            ].map((line, i) => (
                              <div key={i} className={`p-1 relative ${scanProgress > (i * 10) ? 'text-slate-600' : ''}`}>
                                {line}
                                {scanProgress > (i * 10) + 5 && (
                                   AUDIT_ISSUES.some(iss => iss.trigger === (i * 10) + 10 || (i < 8 && iss.id === i + 1)) ? (
                                     <AlertTriangle className="absolute -left-6 top-1/2 -translate-y-1/2 w-3 h-3 text-amber-500 animate-pulse" />
                                   ) : i < 10 && (
                                     <CheckCircle2 className="absolute -left-6 top-1/2 -translate-y-1/2 w-3 h-3 text-emerald-500" />
                                   )
                                )}
                              </div>
                            ))}
                         </div>
                       </div>
                     ) : (
                       <div className="space-y-4">
                         <div className="font-bold text-slate-800 text-xs mb-4">Section 4: Pricing Exhibits</div>
                         <p>4.1. Cloud Infrastructure nodes shall be billed at a fixed rate of $1,400 per node ($4,200 total) per month.</p>
                         <p>4.2. Named User Licenses are capped at $22 per user. Client has 15 pre-purchased slots.</p>
                         <p>4.3. Support & DevOps hours are billed at the standard rate of $118.75/hr.</p>
                         <p>4.4. Section 1.2: Security reporting and Penetration Testing are included in the Base Platform Fee.</p>
                         <p>4.5. All ad-hoc services and emergency call-outs require written pre-approval via the Vendor Portal.</p>
                       </div>
                     )}

                     {/* Scanner Line */}
                     {activeTab === 'invoice' && !isScanComplete && (
                       <motion.div 
                         style={{ top: `${scanProgress}%` }}
                         className="absolute left-0 right-0 h-[2px] bg-primary shadow-[0_0_15px_rgba(var(--primary-rgb),0.8)] z-20 pointer-events-none"
                       />
                     )}
                   </motion.div>
                </div>
              </div>

              {isScanComplete && (
                <motion.div 
                  initial={{ y: 50 }} 
                  animate={{ y: 0 }} 
                  className="p-4 bg-emerald-50 border-t border-emerald-100 flex items-center justify-center gap-3 text-emerald-700 font-bold text-sm"
                >
                  <CheckCircle2 className="w-5 h-5" /> Scan complete — 9 issues detected across 8 line items
                </motion.div>
              )}
              
              <div className="p-4 bg-slate-50 text-slate-400 text-[10px] text-center font-medium">
                Both documents uploaded via email forward. Processing began automatically.
              </div>
            </div>

            {/* Right Side: Issues Feed */}
            <div className="lg:col-span-5 flex flex-col h-[700px]">
              <div className="mb-6">
                <h3 className="text-2xl font-extrabold tracking-tight text-slate-900">Issues Found</h3>
                <p className="text-sm text-slate-500">Flagged in real-time as the AI scanned</p>
              </div>

              <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar pb-6">
                <AnimatePresence mode="popLayout">
                  {detectedIssues.map((issue) => (
                    <motion.div 
                      key={issue.id}
                      initial={{ opacity: 0, x: 50, scale: 0.9 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      className={`p-5 rounded-2xl border transition-all ${issue.disputable ? 'bg-amber-50/50 border-amber-100' : 'bg-white border-slate-100 shadow-sm'}`}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest ${issue.disputable ? 'bg-amber-100 text-amber-700' : 'bg-error/10 text-error'}`}>
                          {issue.type}
                        </span>
                        <span className="font-bold text-slate-900">${issue.amount.toFixed(2)}</span>
                      </div>
                      <h4 className="font-bold text-slate-800 text-sm mb-2">{issue.line}</h4>
                      <div className="grid grid-cols-2 gap-4 text-[10px]">
                        <div>
                          <div className="text-slate-400 uppercase font-bold tracking-tighter mb-1">Contract Says</div>
                          <div className="text-slate-600 font-medium">{issue.contract}</div>
                        </div>
                        <div>
                          <div className="text-slate-400 uppercase font-bold tracking-tighter mb-1">Invoice Says</div>
                          <div className="text-slate-600 font-medium">{issue.invoice}</div>
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-slate-100 text-[10px] font-bold text-primary flex items-center gap-1">
                        <ArrowRight className="w-3 h-3" /> {issue.diff}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                {detectedIssues.length === 0 && !isScanComplete && (
                  <div className="h-full flex flex-col items-center justify-center text-slate-300 gap-4">
                    <Search className="w-12 h-12 animate-pulse" />
                    <p className="font-bold text-sm">Analyzing document...</p>
                  </div>
                )}
              </div>

              <div className="mt-6 p-6 bg-slate-900 rounded-3xl text-white shadow-xl">
                 <div className="flex justify-between items-end mb-4">
                   <div>
                     <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Confirmed overcharges found</div>
                     <motion.div className="text-3xl font-black">
                        ${confirmedOvercharges.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                     </motion.div>
                   </div>
                   <div className="text-right">
                     <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Disputable charges</div>
                     <div className="text-xl font-bold text-primary-container opacity-80">
                        ${additionalDisputable.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                     </div>
                   </div>
                 </div>
                 <div className="pt-4 border-t border-white/10">
                    <div className="flex justify-between items-center">
                       <span className="font-bold text-sm">Total recoverable</span>
                       <span className="text-2xl font-black text-primary">$4,051.42</span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-2 font-medium">Across one invoice. Audited in 47 seconds.</p>
                 </div>
              </div>
            </div>
          </div>

          {/* Dispute Draft Section */}
          <AnimatePresence>
            {isScanComplete && (
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-12 bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden"
              >
                <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                  <div>
                    <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">Dispute Email — Ready to Send</h3>
                    <p className="text-sm text-slate-500">Automatically generated based on the contract violations found.</p>
                  </div>
                  <div className="flex gap-4">
                     <button className="px-6 py-2 bg-white border border-slate-200 text-slate-700 rounded-full font-bold text-sm hover:bg-slate-50 transition-all">Review Full Draft</button>
                     <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" /> This was generated automatically
                     </div>
                  </div>
                </div>
                <div className="p-8 bg-slate-50/30">
                  <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-100 shadow-sm p-8 font-sans">
                     <div className="space-y-4 text-sm mb-6">
                        <div className="flex border-b border-slate-50 pb-2"><span className="w-20 text-slate-400 font-bold">To:</span> <span className="text-slate-700 font-medium">billing@cloudaxis.io</span></div>
                        <div className="flex border-b border-slate-50 pb-2"><span className="w-20 text-slate-400 font-bold">Subject:</span> <span className="text-slate-700 font-bold">Invoice Dispute — INV-CA-2024-0847 — Overcharge of $4,051.42</span></div>
                     </div>
                     <div className="text-slate-600 leading-relaxed text-sm">
                        <p className="mb-4">Dear CloudAxis Billing Team,</p>
                        <p className="mb-4">Following our internal review of Invoice #INV-CA-2024-0847 dated March 1, 2024, we have identified several discrepancies against our signed Master Service Agreement (Ref: ZS-MSA-2024-0091). Please find the itemised breakdown below:</p>
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-4 space-y-2 text-[12px]">
                           <div className="flex justify-between"><span className="font-bold">Cloud Infrastructure Rate Mismatch:</span> <span className="text-error">+$300.00</span></div>
                           <div className="flex justify-between"><span className="font-bold">Unlicensed User Billing (3 users):</span> <span className="text-error">+$66.00</span></div>
                           <div className="flex justify-between"><span className="font-bold">Unauthorized Setup Fee:</span> <span className="text-error">+$1,200.00</span></div>
                        </div>
                        <div className="relative">
                          <div className="h-20 bg-gradient-to-t from-white to-transparent absolute bottom-0 left-0 right-0" />
                          <p>We request a corrected invoice or a credit note for the amount of $4,051.42. Please let us know when we can expect the updated documents...</p>
                        </div>
                        <button className="text-primary font-bold mt-2 hover:underline">See full draft</button>
                     </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Summary Bar */}
          <div className="mt-20 py-10 border-y border-slate-200">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { val: "9 issues detected", icon: <AlertTriangle /> },
                { val: "47 seconds to audit", icon: <History /> },
                { val: "$4,051 found", icon: <Banknote /> },
                { val: "1 invoice", icon: <FileText /> }
              ].map((s, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="text-primary opacity-50 mb-1">{s.icon}</div>
                  <div className="text-lg font-black text-slate-900 tracking-tight">{s.val}</div>
                </div>
              ))}
            </div>
            <p className="text-center mt-10 text-slate-500 font-medium italic">
              "This was a real contract and a real invoice. The overcharges were real. The only thing missing was the software to catch them."
            </p>
          </div>

          {/* Final CTA */}
          <div className="mt-24 text-center">
             <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-8">Want us to do this with your invoices?</h2>
             <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <button onClick={onBookDemo} className="w-full sm:w-auto px-10 py-5 primary-gradient text-white rounded-full font-bold text-lg hover:scale-105 transition-all shadow-xl">
                  Upload a Sample Invoice
                </button>
                <button onClick={onBookDemo} className="w-full sm:w-auto px-10 py-5 bg-white text-slate-900 border border-slate-200 rounded-full font-bold text-lg hover:bg-slate-50 transition-all">
                  Book a Free Audit Call
                </button>
             </div>
             <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">
               No account needed. No email connection required. Just upload one contract and one invoice and we will show you what we find.
             </p>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-slate-100 text-center">
        <button onClick={onBack} className="text-slate-400 hover:text-primary font-bold transition-colors flex items-center gap-2 mx-auto">
          <ArrowRight className="w-4 h-4 rotate-180" /> Return to Home
        </button>
      </footer>
    </div>
  );
}

function FeaturesPage({ onBack, onBookDemo, onViewDemo }: { onBack: () => void, onBookDemo: () => void, onViewDemo?: () => void }) {
  const [roiSpend, setRoiSpend] = useState(500000);
  
  return (
    <div className="min-h-screen bg-white selection:bg-primary-container selection:text-primary-dim font-sans text-slate-900 overflow-x-hidden">

      {/* 1. Hero Section */}
      <section className="pt-48 pb-20 px-6 bg-[#F8F9FB] relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-[5rem] font-extrabold tracking-tighter leading-[1.05] mb-8 text-slate-900">
              Catch Overcharges <br/>
              <span className="text-primary">Before You Pay Them</span>
            </h1>
            <p className="text-xl text-slate-500 font-medium mb-12 leading-relaxed max-w-xl">
              ZeraSpend checks every invoice against your contract terms and flags overcharges before approval—so you only pay what you agreed.
            </p>
            <div className="flex flex-wrap gap-5">
              <button onClick={onBookDemo} className="px-10 py-5 primary-gradient text-white rounded-full font-bold text-lg hover:scale-105 transition-all shadow-xl shadow-primary/20">
                Start Free Audit
              </button>
              <button onClick={onViewDemo} className="px-10 py-5 bg-white text-slate-900 border border-slate-200 rounded-full font-bold text-lg hover:bg-slate-50 transition-all">
                View Demo
              </button>
            </div>
          </motion.div>

          <div className="relative">
            {/* Hero Animation: Invoice -> Scan -> Red Highlights */}
            <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 p-8 relative overflow-hidden aspect-[4/3] flex flex-col">
              <div className="flex justify-between items-center mb-8 border-b border-slate-50 pb-4">
                <div className="font-bold text-slate-400 text-xs tracking-widest uppercase">Invoice Analysis</div>
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-slate-100" />
                  <div className="w-2 h-2 rounded-full bg-slate-100" />
                  <div className="w-2 h-2 rounded-full bg-slate-100" />
                </div>
              </div>
              
              <div className="space-y-6 relative">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex justify-between items-center">
                    <div className="space-y-2 flex-1">
                      <div className="h-2 bg-slate-100 rounded-full w-3/4" />
                      <div className="h-2 bg-slate-50 rounded-full w-1/2" />
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full w-20" />
                  </div>
                ))}
                
                <motion.div 
                  animate={{ top: ["0%", "100%"] }} 
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-1 bg-primary/60 shadow-[0_0_15px_rgba(106,55,212,0.8)] z-20 pointer-events-none"
                />

                <motion.div 
                   animate={{ opacity: [0, 1, 1, 0] }}
                   transition={{ duration: 4, repeat: Infinity, times: [0.4, 0.45, 0.8, 0.85] }}
                   className="absolute top-[40%] left-0 right-0 h-10 bg-red-500/10 border-y border-red-500/20 z-10 flex items-center justify-end pr-4"
                >
                   <div className="bg-red-500 text-white text-[8px] font-black px-2 py-0.5 rounded-full animate-pulse tracking-widest">OVERCHARGE DETECTED</div>
                </motion.div>
              </div>

              <motion.div 
                animate={{ y: [20, 0], opacity: [0, 1] }}
                transition={{ duration: 0.5, delay: 3, repeat: Infinity, repeatDelay: 3.5 }}
                className="mt-auto bg-slate-900 text-white p-4 rounded-2xl flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center"><AlertTriangle className="w-4 h-4" /></div>
                  <div className="text-xs font-bold">Audit Report Generated</div>
                </div>
                <div className="text-[10px] font-black text-primary">VIEW INSIGHTS</div>
              </motion.div>
            </div>
            <p className="text-center mt-6 text-slate-400 font-bold text-xs uppercase tracking-widest italic">“From invoice to insight in seconds.”</p>
          </div>
        </div>
      </section>

      {/* 2. Core Workflow */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-4">How ZeraSpend Works</h2>
            <p className="text-slate-500 font-medium">Three steps to zero billing errors.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="absolute top-1/2 left-0 w-full h-px bg-slate-100 -translate-y-1/2 hidden md:block" />
            
            {[
              { step: "Step 1", title: "Connect", desc: "Forward invoices or connect your AP email.", icon: <Mail /> },
              { step: "Step 2", title: "Analyze", desc: "We compare every invoice with your contracts, past pricing, and purchase records.", icon: <BrainCircuit /> },
              { step: "Step 3", title: "Take Action", desc: "Get a clear report + ready-to-send dispute email.", icon: <Rocket /> }
            ].map((s, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className="relative bg-white p-8 rounded-3xl border border-slate-100 flex flex-col items-center text-center shadow-xl shadow-slate-200/50"
              >
                <div className="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center mb-8 ring-8 ring-white">{s.icon}</div>
                <span className="text-[10px] font-black text-primary uppercase tracking-widest mb-2">{s.step}</span>
                <h4 className="text-xl font-bold mb-4">{s.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-20 max-w-4xl mx-auto p-1 bg-slate-50 rounded-full flex items-center justify-between px-8 py-4 border border-slate-100 text-[10px] md:text-xs font-bold text-slate-400">
             <div className="flex items-center gap-2 text-primary"><div className="w-2 h-2 rounded-full bg-primary" /> Inbox</div>
             <ArrowRight className="w-3 h-3" />
             <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-slate-200" /> AI Check</div>
             <ArrowRight className="w-3 h-3" />
             <div className="flex items-center gap-2 text-red-500"><div className="w-2 h-2 rounded-full bg-red-500" /> Alert</div>
             <ArrowRight className="w-3 h-3" />
             <div className="flex items-center gap-2 text-slate-900"><div className="w-2 h-2 rounded-full bg-slate-900" /> Report</div>
          </div>
        </div>
      </section>

      {/* 3. Invoice Intelligence */}
      <section className="py-24 md:py-40 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
             <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 p-10 overflow-hidden min-h-[500px]">
                <div className="space-y-8">
                   {[1, 2, 3, 4, 5, 6].map(i => (
                     <div key={i} className="flex justify-between items-center relative">
                        <div className="flex items-center gap-4 flex-1">
                           <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center text-slate-300"><FileText className="w-5 h-5" /></div>
                           <div className="h-3 bg-slate-100 rounded-full w-1/2" />
                        </div>
                        <div className="h-3 bg-slate-100 rounded-full w-24" />
                        
                        {i === 3 && (
                          <motion.div 
                            animate={{ opacity: [0, 1] }} 
                            transition={{ duration: 0.5, delay: 2, repeat: Infinity, repeatDelay: 3 }}
                            className="absolute -right-4 -top-2"
                          >
                             <div className="bg-red-500 text-white text-[10px] font-bold px-3 py-1 rounded shadow-lg flex items-center gap-1.5">
                               <AlertTriangle className="w-3 h-3" /> Rate Mismatch
                             </div>
                          </motion.div>
                        )}
                     </div>
                   ))}
                </div>
                <motion.div 
                  animate={{ top: ["5%", "95%"] }} 
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-[3px] bg-primary shadow-[0_0_20px_#6a37d4] z-20 pointer-events-none"
                />
             </div>
          </div>
          <div>
             <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-8 leading-tight">Line-by-Line <br/>Invoice Analysis</h2>
             <p className="text-lg text-slate-500 mb-10 leading-relaxed font-medium">
               ZeraSpend reviews every line item—not just totals. We find the tiny errors that add up to major losses.
             </p>
             <ul className="space-y-5">
               {[
                 "Detects pricing mismatches",
                 "Flags duplicate charges",
                 "Identifies missing discounts",
                 "Checks contract terms automatically"
               ].map((item, i) => (
                 <li key={i} className="flex items-center gap-4 text-slate-800 font-bold">
                   <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0"><Check className="w-3.5 h-3.5" /></div>
                   {item}
                 </li>
               ))}
             </ul>
          </div>
        </div>
      </section>

      {/* 4. Contract Understanding */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
             <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-8 leading-tight">Understands Your Contracts</h2>
             <p className="text-lg text-slate-500 mb-10 leading-relaxed font-medium">
               Upload your contracts. ZeraSpend extracts pricing, terms, and rules automatically. No manual data entry required.
             </p>
             <div className="grid grid-cols-2 gap-6">
               <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-10 h-10 bg-white shadow-sm rounded-xl flex items-center justify-center text-primary mb-4"><Search className="w-5 h-5" /></div>
                  <h5 className="font-bold mb-2">Reads PDFs</h5>
                  <p className="text-xs text-slate-400">OCR handles scans & digital files.</p>
               </div>
               <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-10 h-10 bg-white shadow-sm rounded-xl flex items-center justify-center text-primary mb-4"><ScrollText className="w-5 h-5" /></div>
                  <h5 className="font-bold mb-2">Extracts Rates</h5>
                  <p className="text-xs text-slate-400">Builds vendor-specific pricing rules.</p>
               </div>
             </div>
          </div>
          <div className="order-1 lg:order-2 bg-slate-900 rounded-[2.5rem] p-12 aspect-square flex flex-col justify-center items-center text-center relative overflow-hidden group">
             <motion.div 
               animate={{ rotate: [0, 5, 0, -5, 0] }}
               transition={{ duration: 10, repeat: Infinity }}
               className="w-48 h-64 bg-white/5 border border-white/10 rounded-xl relative z-10 p-6"
             >
                <div className="h-2 bg-white/10 rounded-full w-full mb-3" />
                <div className="h-2 bg-white/10 rounded-full w-3/4 mb-3" />
                <div className="h-2 bg-white/10 rounded-full w-full mb-10" />
                
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="bg-primary p-3 rounded-lg text-white font-bold text-[10px] tracking-widest shadow-xl"
                >
                  RULES EXTRACTED
                </motion.div>
             </motion.div>
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(106,55,212,0.15),transparent)] pointer-events-none" />
             <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mt-8">Contract → parsed → rules appear</p>
          </div>
        </div>
      </section>

      {/* 5. Overcharge Detection Grid */}
      <section className="py-24 md:py-32 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-4">Finds What Others Miss</h2>
            <p className="text-slate-400 font-medium">Standard AP systems miss 80% of these discrepancies.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Price Creep", icon: <TrendingUp />, desc: "Subtle increases month-over-month." },
              { title: "Duplicate Billing", icon: <RefreshCw />, desc: "The same item billed multiple times." },
              { title: "Rate Mismatch", icon: <Banknote />, desc: "Prices higher than contracted rates." },
              { title: "Contract Expiry", icon: <Calendar />, desc: "Billed on outdated, expensive terms." },
              { title: "Hidden Fees", icon: <Tag />, desc: "Undisclosed surcharges and fees." },
              { title: "Quantity Errors", icon: <Calculator />, desc: "Billed for more than you received." }
            ].map((f, i) => (
              <motion.div 
                key={i} 
                whileHover={{ scale: 1.05, borderColor: "rgba(106,55,212, 0.5)" }}
                className="p-10 rounded-[2rem] bg-white/5 border border-white/10 group transition-all relative overflow-hidden"
              >
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-8 group-hover:bg-primary/20 group-hover:text-primary transition-colors">{f.icon}</div>
                <h4 className="text-2xl font-bold mb-4">{f.title}</h4>
                <p className="text-slate-400 leading-relaxed">{f.desc}</p>
                
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-ping" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Clear Audit Reports */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-8 leading-tight">No Guesswork. <br/>Just Proof.</h2>
            <p className="text-lg text-slate-500 mb-10 leading-relaxed font-medium">
              Get a clear breakdown of every issue. We provide the evidence you need to resolve disputes in minutes.
            </p>
            <div className="space-y-6">
               {[
                 "Exact overcharge amount",
                 "Line item comparison",
                 "Contract vs invoice view",
                 "Evidence for disputes"
               ].map((item, i) => (
                 <div key={i} className="flex items-center gap-4 text-slate-700 font-bold">
                    <div className="w-2 h-2 rounded-full bg-primary" /> {item}
                 </div>
               ))}
            </div>
          </div>
          <div className="bg-slate-50 rounded-[2.5rem] border border-slate-200 p-8 shadow-2xl relative">
             <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm mb-6">
                <div className="flex justify-between items-center mb-6">
                   <div className="font-black text-[10px] uppercase tracking-widest text-slate-400">Total Recovery</div>
                   <div className="bg-emerald-500/10 text-emerald-600 text-[10px] font-black px-2 py-0.5 rounded-full">AUDIT COMPLETE</div>
                </div>
                <div className="text-5xl font-black text-slate-900 mb-2">
                   <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 2 }}>$1,420</motion.span>
                </div>
                <div className="text-xs font-bold text-slate-400">Identified in this report</div>
             </div>
             <div className="space-y-3">
                <div className="h-10 bg-white rounded-xl border border-slate-100" />
                <div className="h-10 bg-white rounded-xl border border-slate-100" />
             </div>
             <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
          </div>
        </div>
      </section>

      {/* 7. Dispute Drafting */}
      <section className="py-24 md:py-40 px-6 bg-slate-900 text-white relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <div className="order-2 lg:order-1">
             <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 md:p-10 relative group">
                <div className="flex items-center gap-3 mb-8 border-b border-white/5 pb-6">
                   <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><User className="w-5 h-5" /></div>
                   <div className="space-y-1 flex-1">
                      <div className="h-2 bg-white/20 rounded-full w-1/3" />
                      <div className="h-2 bg-white/10 rounded-full w-1/4" />
                   </div>
                </div>
                <div className="space-y-4">
                   <div className="h-3 bg-white/5 rounded-full w-full" />
                   <div className="h-3 bg-white/5 rounded-full w-full" />
                   <motion.div 
                     initial={{ width: "0%" }}
                     whileInView={{ width: "80%" }}
                     transition={{ duration: 2, delay: 0.5 }}
                     className="h-3 bg-primary rounded-full"
                   />
                   <div className="h-3 bg-white/5 rounded-full w-1/2" />
                </div>
                <div className="mt-10 flex justify-end">
                   <div className="px-6 py-2 bg-primary rounded-lg text-xs font-bold shadow-lg shadow-primary/20 cursor-default">SEND DISPUTE</div>
                </div>
             </div>
          </div>
          <div className="order-1 lg:order-2">
             <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-8 leading-tight">Ready-to-Send <br/>Dispute Emails</h2>
             <p className="text-lg text-slate-400 mb-10 leading-relaxed font-medium">
               We generate the message. You review and send. No more awkward conversations or hours spent digging through files.
             </p>
             <div className="space-y-6">
                {[
                  "Pre-filled details",
                  "Contract references included",
                  "Clear and professional format"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-slate-300 font-bold">
                    <CheckCircle2 className="w-5 h-5 text-primary" /> {item}
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* 8. Real-Time Alerts */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-50 rounded-full mb-8 relative">
             <motion.div 
               animate={{ scale: [1, 1.2, 1] }} 
               transition={{ duration: 2, repeat: Infinity }}
               className="absolute inset-0 bg-primary/10 rounded-full" 
             />
             <Bell className="w-10 h-10 text-primary relative z-10" />
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-6">Know Instantly</h2>
          <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto">Get notified the second an issue is found. Stop waiting for end-of-year audits to find errors from six months ago.</p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-8">
             <div className="flex items-center gap-4 px-8 py-5 bg-white border border-slate-100 rounded-2xl shadow-xl shadow-slate-100/50">
                <MailPlus className="w-6 h-6 text-primary" />
                <div className="text-left">
                   <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Notification</div>
                   <div className="text-sm font-bold">Email Alerts</div>
                </div>
             </div>
             <div className="flex items-center gap-4 px-8 py-5 bg-white border border-slate-100 rounded-2xl shadow-xl shadow-slate-100/50">
                <LayoutDashboard className="w-6 h-6 text-primary" />
                <div className="text-left">
                   <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Real-Time</div>
                   <div className="text-sm font-bold">Dashboard Pop-ups</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 9. Works With Your Workflow */}
      <section className="py-24 md:py-32 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
             <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-8 leading-tight">No System <br/>Changes Required</h2>
             <p className="text-lg text-slate-500 mb-10 leading-relaxed font-medium">
               ZeraSpend integrates into how you already work. No complex migrations or months of IT involvement.
             </p>
             <ul className="space-y-6">
                {[
                  "Works with Gmail & Outlook",
                  "No ERP replacement",
                  "No complex integration"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-slate-800 font-bold">
                    <Zap className="w-5 h-5 text-amber-500" /> {item}
                  </li>
                ))}
             </ul>
          </div>
          <div className="flex justify-center items-center gap-12 relative h-64">
             <div className="w-20 h-20 bg-white rounded-2xl border border-slate-100 shadow-xl flex items-center justify-center text-primary"><Globe className="w-10 h-10" /></div>
             <div className="flex-1 h-px bg-gradient-to-r from-primary to-primary/20 relative">
                <motion.div 
                  animate={{ left: ["0%", "100%"] }} 
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full shadow-[0_0_10px_#6a37d4]"
                />
             </div>
             <div className="w-20 h-20 bg-white rounded-2xl border border-slate-100 shadow-xl flex items-center justify-center text-primary"><LayoutDashboard className="w-10 h-10" /></div>
          </div>
        </div>
      </section>

      {/* 10. Full Audit Trail */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-6">Everything Tracked</h2>
            <p className="text-lg text-slate-500 font-medium">Every action, every issue, every report is logged for total accountability.</p>
          </div>
          
          <div className="relative pl-12 border-l-2 border-slate-100 space-y-16">
             {[
               "Every invoice logged",
               "Every issue recorded",
               "Full history available"
             ].map((text, i) => (
               <div key={i} className="relative">
                  <div className="absolute -left-[57px] top-0 w-4 h-4 rounded-full bg-primary ring-8 ring-white" />
                  <h4 className="text-2xl font-bold mb-2">{text}</h4>
                  <div className="h-2 bg-slate-50 rounded-full w-full" />
               </div>
             ))}
             <motion.div 
                animate={{ scale: [0, 1] }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute left-[-9px] bottom-0 w-4 h-4 rounded-full bg-slate-200"
             />
          </div>
          <p className="text-center mt-20 text-slate-400 font-bold text-xs uppercase tracking-widest italic">Timeline scroll</p>
        </div>
      </section>

      {/* 11. Control & Safety */}
      <section className="py-24 md:py-32 px-6 bg-[#1a0f44] text-white">
        <div className="max-w-4xl mx-auto text-center">
           <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-10 text-primary"><ShieldCheck className="w-10 h-10" /></div>
           <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-8 leading-tight">You Stay in Control</h2>
           <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Review Every Action", desc: "You approve every action ZeraSpend takes." },
                { title: "No Auto-Send", desc: "No automatic email sending without sign-off." },
                { title: "Full Visibility", desc: "See exactly why every flag was raised." }
              ].map((item, i) => (
                <div key={i} className="p-8 rounded-2xl bg-white/5 border border-white/10">
                   <h5 className="font-bold mb-4">{item.title}</h5>
                   <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* 12. ROI Section */}
      <section className="py-24 md:py-40 px-6 bg-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
             <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-4 text-slate-900">Turn Errors Into Savings</h2>
             <p className="text-lg text-slate-500 font-medium max-w-2xl mx-auto">Companies lose 2–5% of vendor spend due to billing errors. ZeraSpend helps you recover that—before payment.</p>
          </div>

          <div className="max-w-3xl mx-auto bg-slate-50 rounded-[3rem] p-10 md:p-16 border border-slate-100 shadow-2xl relative">
             <div className="mb-12">
                <div className="flex justify-between items-center mb-6">
                   <div className="font-black text-xs uppercase tracking-widest text-slate-400">Monthly Vendor Spend</div>
                   <div className="text-3xl font-black text-slate-900">${roiSpend.toLocaleString()}</div>
                </div>
                <input 
                  type="range" 
                  min="50000" 
                  max="5000000" 
                  step="50000"
                  value={roiSpend}
                  onChange={(e) => setRoiSpend(parseInt(e.target.value))}
                  className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
                />
             </div>

             <div className="grid sm:grid-cols-2 gap-8">
                <div className="p-8 bg-white rounded-[2rem] border border-slate-100">
                   <div className="font-black text-[10px] uppercase tracking-widest text-slate-400 mb-2">Estimated Leakage</div>
                   <div className="text-3xl font-black text-red-500">${(roiSpend * 0.035).toLocaleString()}</div>
                   <div className="text-xs font-bold text-slate-400">At 3.5% average</div>
                </div>
                <div className="p-8 bg-primary text-white rounded-[2rem] shadow-xl shadow-primary/30">
                   <div className="font-black text-[10px] uppercase tracking-widest text-white/50 mb-2">Annual Savings</div>
                   <div className="text-3xl font-black text-white">${(roiSpend * 0.035 * 12).toLocaleString()}</div>
                   <div className="text-xs font-bold text-white/50">Recovered before payment</div>
                </div>
             </div>
             
             <div className="absolute -top-12 -left-12 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
             <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl" />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-40 px-6 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-8 leading-tight">Start catching <br/>overcharges today</h2>
          <p className="text-xl text-slate-500 mb-12 max-w-2xl mx-auto font-medium">Setup takes minutes. No changes to your workflow. No complicated training.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <button onClick={onBookDemo} className="w-full sm:w-auto px-10 py-5 primary-gradient text-white rounded-full font-bold text-lg hover:scale-105 transition-all shadow-xl">
              Start Free Audit
            </button>
            <button onClick={onBookDemo} className="w-full sm:w-auto px-10 py-5 bg-white text-slate-900 border border-slate-200 rounded-full font-bold text-lg hover:bg-slate-50 transition-all">
              Book Demo
            </button>
          </div>
        </motion.div>
      </section>

    </div>
  );
}

function HowItWorksPage({ onBack, onBookDemo, onViewDemo }: { onBack: () => void, onBookDemo: () => void, onViewDemo?: () => void }) {
  return (
    <div className="min-h-screen bg-white selection:bg-primary-container selection:text-primary-dim font-sans text-slate-900 overflow-x-hidden">
      <SEO 
        title="How It Works | ZeraSpend AI Invoice Auditing" 
        description="Learn how ZeraSpend's AI connects to your inbox, extracts invoice line items, matches them against your contracts, and flags overcharges in seconds." 
      />

      {/* Hero Section */}
      <section className="pt-48 pb-20 px-6 bg-[#F8F9FB] relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-5xl md:text-[5rem] font-extrabold tracking-tighter leading-[1.05] mb-8 text-slate-900">
              From Invoice <br/>
              <span className="text-primary text-4xl md:text-[4rem]">to Verified — Before You Pay</span>
            </h2>
            <p className="text-xl text-slate-500 font-medium mb-12 leading-relaxed max-w-xl">
              ZeraSpend checks every invoice against your contract terms and flags overcharges before approval—so you only pay what you agreed. No complex setup. No workflow changes.
            </p>
            <div className="flex flex-wrap gap-5">
              <button onClick={onBookDemo} className="px-10 py-5 primary-gradient text-white rounded-full font-bold text-lg hover:scale-105 transition-all shadow-xl shadow-primary/20">
                Start Free Audit
              </button>
              <button onClick={onViewDemo} className="px-10 py-5 bg-white text-slate-900 border border-slate-200 rounded-full font-bold text-lg hover:bg-slate-50 transition-all">
                View Demo
              </button>
            </div>
          </motion.div>

          <div className="relative">
            {/* Hero Animation: Email -> Invoice -> Scan -> Red highlight -> Report */}
            <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 p-8 relative overflow-hidden aspect-[4/3] flex flex-col justify-center items-center">
              <div className="relative w-full max-w-md">
                 {/* Email Icon */}
                 <motion.div 
                   animate={{ opacity: [0, 1, 0], x: [-50, 0, 50], scale: [0.8, 1, 0.8] }}
                   transition={{ duration: 4, repeat: Infinity, times: [0, 0.2, 0.4] }}
                   className="absolute -top-12 left-1/2 -translate-x-1/2 w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary"
                 >
                    <Mail className="w-8 h-8" />
                 </motion.div>

                 {/* Invoice Document */}
                 <motion.div 
                   animate={{ opacity: [0, 1, 1, 1, 0], y: [20, 0, 0, 0, -20] }}
                   transition={{ duration: 4, repeat: Infinity, times: [0.2, 0.3, 0.7, 0.8, 1] }}
                   className="bg-white border border-slate-100 rounded-2xl p-6 shadow-lg relative overflow-hidden"
                 >
                    <div className="flex justify-between items-center mb-6">
                       <div className="h-2 bg-slate-100 rounded-full w-24" />
                       <div className="h-2 bg-slate-100 rounded-full w-12" />
                    </div>
                    <div className="space-y-4">
                       {[1, 2, 3].map(i => (
                         <div key={i} className="flex justify-between items-center relative">
                            <div className="h-2 bg-slate-50 rounded-full w-3/4" />
                            <div className="h-2 bg-slate-100 rounded-full w-12" />
                            {i === 2 && (
                              <motion.div 
                                animate={{ opacity: [0, 1] }}
                                transition={{ duration: 0.2, delay: 2.5, repeat: Infinity, repeatDelay: 3.8 }}
                                className="absolute inset-0 bg-red-500/10 border-y border-red-500/30 -mx-2"
                              />
                            )}
                         </div>
                       ))}
                    </div>

                    {/* Scanner Line */}
                    <motion.div 
                      animate={{ top: ["0%", "100%"] }} 
                      transition={{ duration: 2, repeat: Infinity, delay: 1, ease: "linear", repeatDelay: 2 }}
                      className="absolute left-0 right-0 h-0.5 bg-primary shadow-[0_0_10px_#6a37d4] z-20 pointer-events-none"
                    />
                 </motion.div>
                 
                 {/* Report Result */}
                 <motion.div 
                    animate={{ opacity: [0, 1, 0], scale: [0.8, 1, 0.8] }}
                    transition={{ duration: 4, repeat: Infinity, times: [0.7, 0.85, 1] }}
                    className="absolute -bottom-12 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-xl shadow-xl flex items-center gap-3 whitespace-nowrap"
                 >
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span className="text-sm font-bold">Audit Complete: $420 Saved</span>
                 </motion.div>
              </div>
            </div>
            <p className="text-center mt-6 text-slate-400 font-bold text-xs uppercase tracking-widest italic">“Every invoice is checked automatically before payment.”</p>
          </div>
        </div>
      </section>

      {/* 4-Step Flow */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-4">Simple 4-Step Flow</h2>
            <p className="text-slate-500 font-medium italic">Transparency at every stage.</p>
          </div>

          <div className="space-y-32">
            {/* Step 1 — CONNECT */}
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}>
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-primary/5 rounded-full text-primary font-bold text-xs uppercase tracking-widest mb-6">
                  Step 1 — Connect
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-8 leading-tight">Send invoices to ZeraSpend</h2>
                <p className="text-lg text-slate-500 mb-10 leading-relaxed font-medium">
                  Forward vendor invoices to your secure ZeraSpend email or connect your AP inbox. You can also drag and drop invoices directly into the dashboard.
                </p>
                <ul className="grid sm:grid-cols-2 gap-4">
                  {[
                    { text: "Works with Gmail & Outlook", icon: <Mail /> },
                    { text: "Drag & drop supported", icon: <FileUp /> },
                    { text: "Takes less than 2 minutes", icon: <Clock /> },
                    { text: "No ERP integration required", icon: <Zap /> }
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-700 font-bold text-sm">
                      <div className="text-primary">{item.icon}</div> {item.text}
                    </li>
                  ))}
                </ul>
              </motion.div>
              <div className="bg-slate-50 rounded-[2.5rem] border border-slate-200 p-12 flex flex-col items-center justify-center relative overflow-hidden group">
                 <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-10 w-full max-w-sm flex flex-col items-center gap-6 relative z-10">
                    <motion.div 
                      animate={{ y: [0, -10, 0] }} 
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center"
                    >
                       <FileUp className="w-8 h-8" />
                    </motion.div>
                    <div className="text-center">
                       <div className="font-bold text-slate-800">Drop invoice here</div>
                       <div className="text-xs text-slate-400 mt-1 font-medium">or forward to your @zeraspend.com email</div>
                    </div>
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1 }}
                      className="bg-emerald-50 text-emerald-600 px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2"
                    >
                       <CheckCircle2 className="w-4 h-4" /> Invoice received
                    </motion.div>
                 </div>
                 <p className="text-center mt-8 text-slate-400 font-bold text-[10px] uppercase tracking-widest italic relative z-10">“Forward or upload — ZeraSpend starts instantly.”</p>
              </div>
            </div>

            {/* Step 2 — ANALYZE */}
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="order-2 lg:order-1 bg-slate-900 rounded-[2.5rem] p-12 overflow-hidden relative min-h-[400px] flex flex-col justify-center">
                 <div className="bg-white/5 border border-white/10 rounded-2xl p-8 relative z-10">
                    <div className="flex justify-between mb-8 border-b border-white/5 pb-4">
                       <div className="h-2 bg-white/10 rounded-full w-24" />
                       <div className="h-2 bg-white/10 rounded-full w-12" />
                    </div>
                    <div className="space-y-6">
                       {[1, 2, 3, 4].map(i => (
                         <div key={i} className="flex justify-between">
                            <div className="h-2 bg-white/5 rounded-full w-2/3" />
                            <div className="h-2 bg-white/10 rounded-full w-12" />
                         </div>
                       ))}
                    </div>
                    {/* Slow scanner */}
                    <motion.div 
                      animate={{ top: ["0%", "100%"] }} 
                      transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                      className="absolute left-0 right-0 h-0.5 bg-primary shadow-[0_0_15px_#6a37d4] z-20 pointer-events-none"
                    />
                 </div>
                 <p className="text-center mt-10 text-white/40 font-bold text-[10px] uppercase tracking-widest italic relative z-10">“Every detail is verified — not just totals.”</p>
              </div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} className="order-1 lg:order-2">
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-primary/5 rounded-full text-primary font-bold text-xs uppercase tracking-widest mb-6">
                  Step 2 — Analyze
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-8 leading-tight">We check every line against your contracts</h2>
                <p className="text-lg text-slate-500 mb-10 leading-relaxed font-medium">
                  ZeraSpend reads your invoice and compares it with:
                </p>
                <div className="space-y-6">
                   {[
                     { title: "Contract pricing and terms", desc: "Ensures billed rates match signed agreements." },
                     { title: "Past invoices & history", desc: "Detects price creep and historical anomalies." },
                     { title: "Purchase records", desc: "Cross-references with POs and delivery logs." }
                   ].map((item, i) => (
                     <div key={i} className="flex gap-4">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                        <div>
                           <div className="font-bold text-slate-900">{item.title}</div>
                           <div className="text-sm text-slate-400">{item.desc}</div>
                        </div>
                     </div>
                   ))}
                </div>
              </motion.div>
            </div>

            {/* Step 3 — DETECT */}
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}>
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-red-50 rounded-full text-red-500 font-bold text-xs uppercase tracking-widest mb-6 border border-red-100">
                  Step 3 — Detect
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-8 leading-tight">Overcharges are flagged instantly</h2>
                <p className="text-lg text-slate-500 mb-10 leading-relaxed font-medium">
                  If something doesn’t match your agreement, ZeraSpend flags it clearly. You see exactly where the issue is and how much it costs.
                </p>
                <div className="grid grid-cols-2 gap-6">
                   {[
                     "Price mismatches",
                     "Duplicate charges",
                     "Missing discounts",
                     "Unauthorized fees"
                   ].map((item, i) => (
                     <div key={i} className="flex items-center gap-3 font-bold text-slate-700">
                        <div className="w-2 h-2 rounded-full bg-red-500" /> {item}
                     </div>
                   ))}
                </div>
              </motion.div>
              <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl p-10 relative overflow-hidden group">
                 <div className="space-y-8">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="relative p-4 rounded-xl transition-colors">
                         <div className="flex justify-between items-center">
                            <div className="h-2 bg-slate-100 rounded-full w-1/2" />
                            <div className="h-2 bg-slate-100 rounded-full w-16" />
                         </div>
                         {i === 2 && (
                           <>
                             <motion.div 
                               initial={{ opacity: 0 }}
                               whileInView={{ opacity: 1 }}
                               className="absolute inset-0 bg-red-500/5 border border-red-500/20 rounded-xl"
                             />
                             <motion.div 
                               initial={{ opacity: 0, y: 10 }}
                               whileInView={{ opacity: 1, y: 0 }}
                               transition={{ delay: 0.5 }}
                               className="absolute -right-4 -top-8 bg-red-500 text-white text-[10px] font-black px-3 py-1.5 rounded shadow-xl flex items-center gap-2"
                             >
                                <AlertTriangle className="w-3 h-3" /> RATE MISMATCH: +$140
                             </motion.div>
                           </>
                         )}
                      </div>
                    ))}
                 </div>
                 <p className="text-center mt-12 text-slate-400 font-bold text-[10px] uppercase tracking-widest italic">“See exactly what’s wrong — and what it’s costing you.”</p>
              </div>
            </div>

            {/* Step 4 — REVIEW & ACT */}
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="order-2 lg:order-1 bg-slate-50 rounded-[2.5rem] p-12 flex flex-col items-center">
                 <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-sm border border-slate-100 relative">
                    <div className="flex items-center gap-3 mb-6">
                       <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center"><Send className="w-5 h-5" /></div>
                       <div className="font-bold text-sm">Dispute Draft</div>
                    </div>
                    <div className="space-y-3 mb-8">
                       <div className="h-2 bg-slate-100 rounded-full w-full" />
                       <div className="h-2 bg-slate-100 rounded-full w-full" />
                       <div className="h-2 bg-slate-100 rounded-full w-3/4" />
                    </div>
                    <div className="flex justify-end">
                       <div className="px-6 py-2 bg-slate-900 text-white text-xs font-bold rounded-lg shadow-lg">READY TO SEND</div>
                    </div>
                    
                    <motion.div 
                      animate={{ scale: [1, 1.05, 1] }} 
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute -top-4 -right-4 bg-primary text-white text-[10px] font-black px-3 py-1.5 rounded-full shadow-xl"
                    >
                       REVIEWED
                    </motion.div>
                 </div>
                 <p className="text-center mt-12 text-slate-400 font-bold text-[10px] uppercase tracking-widest italic">“We prepare it. You stay in control.”</p>
              </div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} className="order-1 lg:order-2">
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-primary/5 rounded-full text-primary font-bold text-xs uppercase tracking-widest mb-6">
                  Step 4 — Review & Act
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-8 leading-tight">Get a clear report and take action</h2>
                <p className="text-lg text-slate-500 mb-10 leading-relaxed font-medium">
                  ZeraSpend prepares everything your team needs:
                </p>
                <div className="space-y-5 mb-10">
                   {[
                     "Detailed audit report",
                     "Exact overcharge amount",
                     "Ready-to-send dispute email"
                   ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-slate-800 font-bold">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" /> {item}
                     </div>
                   ))}
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 text-sm text-slate-600 italic">
                   “You review and decide what to send. Full control always stays with you.”
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="py-24 md:py-32 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-6">Clear, Actionable Output</h2>
            <p className="text-slate-400 font-medium">No spreadsheets. No manual checks.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Validation", desc: "Line-by-line invoice validation." },
              { title: "Comparison", desc: "Contract vs invoice side-by-side." },
              { title: "Audit Trail", desc: "Full history of every interaction." },
              { title: "Dashboard", desc: "Simple view of all savings." }
            ].map((f, i) => (
              <div key={i} className="p-8 rounded-[2rem] bg-white/5 border border-white/10 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6 text-primary"><Check className="w-6 h-6" /></div>
                <h4 className="text-xl font-bold mb-3">{f.title}</h4>
                <p className="text-slate-400 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTROL & SAFETY */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
           <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-10 text-primary"><ShieldCheck className="w-10 h-10" /></div>
           <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-8 leading-tight">You Stay in Control</h2>
           <div className="grid md:grid-cols-2 gap-8 text-left">
              {[
                { title: "No Auto-Send", desc: "No emails are sent automatically without your approval." },
                { title: "No Payment Access", desc: "We never touch your bank accounts or payment systems." },
                { title: "Human Review", desc: "You approve every action ZeraSpend takes." },
                { title: "Enterprise Security", desc: "Your data is encrypted and protected at all times." }
              ].map((item, i) => (
                <div key={i} className="p-8 rounded-2xl bg-slate-50 border border-slate-100">
                   <h5 className="font-bold mb-2">{item.title}</h5>
                   <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* WHY IT WORKS */}
      <section className="py-24 md:py-40 px-6 bg-slate-50 overflow-hidden relative">
        <div className="max-w-7xl mx-auto text-center">
           <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-6">Before Payment. Not After.</h2>
           <p className="text-lg text-slate-500 mb-16 max-w-2xl mx-auto">
             Most tools find issues after money is already gone. ZeraSpend works before invoices are approved—so you prevent overpayments instead of chasing refunds later.
           </p>
           
           <div className="max-w-4xl mx-auto relative h-32 flex items-center justify-center px-10">
              <div className="absolute left-0 right-0 h-1 bg-slate-200" />
              
              <div className="flex justify-between w-full relative z-10">
                 <div className="flex flex-col items-center">
                    <div className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center font-black text-xs">1</div>
                    <div className="mt-4 font-bold text-xs uppercase tracking-widest text-slate-400">Invoice</div>
                 </div>

                 {/* Bad path */}
                 <div className="flex flex-col items-center opacity-50">
                    <div className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-red-500"><X className="w-5 h-5" /></div>
                    <div className="mt-4 font-bold text-xs uppercase tracking-widest text-red-400">Payment</div>
                    <div className="absolute top-[-30px] text-[10px] font-black text-red-500 whitespace-nowrap">MONEY GONE</div>
                 </div>

                 {/* Good path */}
                 <div className="flex flex-col items-center scale-125">
                    <motion.div 
                      animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center shadow-xl shadow-primary/30"
                    >
                       <ShieldCheck className="w-6 h-6" />
                    </motion.div>
                    <div className="mt-4 font-bold text-xs uppercase tracking-widest text-primary">ZeraSpend Audit</div>
                 </div>

                 <div className="flex flex-col items-center">
                    <div className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-emerald-500"><Check className="w-5 h-5" /></div>
                    <div className="mt-4 font-bold text-xs uppercase tracking-widest text-emerald-400">Correct Payment</div>
                 </div>
              </div>
              
              {/* Animation arrows or path */}
              <motion.div 
                 animate={{ left: ["0%", "100%"] }}
                 transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                 className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-primary/20 rounded-full blur-md"
              />
           </div>
           <p className="text-center mt-20 text-slate-400 font-bold text-xs uppercase tracking-widest italic">“Stop errors before they cost you.”</p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 md:py-40 px-6 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-8 leading-tight">Start catching <br/>overcharges today</h2>
          <p className="text-xl text-slate-500 mb-12 max-w-2xl mx-auto font-medium">Setup takes minutes. No changes to your workflow. Start auditing invoices immediately.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <button onClick={onBookDemo} className="w-full sm:w-auto px-10 py-5 primary-gradient text-white rounded-full font-bold text-lg hover:scale-105 transition-all shadow-xl">
              Start Free Audit
            </button>
            <button onClick={onBookDemo} className="w-full sm:w-auto px-10 py-5 bg-white text-slate-900 border border-slate-200 rounded-full font-bold text-lg hover:bg-slate-50 transition-all">
              Book Demo
            </button>
          </div>
        </motion.div>
      </section>

    </div>
  );
}

function TermsPage({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-white selection:bg-primary-container selection:text-primary-dim font-sans text-slate-900 overflow-x-hidden">
      <SEO 
        title="Terms of Service | ZeraSpend" 
        description="Read the terms of service for using ZeraSpend's AI invoice auditing platform." 
      />

      <section className="pt-48 pb-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-4">Terms of Service</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-sm mb-12">Effective Date: January 1, 2026</p>
            
            <div className="prose prose-slate max-w-none space-y-12 text-slate-600 leading-relaxed font-medium">
              <p className="text-xl">
                Welcome to ZeraSpend. These Terms of Service (“Terms”) govern your use of the ZeraSpend website, application, and related services (collectively, the “Service”). By accessing or using the Service, you agree to these Terms.
              </p>
              <p className="text-xl font-bold text-slate-900">If you do not agree, do not use the Service.</p>

              <hr className="border-slate-100" />

              <div className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">1. Overview of Service</h2>
                <p>
                  ZeraSpend provides tools that analyze invoices against contracts to help identify potential overcharges before payment. The Service generates reports and draft communications to assist your team.
                </p>
                <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 space-y-4">
                  <p className="font-black text-slate-900 text-sm uppercase tracking-widest">ZeraSpend does NOT:</p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" /> Make payments on your behalf</li>
                    <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" /> Send communications without your approval</li>
                    <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" /> Replace your accounting or ERP system</li>
                  </ul>
                </div>
                <p className="italic font-bold">You remain fully responsible for all financial decisions and vendor communications.</p>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">2. Eligibility</h2>
                <p>You must be at least 18 years old and authorized to act on behalf of your company to use this Service.</p>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">3. Account & Access</h2>
                <div className="grid md:grid-cols-2 gap-12">
                   <div className="space-y-4">
                      <p className="font-bold text-slate-900">You are responsible for:</p>
                      <ul className="space-y-2">
                        <li>• Maintaining confidentiality</li>
                        <li>• All activity under your account</li>
                        <li>• Ensuring information accuracy</li>
                      </ul>
                   </div>
                   <div className="space-y-4">
                      <p className="font-bold text-slate-900">You agree NOT to:</p>
                      <ul className="space-y-2">
                        <li>• Share access credentials improperly</li>
                        <li>• Use Service for unlawful purposes</li>
                        <li>• Attempt to disrupt/reverse-engineer</li>
                      </ul>
                   </div>
                </div>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">4. Data & Usage</h2>
                <p>To use the Service, you may upload or connect: Invoices, Contracts, Vendor-related data.</p>
                <p className="font-bold text-slate-900">You retain ownership of your data.</p>
                <p>By using the Service, you grant ZeraSpend a limited right to process your data solely to provide and improve the Service.</p>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">5. No Financial or Legal Advice</h2>
                <p>ZeraSpend provides automated analysis and insights. All outputs, including reports and draft emails, are for informational purposes only.</p>
                <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
                   <p className="font-bold text-primary mb-4">You are responsible for:</p>
                   <ul className="space-y-2 text-sm">
                      <li>• Verifying results</li>
                      <li>• Approving any actions</li>
                      <li>• Communicating with vendors</li>
                   </ul>
                </div>
                <p className="font-bold">ZeraSpend is not liable for decisions made based on the Service.</p>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">6. Accuracy Disclaimer</h2>
                <p>While ZeraSpend aims to provide accurate analysis, results may not always be complete or error-free. You should independently verify detected overcharges and contract interpretations.</p>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">7. Email & Automation</h2>
                <p>ZeraSpend may generate draft communications (e.g., dispute emails). These are <strong>not sent automatically</strong> and are fully controlled by you.</p>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">8. Security</h2>
                <p>We implement reasonable measures to protect your data, including encryption in transit and at rest. However, no system is completely secure. You use the Service at your own risk.</p>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">9. Payments & Billing</h2>
                <p>If you subscribe to a paid plan: fees are billed monthly, you may cancel at any time, and no refunds are guaranteed. Pricing may change with notice.</p>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">10. Beta Access</h2>
                <p>If you are using a beta version: features may change, performance may be limited, and data loss or inaccuracies may occur. Beta access is provided “as is” without guarantees.</p>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">11. Termination</h2>
                <p>We may suspend or terminate your access if you violate these Terms or misuse the Service. You may stop using the Service at any time.</p>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">12. Limitation of Liability</h2>
                <p>ZeraSpend is not liable for financial losses, missed overcharges, business decisions, or indirect damages.</p>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">13. Indemnification</h2>
                <p>You agree to indemnify and hold ZeraSpend harmless from any claims arising from your use of the Service or your vendor communications.</p>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">14. Changes to Terms</h2>
                <p>We may update these Terms. Continued use means you accept the updated Terms.</p>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">15. Governing Law</h2>
                <p>These Terms are governed by the laws applicable to your business jurisdiction unless otherwise required.</p>
              </div>

              <div className="space-y-12 pt-12 border-t border-slate-100">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">16. Contact</h2>
                <p>For questions about these Terms, contact: <a href="mailto:support@zeraspend.com" className="text-primary font-bold">support@zeraspend.com</a></p>
                <div className="p-10 bg-slate-900 text-white rounded-[2.5rem] text-center">
                   <p className="text-lg font-bold mb-0">By using ZeraSpend, you acknowledge that you have read and agree to these Terms of Service.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}

function PricingPage({ onBack, onBookDemo }: { onBack: () => void, onBookDemo: () => void }) {
  const [annualSpend, setAnnualSpend] = useState(1000000); // Default $1M
  const estimatedSavingsMin = annualSpend * 0.02;
  const estimatedSavingsMax = annualSpend * 0.05;

  return (
    <div className="min-h-screen bg-white selection:bg-primary-container selection:text-primary-dim font-sans text-slate-900 overflow-x-hidden">
      <SEO 
        title="Pricing | ZeraSpend" 
        description="Transparent pricing based on your invoice volume. Zero setup fees, zero hidden costs, and unlimited users. See ZeraSpend's ROI-driven pricing plans." 
      />

      {/* Hero Section */}
      <section className="pt-48 pb-20 px-6 bg-slate-50 relative overflow-hidden text-center">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-tight mb-8 text-slate-900">
              Simple Pricing. <br/><span className="text-primary">Real Savings.</span>
            </h2>
            <p className="text-xl md:text-2xl text-slate-500 font-medium mb-4">
              Start free. Pay only when you see value. No contracts. No hidden fees.
            </p>
            <p className="text-sm text-slate-400 font-bold uppercase tracking-widest italic">
              Works with your existing workflow. No ERP changes required.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {/* BETA ACCESS */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl p-8 md:p-12 flex flex-col hover:border-primary/20 transition-all group relative"
            >
              <div className="absolute top-8 right-8 px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-full">100% OFF</div>
              <div className="mb-10">
                <h3 className="text-2xl font-black text-slate-900 mb-6">Beta Access</h3>
                <div className="text-slate-400 font-bold text-sm line-through mb-1">$99</div>
                <div className="flex items-baseline gap-2 mb-8">
                  <span className="text-5xl font-black text-slate-900">Free</span>
                  <span className="text-slate-400 font-bold text-lg">/ month</span>
                </div>
                <div className="flex items-center gap-3 text-primary font-bold">
                  <Sparkles className="w-6 h-6" />
                  <span className="text-lg">100 AI Audit Credits/mo</span>
                </div>
              </div>

              <button onClick={onBookDemo} className="w-full py-5 border-2 border-primary text-primary rounded-3xl font-black text-lg hover:bg-primary/5 transition-all active:scale-95 mb-4">
                Apply for Beta
              </button>
              <p className="text-center text-xs text-slate-400 font-bold mb-10">Limited to first 10 companies</p>

              <div className="bg-slate-50 rounded-[2rem] p-6 mb-10 space-y-4">
                <div className="flex items-center gap-3 text-sm font-bold text-slate-600">
                  <CheckCircle2 className="w-5 h-5 text-primary/40 shrink-0" /> 30 Days Free Trial
                </div>
                <div className="flex items-center gap-3 text-sm font-bold text-slate-600">
                  <CheckCircle2 className="w-5 h-5 text-primary/40 shrink-0" /> Basic Overcharge Detection
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6">Beta Benefits:</div>
                {[
                  "Up to 100 invoices",
                  "Contract & vendor storage",
                  "Detailed audit reports",
                  "Draft dispute emails",
                  "Priority Beta support"
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm font-bold text-slate-600">
                    <Check className="w-4 h-4 text-primary shrink-0" /> {f}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* FOUNDING PLAN */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-[2.5rem] border-4 border-primary shadow-2xl p-8 md:p-12 flex flex-col relative z-10 scale-[1.02]"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-8 py-2 bg-primary text-white text-xs font-black uppercase tracking-widest rounded-full whitespace-nowrap">MOST POPULAR</div>
              <div className="absolute top-8 right-8 px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-full">50% OFF</div>
              
              <div className="mb-10">
                <h3 className="text-2xl font-black text-slate-900 mb-6">Founding Plan</h3>
                <div className="text-slate-400 font-bold text-sm line-through mb-1">$199</div>
                <div className="flex items-baseline gap-2 mb-8">
                  <span className="text-6xl font-black text-slate-900">$99</span>
                  <span className="text-slate-400 font-bold text-lg">/ month</span>
                </div>
                <div className="flex items-center gap-3 text-primary font-bold">
                  <Sparkles className="w-6 h-6" />
                  <span className="text-lg">250 AI Audit Credits/mo</span>
                </div>
              </div>

              <button onClick={onBookDemo} className="w-full py-5 bg-primary text-white rounded-3xl font-black text-lg hover:shadow-xl hover:shadow-primary/30 transition-all active:scale-95 mb-4">
                Continue After Beta
              </button>
              <p className="text-center text-xs text-slate-400 font-bold mb-10">Early Adopter Pricing (Limited)</p>

              <div className="bg-slate-50 rounded-[2rem] p-6 mb-10 space-y-4">
                <div className="flex items-center gap-3 text-sm font-bold text-slate-600">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> 1 inbox connection
                </div>
                <div className="flex items-center gap-3 text-sm font-bold text-slate-600">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> Detailed reports + drafts
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6">Everything in Beta, Plus:</div>
                {[
                  "Up to 100 invoices / month",
                  "Contract + vendor database",
                  "Priority overcharge detection",
                  "Advanced audit analytics",
                  "Locked-in pricing for 2 years"
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm font-bold text-slate-600">
                    <Check className="w-4 h-4 text-primary shrink-0" /> {f}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* SCALING PLANS */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl p-8 md:p-12 flex flex-col hover:border-primary/20 transition-all group"
            >
              <div className="mb-10">
                <h3 className="text-2xl font-black text-slate-900 mb-6">Scaling Plans</h3>
                <div className="text-slate-400 font-bold text-sm mb-1 opacity-0">Placeholder</div>
                <div className="flex items-baseline gap-2 mb-8">
                  <span className="text-5xl font-black text-slate-900">Custom</span>
                </div>
                <div className="flex items-center gap-3 text-primary font-bold">
                  <Sparkles className="w-6 h-6" />
                  <span className="text-lg">Unlimited AI Audit Credits</span>
                </div>
              </div>

              <button onClick={onBookDemo} className="w-full py-5 border-2 border-slate-900 text-slate-900 rounded-3xl font-black text-lg hover:bg-slate-50 transition-all active:scale-95 mb-4">
                Book Demo for Early Access
              </button>
              <p className="text-center text-xs text-slate-400 font-bold mb-10">Coming Soon</p>

              <div className="bg-slate-50 rounded-[2rem] p-6 mb-10 space-y-4">
                <div className="flex items-center gap-3 text-sm font-bold text-slate-600">
                  <CheckCircle2 className="w-5 h-5 text-primary/40 shrink-0" /> ERP Integrations
                </div>
                <div className="flex items-center gap-3 text-sm font-bold text-slate-600">
                  <CheckCircle2 className="w-5 h-5 text-primary/40 shrink-0" /> Multi-entity support
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6">Future Capabilities:</div>
                {[
                  "Higher invoice volume",
                  "Multi-inbox support",
                  "Advanced workflows",
                  "Custom security protocols",
                  "Dedicated success manager"
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm font-bold text-slate-300">
                    <Check className="w-4 h-4 text-primary/30 shrink-0" /> {f}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BETA OFFER */}
      <section className="py-24 px-6">
         <div className="max-w-5xl mx-auto bg-primary/5 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden border border-primary/10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -mr-32 -mt-32" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }}>
               <div className="inline-flex items-center gap-2 px-4 py-1 bg-primary text-white rounded-full text-[10px] font-black uppercase tracking-widest mb-6">Beta Offer</div>
               <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6">Early Access: Free for 30–60 days</h2>
               <p className="text-xl text-slate-600 font-medium mb-10 max-w-2xl mx-auto leading-relaxed">
                  Join our early access program. Get full product access, zero cost, and help shape the future of ZeraSpend. Limited to the first 10 companies.
               </p>
               <button onClick={onBookDemo} className="px-12 py-5 primary-gradient text-white rounded-full font-bold text-lg hover:scale-105 transition-all shadow-xl">
                  Apply for Beta
               </button>
            </motion.div>
         </div>
      </section>



      {/* NO-RISK SECTION */}
      <section className="py-24 px-6 text-center bg-slate-50">
        <div className="max-w-4xl mx-auto">
           <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-10 text-primary shadow-xl shadow-primary/10"><ShieldCheck className="w-10 h-10" /></div>
           <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-12">No risk. Full control.</h2>
           <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { title: "No Contracts", desc: "No long-term commitments." },
                { title: "Cancel Anytime", desc: "One-click cancellation." },
                { title: "Manual Review", desc: "No auto-emails sent." },
                { title: "Total Privacy", desc: "You approve every action." }
              ].map((item, i) => (
                <div key={i} className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
                   <h5 className="font-bold text-sm mb-2">{item.title}</h5>
                   <p className="text-slate-400 text-xs font-medium leading-relaxed">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-16 text-center">Frequently Asked Questions</h2>
          <div className="space-y-8">
            {[
              {
                q: "Do I need to change my accounting system?",
                a: "No. ZeraSpend works alongside your existing AP workflow. No ERP integrations or system changes are required."
              },
              {
                q: "Do you send emails automatically?",
                a: "Never. We generate draft dispute emails for you to review, edit, and send. You maintain 100% control over vendor communications."
              },
              {
                q: "How long does setup take?",
                a: "Less than 2 minutes. You just connect your email or forward invoices to get started."
              },
              {
                q: "What if I have low invoice volume?",
                a: "Our Starter plan is specifically designed for small teams and lower volumes. You can always scale as your company grows."
              }
            ].map((faq, i) => (
              <div key={i} className="p-8 rounded-3xl bg-slate-50 border border-slate-100">
                <h4 className="text-lg font-bold mb-4">{faq.q}</h4>
                <p className="text-slate-500 font-medium leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 md:py-40 px-6 text-center bg-white relative">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-8 leading-tight">Start catching <br/>overcharges today</h2>
          <p className="text-xl text-slate-500 mb-12 max-w-2xl mx-auto font-medium">Try ZeraSpend free. See results with your first invoices.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <button onClick={onBookDemo} className="w-full sm:w-auto px-12 py-5 primary-gradient text-white rounded-full font-bold text-lg hover:scale-105 transition-all shadow-xl">
              Start Free Trial
            </button>
            <button onClick={onBookDemo} className="w-full sm:w-auto px-12 py-5 bg-white text-slate-900 border border-slate-200 rounded-full font-bold text-lg hover:bg-slate-50 transition-all">
              Apply for Beta
            </button>
          </div>
        </motion.div>
      </section>

    </div>
  );
}

function ContactPage({ onBack }: { onBack: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const form = e.target as HTMLFormElement;
    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/meengrjl", {
        method: "POST",
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setIsSuccess(true);
        setTimeout(() => {
          onBack();
        }, 3500);
      } else {
        alert("Oops! There was a problem submitting your message. Please try again.");
      }
    } catch (error) {
      alert("Oops! There was a network problem. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-6 selection:bg-primary-container">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }} 
          className="text-center space-y-6 max-w-md p-12 bg-white rounded-[2.5rem] tinted-shadow border border-slate-100"
        >
          <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-black tracking-tighter">Message Sent!</h2>
          <p className="text-on-surface-variant font-medium text-lg leading-relaxed">
            We've received your message and will get back to you shortly.
          </p>
          <div className="pt-4">
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
               <motion.div 
                 initial={{ width: 0 }} 
                 animate={{ width: "100%" }} 
                 transition={{ duration: 3.5, ease: "linear" }}
                 className="h-full bg-primary" 
               />
            </div>
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mt-4">Redirecting to home...</p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white selection:bg-primary-container selection:text-primary-dim font-sans text-slate-900 overflow-x-hidden">
      <SEO 
        title="Contact Us | ZeraSpend" 
        description="Get in touch with the ZeraSpend team. We are here to help you stop vendor overcharges, setup your account, or answer any questions." 
      />
      {/* Hero Section */}
      <section className="pt-48 pb-20 px-6 bg-slate-50 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-tight mb-8 text-slate-900">
              Get in <span className="text-primary">Touch.</span>
            </h2>
            <p className="text-xl md:text-2xl text-slate-500 font-medium max-w-2xl mx-auto">
              Have questions about ZeraSpend? We're here to help you stop vendor overcharges.
            </p>
          </motion.div>
        </div>
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          {/* Left Side: Contact Info */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-extrabold mb-8">Contact Information</h2>
            <p className="text-lg text-slate-500 mb-12 leading-relaxed">
              Whether you're a small business or a growing enterprise, our team is ready to help you optimize your vendor spend.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-primary/5 text-primary rounded-2xl flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xl mb-1">Email Us</h4>
                  <p className="text-slate-500 font-medium">For support and general inquiries:</p>
                  <a href="mailto:info@zeraspend.com" className="text-primary font-bold text-lg hover:underline">info@zeraspend.com</a>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-primary/5 text-primary rounded-2xl flex items-center justify-center shrink-0">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xl mb-1">Our Headquarters</h4>
                  <p className="text-slate-500 font-medium">ZeraSpend HQ</p>
                  <p className="text-slate-900 font-bold text-lg">Pune, India</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-primary/5 text-primary rounded-2xl flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xl mb-1">Business Hours</h4>
                  <p className="text-slate-500 font-medium leading-relaxed">
                    Monday — Friday: 9:00 AM – 6:00 PM IST<br/>
                    Saturday: 10:00 AM – 2:00 PM IST
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-16 border-t border-slate-100">
              <div className="flex items-center gap-4">
                <a href="#" className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center hover:bg-primary transition-colors shadow-lg">
                  <Globe className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center hover:bg-primary transition-colors shadow-lg">
                  <AtSign className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Contact Form */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white p-8 md:p-12 rounded-[2.5rem] tinted-shadow border border-slate-100">
            <h3 className="text-2xl font-extrabold mb-8 text-slate-900">Send us a message</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400">First Name</label>
                  <input name="firstName" required className="w-full px-6 py-4 bg-slate-50 rounded-xl font-medium focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all outline-none border border-transparent focus:border-primary/20" placeholder="Sarah" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400">Last Name</label>
                  <input name="lastName" required className="w-full px-6 py-4 bg-slate-50 rounded-xl font-medium focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all outline-none border border-transparent focus:border-primary/20" placeholder="Chen" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400">Work Email</label>
                <input name="email" required type="email" className="w-full px-6 py-4 bg-slate-50 rounded-xl font-medium focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all outline-none border border-transparent focus:border-primary/20" placeholder="sarah@company.com" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400">Subject</label>
                <select name="subject" className="w-full px-6 py-4 bg-slate-50 rounded-xl font-medium focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all outline-none border border-transparent focus:border-primary/20 appearance-none">
                  <option>General Inquiry</option>
                  <option>Product Support</option>
                  <option>Sales & Pricing</option>
                  <option>Partnership</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400">Message</label>
                <textarea name="message" required rows={4} className="w-full px-6 py-4 bg-slate-50 rounded-xl font-medium focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all outline-none border border-transparent focus:border-primary/20 resize-none" placeholder="How can we help you?" />
              </div>
              <button 
                disabled={isSubmitting}
                className={`w-full py-5 text-white rounded-xl font-bold text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-xl mt-4 flex items-center justify-center gap-3 ${isSubmitting ? 'bg-slate-400 cursor-not-allowed' : 'primary-gradient'}`}
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Back to Home Button */}
      <footer className="py-12 border-t border-slate-100 text-center">
        <button onClick={onBack} className="text-slate-400 hover:text-primary font-bold transition-colors flex items-center gap-2 mx-auto">
          <ArrowRight className="w-4 h-4 rotate-180" /> Return to Home
        </button>
      </footer>
    </div>
  );
}



function AnimatedNumber({ value, prefix = "", suffix = "" }: { value: number, prefix?: string, suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(value);
  
  useEffect(() => {
    let start = displayValue;
    const end = value;
    const duration = 1000;
    const startTime = performance.now();

    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      
      const current = Math.floor(start + (end - start) * ease);
      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    requestAnimationFrame(update);
  }, [value]);

  return <span>{prefix}{displayValue.toLocaleString()}{suffix}</span>;
}


function LiveAuditSimulation() {
  return (
    <div className="relative w-full max-w-4xl mx-auto mt-16 perspective-1000">
      <motion.div 
        initial={{ rotateX: 10, y: 50, opacity: 0 }}
        whileInView={{ rotateX: 0, y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="bg-white rounded-[1.5rem] md:rounded-[2rem] shadow-2xl overflow-hidden border border-slate-200"
      >
        {/* Invoice Header */}
        <div className="p-6 md:p-8 border-b border-slate-100 bg-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="text-lg md:text-xl font-bold text-slate-800">Invoice #INV-2024-089</div>
            <div className="text-sm text-slate-500 font-medium">Acme Corp - Enterprise Software License</div>
          </div>
          <div className="md:text-right">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Total Due</div>
            <div className="text-2xl md:text-3xl font-extrabold text-slate-800">$142,500.00</div>
          </div>
        </div>
        
        {/* Invoice Body */}
        <div className="p-6 md:p-8 relative">
          <div className="grid grid-cols-12 gap-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-6 border-b border-slate-100 pb-3">
            <div className="col-span-12 md:col-span-6">Description</div>
            <div className="hidden md:block col-span-2 text-right">Qty</div>
            <div className="hidden md:block col-span-2 text-right">Rate</div>
            <div className="col-span-12 md:col-span-2 text-right">Amount</div>
          </div>

          <div className="space-y-8 relative z-10">
            {/* Line 1 - Normal */}
            <div className="grid grid-cols-12 gap-4 items-center text-sm md:text-base font-medium text-slate-600">
              <div className="col-span-8 md:col-span-6 flex items-center gap-3 md:gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0"><CloudCheck className="w-5 h-5 text-slate-500" /></div>
                Standard Support Package
              </div>
              <div className="hidden md:block col-span-2 text-right">1</div>
              <div className="hidden md:block col-span-2 text-right">$12,000</div>
              <div className="col-span-4 md:col-span-2 text-right font-bold text-slate-800">$12,000</div>
            </div>

            {/* Line 2 - Error */}
            <div className="grid grid-cols-12 gap-4 items-center text-sm md:text-base font-medium text-slate-600 relative">
              <div className="col-span-8 md:col-span-6 flex items-center gap-3 md:gap-4">
                <div className="w-10 h-10 rounded-xl bg-error/10 flex items-center justify-center shrink-0"><Briefcase className="w-5 h-5 text-error" /></div>
                <span className="text-error font-bold">Enterprise User Licenses</span>
              </div>
              <div className="hidden md:block col-span-2 text-right">500</div>
              <div className="hidden md:block col-span-2 text-right text-error line-through decoration-2">$150</div>
              <div className="col-span-4 md:col-span-2 text-right font-bold text-error">$75,000</div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-250px" }}
                transition={{ duration: 0.5, delay: 1 }}
                className="absolute left-4 md:left-[25%] -top-24 md:-top-16 bg-white p-4 rounded-xl shadow-2xl border border-error/20 flex items-start gap-4 z-30 min-w-[280px] max-w-sm"
              >
                <div className="w-8 h-8 rounded-full bg-error/10 flex items-center justify-center shrink-0 mt-0.5">
                  <AlertTriangle className="w-4 h-4 text-error" />
                </div>
                <div>
                <div className="text-[10px] font-bold text-error uppercase tracking-widest mb-1">Contract Violation</div>
                  <div className="text-sm font-medium text-slate-600 leading-relaxed mb-2">We make sure vendors charge exactly what you agreed. Vendor billed <span className="font-bold text-error">$150/user</span> instead of <span className="font-bold text-slate-800">$120</span>.</div>
                  <div className="text-xs font-bold text-primary flex items-center gap-1"><ArrowRight className="w-3 h-3" /> Auto-disputing $15,000</div>
                </div>
              </motion.div>
            </div>

            {/* Line 3 - Normal */}
            <div className="grid grid-cols-12 gap-4 items-center text-sm md:text-base font-medium text-slate-600">
              <div className="col-span-8 md:col-span-6 flex items-center gap-3 md:gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0"><Database className="w-5 h-5 text-slate-500" /></div>
                Data Storage Overage (TB)
              </div>
              <div className="hidden md:block col-span-2 text-right">45</div>
              <div className="hidden md:block col-span-2 text-right">$100</div>
              <div className="col-span-4 md:col-span-2 text-right font-bold text-slate-800">$4,500</div>
            </div>

            {/* Line 4 - Error */}
            <div className="grid grid-cols-12 gap-4 items-center text-sm md:text-base font-medium text-slate-600 relative">
              <div className="col-span-8 md:col-span-6 flex items-center gap-3 md:gap-4">
                <div className="w-10 h-10 rounded-xl bg-error/10 flex items-center justify-center shrink-0"><ShieldAlert className="w-5 h-5 text-error" /></div>
                <span className="text-error font-bold">Implementation Consulting</span>
              </div>
              <div className="hidden md:block col-span-2 text-right">1</div>
              <div className="hidden md:block col-span-2 text-right text-error line-through decoration-2">$51,000</div>
              <div className="col-span-4 md:col-span-2 text-right font-bold text-error">$51,000</div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-250px" }}
                transition={{ duration: 0.5, delay: 2.5 }}
                className="absolute right-4 md:right-[5%] top-16 md:-top-16 bg-white p-4 rounded-xl shadow-2xl border border-error/20 flex items-start gap-4 z-30 min-w-[280px] max-w-sm"
              >
                <div className="w-8 h-8 rounded-full bg-error/10 flex items-center justify-center shrink-0 mt-0.5">
                  <RefreshCw className="w-4 h-4 text-error" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-error uppercase tracking-widest mb-1">Duplicate Invoice</div>
                  <div className="text-sm font-medium text-slate-600 leading-relaxed mb-2">This service was already billed and paid on <span className="font-bold text-slate-800">INV-2024-041</span>.</div>
                  <div className="text-xs font-bold text-primary flex items-center gap-1"><ArrowRight className="w-3 h-3" /> Auto-disputing $51,000</div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Scanner Line */}
          <motion.div 
            initial={{ top: "-10%" }}
            whileInView={{ top: "110%" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 4, ease: "linear", delay: 0.2 }}
            className="absolute left-0 w-full h-1 bg-primary/80 z-20 shadow-[0_0_20px_#6a37d4]"
          >
            <div className="absolute top-0 left-0 w-full h-[200px] bg-gradient-to-t from-primary/10 to-transparent -translate-y-full pointer-events-none" />
            <div className="absolute top-0 left-0 w-full h-[2px] bg-white opacity-80 shadow-[0_0_10px_#fff]" />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

function LoginPage({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-primary-container selection:text-primary-dim">
      <nav className="p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={onBack}>
            <img src="/ZeraSpend Logo v1.svg" alt="ZeraSpend Logo" className="h-8 w-auto object-contain" />
            <span className="text-xl font-extrabold tracking-tighter text-slate-900">ZeraSpend</span>
          </div>
          <button onClick={onBack} className="text-slate-600 hover:text-primary font-bold flex items-center gap-2 transition-colors px-4 py-2 rounded-full hover:bg-white">
            <X className="w-5 h-5" /> Close
          </button>
        </div>
      </nav>

      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[2.5rem] p-8 md:p-12 w-full max-w-md shadow-2xl border border-slate-100"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">Welcome back</h2>
            <p className="text-slate-500 font-medium text-sm">Enter your details to sign in to your account</p>
          </div>
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2 text-left">
              <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500">Email Address</label>
              <input type="email" required className="w-full px-4 py-3 bg-slate-50 rounded-xl font-medium focus:bg-white focus:ring-2 focus:ring-primary/20 border border-slate-100 outline-none transition-all" placeholder="you@company.com" />
            </div>
            <div className="space-y-2 text-left">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500">Password</label>
                <button type="button" className="text-[10px] font-bold text-primary hover:text-primary/80 transition-colors">Forgot?</button>
              </div>
              <input type="password" required className="w-full px-4 py-3 bg-slate-50 rounded-xl font-medium focus:bg-white focus:ring-2 focus:ring-primary/20 border border-slate-100 outline-none transition-all" placeholder="••••••••" />
            </div>
            <button type="submit" className="w-full py-4 primary-gradient text-white rounded-xl font-bold hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-primary/20 mt-6">
              Sign In
            </button>
          </form>
          <div className="mt-8 text-center text-sm font-medium text-slate-500">
            Don't have an account? <button onClick={onBack} className="text-primary font-bold hover:text-primary/80 transition-colors ml-1">Book a Demo</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function App() {
  const [vendorSpend, setVendorSpend] = useState(5.5);
  const [leakageSpend, setLeakageSpend] = useState(1000000);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const goHome = () => { navigate('/'); window.scrollTo(0, 0); };
  const goTo = (path: string) => { navigate(path); window.scrollTo(0, 0); setIsMobileMenuOpen(false); };

  const isSubPage = location.pathname !== '/';

  return (
    <div className="min-h-screen overflow-x-hidden selection:bg-primary-container selection:text-primary-dim">
      {/* TopNavBar — hidden on /demo and /login */}
      {location.pathname !== '/demo' && location.pathname !== '/login' && (
      <nav className="fixed top-0 left-0 right-0 z-[100] max-w-6xl mx-auto px-4 md:px-8 py-3 mt-4 md:mt-6">
        <div className="glass-nav rounded-full tinted-shadow flex justify-between items-center px-6 md:px-8 py-2 md:py-3 relative">
          <div className="flex items-center gap-10">
            <Link to="/" onClick={() => window.scrollTo(0,0)} className="flex items-center gap-3">
              <img src="/ZeraSpend Logo v1.svg" alt="ZeraSpend Logo" className="h-10 md:h-12 w-auto object-contain" />
              <span className="text-xl md:text-2xl font-extrabold tracking-tighter text-slate-900">ZeraSpend</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link to="/features" onClick={() => window.scrollTo(0,0)} className="pb-1 transition-colors text-on-surface-variant hover:text-primary font-medium border-b-2 border-transparent">Features</Link>
              <Link to="/how-it-works" onClick={() => window.scrollTo(0,0)} className="pb-1 transition-colors text-on-surface-variant hover:text-primary font-medium border-b-2 border-transparent">How It Works</Link>
              <Link to="/pricing" onClick={() => window.scrollTo(0,0)} className="pb-1 transition-colors text-on-surface-variant hover:text-primary font-medium border-b-2 border-transparent">Pricing</Link>
              <Link to="/security" onClick={() => window.scrollTo(0,0)} className="pb-1 transition-colors text-on-surface-variant hover:text-primary font-medium border-b-2 border-transparent">Security</Link>
              <Link to="/live-audit" onClick={() => window.scrollTo(0,0)} className="pb-1 transition-colors text-on-surface-variant hover:text-primary font-medium border-b-2 border-transparent">Live Audit</Link>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <Link to="/login" onClick={() => window.scrollTo(0,0)} className="hidden sm:block px-4 md:px-6 py-2 text-on-surface-variant font-semibold hover:text-primary transition-colors">Log In</Link>
            <Link
              to="/demo"
              onClick={() => window.scrollTo(0,0)}
              className="px-5 md:px-8 py-2 md:py-2.5 primary-gradient text-white rounded-full font-bold text-sm md:text-base active:scale-95 transition-transform tinted-shadow"
            >
              Book Demo
            </Link>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:text-primary transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu Overlay */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute top-full left-0 right-0 mt-4 bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-slate-100 flex flex-col gap-4 md:hidden z-50"
              >
                <Link to="/features" onClick={() => goTo('/features')} className="text-left py-2 font-bold text-slate-700">Features</Link>
                <Link to="/how-it-works" onClick={() => goTo('/how-it-works')} className="text-left py-2 font-bold text-slate-700">How It Works</Link>
                <Link to="/pricing" onClick={() => goTo('/pricing')} className="text-left py-2 font-bold text-slate-700">Pricing</Link>
                <Link to="/login" onClick={() => goTo('/login')} className="text-left py-2 font-bold text-slate-700">Log In</Link>
                <Link to="/security" onClick={() => goTo('/security')} className="text-left py-2 font-bold text-slate-700">Security</Link>
                <Link to="/live-audit" onClick={() => goTo('/live-audit')} className="text-left py-2 font-bold text-slate-700 text-primary">Live Audit</Link>
                <Link to="/contact" onClick={() => goTo('/contact')} className="text-left py-2 font-bold text-slate-700">Contact</Link>
                <div className="h-px bg-slate-100 my-2" />
                <Link to="/demo" onClick={() => goTo('/demo')} className="w-full py-4 primary-gradient text-white rounded-2xl font-bold text-center">Book Demo</Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
      )}

      <main className="relative">
        <Routes>
          <Route path="/about" element={<AboutPage onBack={goHome} />} />
          <Route path="/privacy" element={<PrivacyPage onBack={goHome} />} />
          <Route path="/security" element={<SecurityPage onBack={goHome} onBookDemo={() => goTo('/demo')} />} />
          <Route path="/live-audit" element={<LiveAuditPage onBack={goHome} onBookDemo={() => goTo('/demo')} />} />
          <Route path="/features" element={<FeaturesPage onBack={goHome} onBookDemo={() => goTo('/demo')} onViewDemo={() => setShowVideoModal(true)} />} />
          <Route path="/how-it-works" element={<HowItWorksPage onBack={goHome} onBookDemo={() => goTo('/demo')} onViewDemo={() => setShowVideoModal(true)} />} />
          <Route path="/pricing" element={<PricingPage onBack={goHome} onBookDemo={() => goTo('/demo')} />} />
          <Route path="/terms" element={<TermsPage onBack={goHome} />} />
          <Route path="/contact" element={<ContactPage onBack={goHome} />} />
          <Route path="/demo" element={<DemoPage onBack={goHome} />} />
          <Route path="/login" element={<LoginPage onBack={goHome} />} />
          <Route path="/" element={(
          <>
            <SEO 
              title="ZeraSpend | AI Invoice Auditing & Vendor Overcharge Detection" 
              description="Catch vendor overcharges before you pay. ZeraSpend uses AI-powered invoice auditing and contract validation to detect billing errors, duplicate charges, and pricing violations." 
            />

      {/* Hero Section */}
      <section className="relative pt-32 md:pt-48 pb-20 md:pb-32 px-6">
        <div className="absolute top-[-5%] left-[-5%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-primary/10 blur-[80px] md:blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] rounded-full bg-secondary-container/30 blur-[80px] md:blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-6 md:space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-surface-container-low rounded-full">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-on-surface-variant">Setup in minutes. See results in weeks.</span>
              </div>
              
              <h2 className="text-[3.6rem] sm:text-5xl md:text-[4.5rem] font-extrabold leading-[1.1] md:leading-[1.05] tracking-tighter text-on-surface">
                Stop Vendor Overcharges <br className="hidden sm:block"/>
                <span className="text-primary">Before You Pay Them.</span>
              </h2>
              
              <p className="text-lg md:text-xl text-on-surface-variant mb-6 font-medium">
                The first line of defense for your bottom line. We make sure vendors charge exactly what you agreed — before you pay them.
              </p>
              <p className="text-primary font-bold mb-12">
                Companies typically lose 2–5% of vendor spend to billing errors.
              </p>
              
              <div className="flex flex-col items-start md:flex-row gap-4 md:gap-5 pt-8 md:pt-4">
                <button 
                  onClick={() => { navigate('/demo'); window.scrollTo(0,0); }}
                  className="w-64 md:w-auto px-8 md:px-12 py-4 md:py-[1.15rem] primary-gradient text-white rounded-full font-bold text-base md:text-lg hover:scale-105 active:scale-95 transition-all"
                >
                  Start Saving Now
                </button>
                <button onClick={() => setShowVideoModal(true)} className="w-64 md:w-auto px-8 md:px-12 py-4 md:py-[1.15rem] bg-white text-primary rounded-full font-bold text-base md:text-lg hover:bg-slate-50 active:scale-95 transition-all shadow-sm ring-1 ring-slate-100">
                  View Demo
                </button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
              className="relative mt-32 md:mt-0 h-[450px] md:h-[550px] w-full"
            >
              <div className="absolute inset-0 bg-primary/5 rounded-[3rem] blur-3xl -z-20" />
              
              {/* Orbital Background Decorations */}
              <div className="absolute inset-[-15%] md:inset-[-25%] -z-10 pointer-events-none opacity-60">
                <svg viewBox="0 0 800 800" className="w-full h-full text-primary/20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Outer System */}
                  <motion.g
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    style={{ transformOrigin: "400px 400px" }}
                  >
                    <ellipse cx="400" cy="400" rx="350" ry="250" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
                    
                    {/* Top Dot */}
                    <g transform="translate(400, 150)">
                      <circle cx="0" cy="0" r="6" fill="#8b5cf6" />
                      <circle cx="0" cy="0" r="14" fill="#8b5cf6" opacity="0.2" />
                    </g>
                    {/* Right Dot */}
                    <g transform="translate(750, 400)">
                      <circle cx="0" cy="0" r="4" fill="#8b5cf6" />
                      <circle cx="0" cy="0" r="10" fill="#8b5cf6" opacity="0.2" />
                    </g>
                    {/* Left Dot */}
                    <g transform="translate(50, 400)">
                      <circle cx="0" cy="0" r="7" fill="#8b5cf6" />
                      <circle cx="0" cy="0" r="16" fill="#8b5cf6" opacity="0.2" />
                    </g>
                  </motion.g>

                  {/* Inner System */}
                  <motion.g
                    animate={{ rotate: [360, 0] }}
                    transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                    style={{ transformOrigin: "400px 420px" }}
                  >
                    <ellipse cx="400" cy="420" rx="220" ry="160" stroke="currentColor" strokeWidth="1" />
                    
                    {/* Bottom Dot */}
                    <g transform="translate(400, 580)">
                      <circle cx="0" cy="0" r="5" fill="#8b5cf6" />
                      <circle cx="0" cy="0" r="12" fill="#8b5cf6" opacity="0.2" />
                    </g>
                    {/* Left Dot */}
                    <g transform="translate(180, 420)">
                      <circle cx="0" cy="0" r="3" fill="#8b5cf6" opacity="0.6" />
                    </g>
                    {/* Right Dot */}
                    <g transform="translate(620, 420)">
                      <circle cx="0" cy="0" r="3" fill="#8b5cf6" opacity="0.6" />
                    </g>
                  </motion.g>
                </svg>
              </div>
              
              {/* Back Card: Invoice */}
              <motion.div
                initial={{ opacity: 0, y: 20, rotate: -2 }}
                animate={{ opacity: 1, y: 0, rotate: -4 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="absolute top-0 left-[5%] md:left-[10%] w-[280px] md:w-[320px] bg-white rounded-3xl p-6 shadow-[0_20px_60px_-15px_rgba(106,55,212,0.15)] border border-slate-100 z-10"
              >
                <div className="flex justify-between items-center mb-6">
                  <div className="text-[11px] font-black tracking-widest uppercase text-slate-500">Invoice</div>
                  <div className="px-2.5 py-1 bg-primary text-white text-[10px] font-bold rounded-full flex items-center gap-1 shadow-md shadow-primary/20"><Sparkles className="w-3 h-3" /> AI Audit</div>
                </div>
                <div className="text-3xl font-extrabold text-slate-900 mb-6 pb-6 border-b border-slate-100">$24,860.00</div>
                <div className="space-y-4">
                  <div className="flex justify-between text-xs"><span className="text-slate-500 font-medium">Vendor</span><span className="font-bold text-slate-800">Global Supplies Co.</span></div>
                  <div className="flex justify-between text-xs"><span className="text-slate-500 font-medium">Invoice ID</span><span className="font-bold text-slate-800">INV-2024-1048</span></div>
                  <div className="flex justify-between text-xs"><span className="text-slate-500 font-medium">Date</span><span className="font-bold text-slate-800">Jun 12, 2024</span></div>
                </div>
              </motion.div>

              {/* Middle Card: Contract */}
              <motion.div
                initial={{ opacity: 0, x: 20, rotate: 2 }}
                animate={{ opacity: 1, x: 0, rotate: 6 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute top-[20%] right-[5%] md:right-0 w-[260px] md:w-[280px] bg-white rounded-3xl p-6 shadow-[0_25px_65px_-15px_rgba(106,55,212,0.15)] border border-slate-100 z-20"
              >
                <div className="text-[11px] font-black tracking-widest uppercase text-slate-500 mb-4">Contract</div>
                <div className="text-base font-extrabold text-slate-900 mb-6 pb-6 border-b border-slate-100">Global Supplies Co.</div>
                <div className="space-y-4">
                  <div className="flex justify-between text-xs"><span className="text-slate-500 font-medium">Contract ID</span><span className="font-bold text-slate-800">CT-2302</span></div>
                  <div className="flex justify-between text-xs"><span className="text-slate-500 font-medium">Valid Until</span><span className="font-bold text-slate-800">Dec 31, 2024</span></div>
                  <div className="flex justify-between text-xs"><span className="text-slate-500 font-medium">Agreed Amount</span><span className="font-bold text-slate-800">$22,400.00</span></div>
                </div>
              </motion.div>

              {/* Front Card 1: Overcharge */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute bottom-[10%] left-0 md:-left-[5%] w-[300px] md:w-[340px] bg-white rounded-3xl p-6 shadow-[0_30px_80px_-15px_rgba(106,55,212,0.2)] border border-slate-100 z-30"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded-full bg-error text-white flex items-center justify-center"><AlertTriangle className="w-3.5 h-3.5" /></div>
                  <div className="text-xs font-bold text-slate-800">Potential Overcharge Detected</div>
                </div>
                <div className="text-3xl font-extrabold text-error mb-3">$2,460.00</div>
                <div className="text-xs text-slate-500 font-medium mb-4">Price mismatch with contract #CT-2302</div>
                <div className="text-xs font-bold text-primary flex items-center gap-1 cursor-pointer hover:underline">View details <ArrowRight className="w-3 h-3" /></div>
              </motion.div>

              {/* Front Card 2: Validated */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.0 }}
                className="absolute bottom-[20%] right-[10%] w-[180px] bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-[0_20px_50px_-10px_rgba(16,185,129,0.2)] border border-emerald-100 z-40"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center"><Check className="w-3 h-3" /></div>
                  <div className="text-[11px] font-bold text-emerald-700">Validated</div>
                </div>
                <div className="text-[10px] text-slate-500 font-medium leading-relaxed">Line items match contract terms</div>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Informational Strip */}
      <section className="bg-slate-50 border-y border-slate-100 py-6 md:py-8 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 text-slate-700 font-extrabold text-sm md:text-base tracking-wider">
            <div className="flex items-center gap-2.5"><CheckCircle2 className="w-5 h-5 text-primary" /> No ERP Integration Required</div>
            <div className="flex items-center gap-2.5"><CheckCircle2 className="w-5 h-5 text-primary" /> Setup in &lt; 2 Minutes</div>
            <div className="hidden lg:flex items-center gap-2.5"><CheckCircle2 className="w-5 h-5 text-primary" /> Works with Gmail & Outlook</div>
          </div>
        </div>
      </section>


      {/* Revenue Leakage Section */}
      <section className="py-24 md:py-36 px-6 bg-[#0a0a14] relative overflow-hidden">
        {/* Atmospheric background glows */}
        <div className="absolute top-[-20%] left-[-10%] w-[700px] h-[700px] bg-error/10 rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-violet-900/20 rounded-full blur-[100px] pointer-events-none rotate-12" />
        <div className="absolute inset-0 opacity-30 pointer-events-none" style={{backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '60px 60px'}} />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-1.5 bg-error/15 text-error rounded-full mb-10 font-black text-[10px] uppercase tracking-widest border border-error/20 backdrop-blur-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-error animate-pulse" />
                Revenue Leakage
              </motion.div>

              {/* Headline */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter mb-6 text-white leading-[0.95]">
                Most companies are<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-error to-rose-400">unknowingly overpaying</span><br />
                <span className="text-white">their vendors.</span>
              </h2>

              <p className="text-slate-400 text-base md:text-lg font-medium leading-relaxed mb-12 max-w-lg">
                Duplicate invoices, pricing mismatches, expired contract rates, and hidden fees often slip through manual reviews — especially at scale.
              </p>

              {/* Stats — 2×2 pill grid */}
              <div className="grid grid-cols-2 gap-3 mb-12">
                {[
                  { value: "2–5%", label: "Avg. vendor spend lost", accent: "from-rose-500/20 to-rose-500/5", border: "border-rose-500/20", text: "text-rose-400", dot: "bg-rose-500" },
                  { value: "100+", label: "Invoices where review fails", accent: "from-violet-500/20 to-violet-500/5", border: "border-violet-500/20", text: "text-violet-400", dot: "bg-violet-500" },
                  { value: "$0", label: "ERP changes to get started", accent: "from-emerald-500/20 to-emerald-500/5", border: "border-emerald-500/20", text: "text-emerald-400", dot: "bg-emerald-500" },
                  { value: "< 2 min", label: "Average setup time", accent: "from-sky-500/20 to-sky-500/5", border: "border-sky-500/20", text: "text-sky-400", dot: "bg-sky-400" },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${stat.accent} border ${stat.border} p-4 flex flex-col gap-2 hover:scale-[1.03] transition-transform duration-300 cursor-default`}
                  >
                    <div className={`w-1.5 h-1.5 rounded-full ${stat.dot}`} />
                    <div className={`text-3xl font-black tracking-tighter ${stat.text}`}>{stat.value}</div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-snug">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Pull quote */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="relative p-5 rounded-2xl border border-error/20 mb-10 overflow-hidden"
                style={{background: 'rgba(239,68,68,0.06)'}}
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-error to-rose-400 rounded-l-2xl" />
                <p className="text-white/80 text-base md:text-lg font-medium italic leading-relaxed pl-3">
                  "This isn't just accounting noise —<br />it's <span className="text-white font-bold not-italic">preventable profit loss.</span>"
                </p>
              </motion.div>

              {/* CTA */}
              <motion.button
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                onClick={() => { navigate('/live-audit'); window.scrollTo(0,0); }}
                className="group inline-flex items-center gap-3 bg-gradient-to-r from-primary to-violet-500 text-white font-black px-7 py-4 rounded-2xl shadow-[0_0_40px_rgba(106,55,212,0.35)] hover:shadow-[0_0_60px_rgba(106,55,212,0.55)] transition-all duration-300 text-sm uppercase tracking-widest"
              >
                See Live Audit Demo
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </motion.button>
            </motion.div>

            {/* Right Column: Invoice Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative flex items-center justify-center"
            >
              {/* Ambient glows */}
              <div className="absolute -inset-10 bg-gradient-to-br from-primary/25 via-transparent to-error/15 rounded-[4rem] blur-3xl -z-10" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10" />

              <div className="w-full max-w-[420px] relative">

                {/* Ghost card behind */}
                <div className="absolute -top-6 -right-3 w-[88%] rounded-3xl p-5 shadow-xl border border-white/8 rotate-[5deg] opacity-40 pointer-events-none hidden md:block z-0" style={{background:'rgba(255,255,255,0.04)', backdropFilter:'blur(4px)'}}>
                  <div className="flex justify-between border-b border-white/8 pb-3 mb-3">
                    <div className="h-2.5 rounded-full w-24" style={{background:'rgba(255,255,255,0.1)'}} />
                    <div className="h-2.5 rounded-full w-16" style={{background:'rgba(255,255,255,0.1)'}} />
                  </div>
                  <div className="space-y-2.5">
                    <div className="h-1.5 rounded-full w-full" style={{background:'rgba(255,255,255,0.07)'}} />
                    <div className="h-1.5 rounded-full w-3/4" style={{background:'rgba(255,255,255,0.07)'}} />
                    <div className="h-1.5 rounded-full w-5/6" style={{background:'rgba(255,255,255,0.07)'}} />
                  </div>
                </div>

                {/* Main Invoice Card */}
                <div className="relative z-10 bg-white rounded-[2.5rem] shadow-[0_32px_80px_-10px_rgba(0,0,0,0.4),0_0_0_1px_rgba(0,0,0,0.06)] overflow-hidden pb-4">

                  {/* Card Header */}
                  <div className="flex justify-between items-start px-8 pt-8 pb-6 border-b border-slate-50">
                    <div>
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] mb-1.5">Vendor Invoice</div>
                      <div className="font-extrabold text-slate-900 text-xl leading-tight">Cloud Storage Inc.</div>
                      <div className="text-[11px] text-slate-400 font-semibold mt-1 tracking-wide">INV-2024-08-4421</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] mb-1.5">Total Amount</div>
                      <div className="font-black text-error text-2xl mb-2">$12,450.00</div>
                      <div className="inline-flex items-center gap-1.5 bg-error/10 text-error text-[10px] font-extrabold px-3 py-1.5 rounded-full border border-error/20 uppercase tracking-widest">
                        <span className="w-1.5 h-1.5 rounded-full bg-error" /> Flagged
                      </div>
                    </div>
                  </div>

                  {/* Line Items */}
                  <div className="px-6 py-6 space-y-4">

                    {/* Line 1 — Rate Mismatch */}
                    <div className="rounded-[2.5rem] border border-violet-100 bg-[#f8f7fc] p-6">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-sm font-bold text-slate-800">Enterprise Seats (50)</span>
                        <span className="text-sm font-bold text-slate-900">$7,500.00</span>
                      </div>
                      <div className="text-xs text-slate-400 font-medium mb-3">Billed at $150/user</div>
                      <div className="inline-flex items-center gap-2 bg-violet-100/50 border border-violet-200 text-violet-700 text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest mb-4">
                        <Sparkles className="w-3 h-3" /> Rate Mismatch
                      </div>
                      <div className="pt-4 border-t border-violet-100/60 grid grid-cols-2 gap-4 text-xs">
                        <div><span className="text-slate-400 font-medium block mb-1">Contracted</span><span className="font-extrabold text-slate-700">$120/user</span></div>
                        <div><span className="text-slate-400 font-medium block mb-1">Billed</span><span className="font-extrabold text-error">$150/user</span></div>
                      </div>
                      <div className="mt-4 text-xs font-black text-error">Overcharge: $1,500.00</div>
                    </div>

                    {/* Line 2 — Duplicate */}
                    <div className="rounded-[2.5rem] border border-rose-100 bg-[#fdf8f8] p-6 relative">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-sm font-bold text-error">Data Processing Overage</span>
                        <span className="text-sm font-bold text-error">$3,200.00</span>
                      </div>
                      <div className="text-xs text-rose-400 font-medium mb-4">1.2 TB @ $2.66/GB</div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.7 }}
                        className="inline-flex items-center gap-2 bg-[#be185d] text-white text-[10px] font-black px-4 py-2 rounded-full shadow-md shadow-rose-900/20 uppercase tracking-widest"
                      >
                        <AlertTriangle className="w-3.5 h-3.5" /> Duplicate invoice detected
                      </motion.div>
                    </div>

                    {/* Line 3 — Hidden Fee */}
                    <div className="rounded-[2.5rem] border border-amber-200 bg-[#fffcf0] p-6">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-sm font-bold text-slate-800">API Gateway Setup Fee</span>
                        <span className="text-sm font-bold text-slate-400 line-through decoration-error decoration-2">$1,750.00</span>
                      </div>
                      <div className="inline-flex items-center gap-2 bg-[#fef3c7] border border-[#fde68a] text-[#b45309] text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest mt-2 mb-3">
                        <AlertTriangle className="w-3 h-3" /> Hidden Fee
                      </div>
                      <div className="text-xs text-slate-500 font-medium leading-relaxed mb-3">Unauthorized surcharge. Not referenced in MSA.</div>
                      <div className="text-xs font-black text-[#ea580c] flex items-center gap-1.5"><span className="text-lg leading-none">⚡</span> Dispute recommended</div>
                    </div>

                    {/* Total bar */}
                    <div className="rounded-[2.5rem] border border-error/15 bg-error/5 px-6 py-5 flex justify-between items-center">
                      <div>
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Detected Overcharges</div>
                        <div className="text-xs text-slate-500 font-medium">3 issues found</div>
                      </div>
                      <div className="text-2xl font-black text-error">$6,450.00</div>
                    </div>

                  </div>

                  {/* Scanner animation */}
                  <motion.div
                    animate={{ top: ["0%", "100%"] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}
                    className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-violet-300 to-transparent z-30 pointer-events-none"
                    style={{boxShadow:'0 0 25px 8px rgba(139,92,246,0.2)'}}
                  />

                </div>

                {/* Floating badge */}
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.0 }}
                  className="absolute -bottom-6 -left-8 bg-white rounded-3xl shadow-2xl border border-slate-100 px-6 py-5 flex items-center gap-4 z-40"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center border border-emerald-100">
                    <ShieldCheck className="w-6 h-6 text-emerald-500" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Auto-flagged in</div>
                    <div className="text-lg font-black text-slate-900 leading-none">0.8 seconds</div>
                  </div>
                </motion.div>

              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leakage Calculator Section */}
      <section className="py-20 md:py-28 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-error/10 text-error rounded-full mb-8 font-black text-[10px] uppercase tracking-widest border border-error/5">
                <Calculator className="w-4 h-4" /> ROI Calculator
              </div>
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-8 leading-[0.95] text-slate-900">
                How Much <br />
                <span className="text-error">You’re Losing.</span>
              </h2>
              <p className="text-on-surface-variant text-lg md:text-xl font-medium leading-relaxed max-w-xl mb-10">
                Every year, companies lose <span className="text-slate-900 font-bold underline decoration-error/30">2–5% of their total vendor spend</span> to billing errors and hidden overcharges.
              </p>
              
              <div className="space-y-4">
                {[
                  { title: "Duplicate Billing", desc: "Paying for the same item twice." },
                  { title: "Price Creep", desc: "Subtle increases above contract rates." },
                  { title: "Hidden Fees", desc: "Unauthorized surcharges and taxes." }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="flex items-center gap-4 text-slate-600 font-bold text-sm"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-error" />
                    <div>
                      <span className="text-slate-900">{item.title}</span>
                      <span className="text-slate-400 font-medium ml-2">— {item.desc}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-[#0f172a] p-8 md:p-12 rounded-[2.5rem] text-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)] border border-white/5 relative z-10 overflow-hidden group">
                <div className="absolute top-0 right-0 w-48 h-48 bg-error/10 rounded-full blur-[80px] -mr-24 -mt-24 pointer-events-none" />

                <div className="relative z-20 space-y-8">
                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <div className="text-[9px] font-black tracking-[0.3em] uppercase text-slate-500">Annual Vendor Spend</div>
                      <div className="text-3xl font-black tracking-tighter">$<AnimatedNumber value={leakageSpend} /></div>
                    </div>
                    <div className="relative py-2">
                      <input 
                        type="range" 
                        min="100000" 
                        max="10000000" 
                        step="100000"
                        value={leakageSpend}
                        onChange={(e) => setLeakageSpend(Number(e.target.value))}
                        className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-error hover:accent-red-400 transition-all"
                      />
                    </div>
                  </div>

                  <div className="py-8 border-y border-white/5 relative overflow-hidden text-center">
                    <div className="text-[9px] font-black tracking-[0.3em] uppercase text-error mb-2">Estimated Annual Loss</div>
                    <div className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-3">
                      <span className="text-gradient-red-white">$<AnimatedNumber value={Math.floor(leakageSpend * 0.035)} /></span>
                    </div>
                    <p className="text-slate-500 text-xs font-medium italic">At an average leakage rate of 3.5%</p>
                  </div>

                  <div className="space-y-4">
                    {[
                      { label: "Duplicate Billing (Avg.)", val: 0.0085 },
                      { label: "Uncontracted Price Creep", val: 0.0122 },
                      { label: "Hidden Surcharges", val: 0.0064 }
                    ].map((row, idx) => (
                      <div key={idx} className="flex justify-between items-center text-sm">
                        <span className="text-slate-400 font-medium">{row.label}</span>
                        <span className="font-bold text-slate-200">$<AnimatedNumber value={Math.floor(leakageSpend * row.val)} /></span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-8 flex items-start gap-5 bg-white/[0.01] -mx-8 -mb-12 p-8 mt-6 border-t border-white/5">
                    <div className="w-10 h-10 rounded-xl bg-error/20 flex items-center justify-center text-error shrink-0">
                      <Zap className="w-5 h-5" />
                    </div>
                    <p className="text-xs md:text-sm font-medium text-slate-400 leading-relaxed">
                      This isn't just money out the door—it's <span className="text-white font-bold">pure bottom-line profit</span> that ZeraSpend helps you recover instantly.
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -inset-6 bg-error/5 rounded-[3.5rem] blur-2xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>


      {/* How ZeraSpend Works (3 Simple Steps) */}
      <section id="how-it-works" className="py-24 md:py-40 px-6 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeIn} className="text-center mb-20 md:mb-32">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6">3 Steps to Catch Overcharges.</h2>
            <p className="text-on-surface-variant text-lg md:text-xl font-medium max-w-2xl mx-auto">Connect your data once, and let ZeraSpend handle the rest.</p>
          </motion.div>

          <div className="relative max-w-5xl mx-auto">
            {/* Connection Lines (Desktop) */}
            <div className="hidden md:block absolute top-[44px] left-[10%] right-[10%] h-1 bg-slate-100 -z-0">
              <motion.div 
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 3, ease: "linear", delay: 1 }}
                className="h-full bg-primary relative"
              >
                <div className="absolute top-0 right-0 w-4 h-4 rounded-full bg-primary -translate-y-[6px] shadow-[0_0_15px_rgba(106,55,212,0.5)]" />
              </motion.div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-16 md:gap-24 relative z-10">
              {[
                { 
                  title: "Connect", 
                  desc: "Connect your AP email or forward invoices to your secure ZeraSpend address.",
                  icon: <MailPlus className="w-7 h-7" />
                },
                { 
                  title: "Detect", 
                  desc: "We check every invoice line against your contract terms automatically.",
                  icon: <BrainCircuit className="w-7 h-7" />
                },
                { 
                  title: "Take Action", 
                  desc: "Review flagged overcharges and send auto-generated dispute emails.",
                  icon: <Receipt className="w-7 h-7" />
                }
              ].map((item, i) => (
                <div key={i} className="text-center group relative">
                  <div className="relative inline-block mb-10">
                    {/* Icon Container with Vibration and Color Change */}
                    <motion.div 
                      initial={{ backgroundColor: "#f1f5f9", color: "#94a3b8", scale: 1 }}
                      whileInView={{ 
                        backgroundColor: ["#f1f5f9", "#f1f5f9", "#6a37d4"],
                        color: ["#94a3b8", "#94a3b8", "#ffffff"],
                        x: [0, -5, 5, -5, 5, 0, 0], // Vibration sequence
                      }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ 
                        duration: 1.5,
                        delay: i * 1.5,
                        times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 1], // Vibration happens early
                        ease: "easeInOut"
                      }}
                      className="w-20 md:w-24 h-20 md:h-24 rounded-3xl flex items-center justify-center shadow-sm relative z-10"
                    >
                      {item.icon}
                    </motion.div>

                    {/* Number Badge (Appears after color change) */}
                    <motion.div 
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 1.5 + 1.2, type: "spring", stiffness: 300 }}
                      className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-emerald-500 text-white text-xs font-black flex items-center justify-center border-4 border-white z-20 shadow-lg"
                    >
                      {i + 1}
                    </motion.div>

                    {/* Decorative ring */}
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1.2 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 1.5 + 1, duration: 0.5 }}
                      className="absolute inset-0 rounded-3xl border-2 border-primary/20 -z-0"
                    />
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 1.5 + 0.5 }}
                  >
                    <div className="text-primary font-black text-xs tracking-widest uppercase mb-3">Step 0{i+1}</div>
                    <h3 className="text-2xl font-extrabold mb-4 text-slate-900">{item.title}</h3>
                    <p className="text-slate-500 font-medium leading-relaxed px-4">{item.desc}</p>
                  </motion.div>

                  {/* Vertical Connection Line (Mobile) */}
                  {i < 2 && (
                    <div className="md:hidden absolute left-1/2 bottom-[-80px] w-1 h-16 bg-slate-100 -translate-x-1/2">
                      <motion.div 
                        initial={{ height: "0%" }}
                        whileInView={{ height: "100%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 1.5 + 1 }}
                        className="w-full bg-primary"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Live Audit Simulation Section */}
      <section className="py-24 md:py-32 px-6 bg-[#0f172a] relative overflow-hidden text-white">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/2 translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div {...fadeIn} className="text-center mb-16 md:mb-20 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 text-primary-container rounded-full mb-6 font-bold text-sm ring-1 ring-white/10 backdrop-blur-sm">
              <Sparkles className="w-4 h-4" /> Live Invoice Audit
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter mb-6 text-white leading-tight">
              Line-by-line <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-container to-white">contract validation.</span>
            </h2>
            <p className="text-slate-400 text-lg md:text-xl font-medium leading-relaxed max-w-2xl mx-auto">
              We don't just extract text. Our AI understands your historical pricing, MSA terms, and enterprise agreements, auditing every invoice in real-time.
            </p>
          </motion.div>

          <LiveAuditSimulation />
        </div>
      </section>



      {/* Everything We Check (What We Detect) */}
      <section id="product" className="py-24 md:py-32 px-6 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <motion.div {...fadeIn}>
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-8 leading-tight">Everything <br className="hidden md:block" /> <span className="text-primary">We Check.</span></h2>
              <p className="text-on-surface-variant text-xl font-medium leading-relaxed max-w-xl">
                ZeraSpend audits 25+ common overcharge points across every vendor category, from SaaS to Logistics.
              </p>
            </motion.div>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { title: "Price Creep", icon: <TrendingUp className="w-5 h-5 text-primary" /> },
                { title: "Duplicate Billing", icon: <RefreshCw className="w-5 h-5 text-primary" /> },
                { title: "Rate Mismatch", icon: <Target className="w-5 h-5 text-primary" /> },
                { title: "SLA Violations", icon: <ShieldCheck className="w-5 h-5 text-primary" /> },
                { title: "Contract Drift", icon: <BarChart3 className="w-5 h-5 text-primary" /> },
                { title: "Hidden Fees", icon: <Tag className="w-5 h-5 text-primary" /> }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100 font-bold text-slate-700">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">{item.icon}</div>
                  {item.title}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* Sector-Agnostic Grid */}
      <section className="py-24 md:py-32 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div {...fadeIn} className="mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary rounded-full mb-8 font-black text-[10px] uppercase tracking-widest border border-primary/10">
              Universal Coverage
            </div>
            <div className="grid lg:grid-cols-2 gap-10 items-end">
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter leading-[0.95] text-slate-900">
                Any Sector.<br /><span className="text-primary">Any Vendor.</span>
              </h2>
              <p className="text-on-surface-variant text-lg md:text-xl font-medium leading-relaxed max-w-xl lg:ml-auto">
                ZeraSpend works across all purchased services, regardless of your industry or vendor mix.
              </p>
            </div>
          </motion.div>

          {/* Category Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-100 rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm">
            {[
              {
                num: "01",
                category: "IT & Software",
                vendors: ["AWS", "Azure", "SaaS", "Support Contracts"],
                color: "from-violet-50 to-white",
                accent: "text-violet-600",
                bar: "bg-violet-500",
              },
              {
                num: "02",
                category: "Facilities",
                vendors: ["Cleaning", "Security", "HVAC", "Maintenance"],
                color: "from-sky-50 to-white",
                accent: "text-sky-600",
                bar: "bg-sky-500",
              },
              {
                num: "03",
                category: "Professional",
                vendors: ["Legal", "HR", "Marketing", "Consulting"],
                color: "from-amber-50 to-white",
                accent: "text-amber-600",
                bar: "bg-amber-500",
              },
              {
                num: "04",
                category: "Logistics",
                vendors: ["Shipping", "Freight", "Storage", "Fulfillment"],
                color: "from-emerald-50 to-white",
                accent: "text-emerald-600",
                bar: "bg-emerald-500",
              },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`group relative bg-gradient-to-b ${s.color} p-8 md:p-10 flex flex-col gap-6 hover:z-10 hover:shadow-[0_20px_60px_-10px_rgba(0,0,0,0.1)] transition-all duration-500`}
              >
                {/* Number */}
                <div className={`text-[72px] md:text-[96px] font-black leading-none tracking-tighter ${s.accent} opacity-10 select-none absolute top-6 right-6 transition-opacity duration-300 group-hover:opacity-20`}>
                  {s.num}
                </div>

                {/* Top bar accent */}
                <div className={`w-8 h-1 rounded-full ${s.bar}`} />

                {/* Category Name */}
                <div>
                  <div className={`text-[10px] font-black tracking-[0.3em] uppercase ${s.accent} mb-2`}>{s.num}</div>
                  <h4 className="text-2xl md:text-3xl font-extrabold tracking-tighter text-slate-900 leading-tight">{s.category}</h4>
                </div>

                {/* Vendor pills */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {s.vendors.map((v) => (
                    <span
                      key={v}
                      className="text-[11px] font-bold text-slate-600 bg-white border border-slate-200 px-3 py-1 rounded-full shadow-sm"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom footnote */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-8 text-center text-sm text-slate-400 font-medium"
          >
            Every vendor. Every invoice. Every line item — automatically audited.
          </motion.p>
        </div>
      </section>

      {/* Example Scenario (Case Study) */}
      <section className="py-24 md:py-32 px-6 bg-white scroll-mt-24">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeIn} className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary rounded-full mb-6 font-bold text-sm">
              <TrendingUp className="w-4 h-4" /> Example Scenario
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-4 text-slate-900">The Cost of Blind Spots.</h2>
            <p className="text-on-surface-variant text-lg md:text-xl font-medium max-w-2xl mx-auto">
              SaaS startup with 50 employees • Monthly vendor spend: $250,000
            </p>
          </motion.div>

          <div className="bg-surface-container-low p-2 md:p-4 rounded-[2rem] md:rounded-[2.5rem] tinted-shadow max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 bg-white rounded-[1.5rem] md:rounded-[2rem] overflow-hidden">
              <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-slate-100 bg-red-50/30">
                <div className="text-error font-extrabold tracking-[0.2em] uppercase text-[10px] mb-8">Before ZeraSpend</div>
                <ul className="space-y-6">
                  <li className="flex items-start gap-4 text-slate-600">
                    <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-3.5 h-3.5 text-error" />
                    </div>
                    <span>Manual Invoice: <span className="font-bold text-slate-900">$12,500</span></span>
                  </li>
                  <li className="flex items-start gap-4 text-slate-600">
                    <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-3.5 h-3.5 text-error" />
                    </div>
                    <span>AWS overcharged <span className="font-bold text-slate-900">15%</span></span>
                  </li>
                  <li className="flex items-start gap-4 text-slate-600">
                    <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-3.5 h-3.5 text-error" />
                    </div>
                    <span>Duplicate invoice slipped through</span>
                  </li>
                </ul>
                <div className="mt-12 pt-6 border-t border-slate-100 relative">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total lost monthly</div>
                  <div className="text-3xl font-black text-slate-900 mb-8">$4,200</div>
                  
                  {/* Red Sparkline (Declining Wave) */}
                  <div className="h-24 w-full relative">
                    <svg viewBox="0 0 400 100" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="red-grad-new" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.2" />
                          <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
                        </linearGradient>
                        <filter id="red-glow" x="-20%" y="-20%" width="140%" height="140%">
                          <feGaussianBlur stdDeviation="3" result="blur" />
                          <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                      </defs>
                      <path 
                        d="M 0,20 C 50,20 80,40 150,40 C 220,40 280,20 350,60 C 380,80 400,90 400,90 L 400,100 L 0,100 Z" 
                        fill="url(#red-grad-new)" 
                      />
                      <motion.path
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        d="M 0,20 C 50,20 80,40 150,40 C 220,40 280,20 350,60 C 380,80 400,90 400,90"
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth="4"
                        strokeLinecap="round"
                        filter="url(#red-glow)"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="p-8 md:p-12 bg-primary/5 relative overflow-hidden">
                <div className="text-primary font-extrabold tracking-[0.2em] uppercase text-[10px] mb-8 relative z-10">After ZeraSpend</div>
                <ul className="space-y-6 relative z-10">
                  <li className="flex items-start gap-4 text-slate-600">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <span>Corrected to: <span className="font-bold text-slate-900">$10,000</span></span>
                  </li>
                  <li className="flex items-start gap-4 text-slate-600">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <span>Refund received: <span className="font-bold text-slate-900">$2,500</span></span>
                  </li>
                  <li className="flex items-start gap-4 text-slate-600">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <span>Flagged & stopped instantly</span>
                  </li>
                </ul>
                <div className="mt-12 pt-6 border-t border-primary/20 relative z-10">
                  <div className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Total saved monthly</div>
                  <div className="text-3xl font-black text-primary mb-8">$4,200</div>

                  {/* Green Sparkline (Ascending Wave) */}
                  <div className="h-24 w-full relative">
                    <svg viewBox="0 0 400 100" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="green-grad-new" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                        </linearGradient>
                        <filter id="green-glow" x="-20%" y="-20%" width="140%" height="140%">
                          <feGaussianBlur stdDeviation="3" result="blur" />
                          <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                      </defs>
                      <path 
                        d="M 0,80 C 50,80 80,60 150,60 C 220,60 280,80 350,40 C 380,20 400,10 400,10 L 400,100 L 0,100 Z" 
                        fill="url(#green-grad-new)" 
                      />
                      <motion.path
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        d="M 0,80 C 50,80 80,60 150,60 C 220,60 280,80 350,40 C 380,20 400,10 400,10"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="4"
                        strokeLinecap="round"
                        filter="url(#green-glow)"
                      />
                      <motion.circle
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 1.2, duration: 0.5 }}
                        cx="400" cy="10" r="5" fill="#10b981"
                        style={{ filter: 'drop-shadow(0 0 8px #10b981)' }}
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="py-24 md:py-32 px-6 bg-[#06060f] relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-15%] left-[-10%] w-[700px] h-[700px] bg-primary/10 rounded-full blur-[160px]" />
          <div className="absolute bottom-[-15%] right-[-10%] w-[700px] h-[700px] bg-sky-500/8 rounded-full blur-[160px]" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 md:mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary-container rounded-full mb-6 font-black text-[10px] uppercase tracking-widest border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Built For You
            </div>
            <div className="grid lg:grid-cols-2 gap-8 items-end">
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white leading-[0.95]">
                Who Uses<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-container to-violet-300">ZeraSpend?</span>
              </h2>
              <p className="text-slate-400 text-base md:text-lg font-medium leading-relaxed lg:ml-auto max-w-md">
                Built for finance teams that process vendor invoices and want to <span className="text-white font-semibold">stop overpayments before payment.</span>
              </p>
            </div>
          </motion.div>

          {/* Three Cards */}
          <div className="grid lg:grid-cols-3 gap-5 mb-8">

            {/* Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0 }}
              className="group relative rounded-[2rem] bg-white/[0.03] border border-white/8 p-7 overflow-hidden hover:border-primary/40 hover:bg-white/[0.06] hover:shadow-[0_24px_80px_-16px_rgba(106,55,212,0.3)] transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              {/* Ghost number */}
              <div className="absolute top-4 right-5 text-[100px] font-black text-white/[0.03] leading-none select-none">01</div>

              <div className="relative z-10">
                {/* Top accent */}
                <div className="w-8 h-1 bg-primary rounded-full mb-6" />

                <div className="text-[10px] font-black text-primary/70 uppercase tracking-[0.3em] mb-2">01</div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-3 tracking-tight leading-tight">
                  High Invoice<br />Volume
                </h3>
                <p className="text-slate-400 text-sm font-medium leading-relaxed mb-6">
                  For companies processing <span className="text-white font-bold">100+ invoices</span> monthly where manual review becomes a liability.
                </p>

                {/* Stat */}
                <div className="flex items-end gap-1 mt-auto">
                  <div className="text-3xl font-black text-white tracking-tighter">100+</div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pb-1 ml-1">invoices/mo</div>
                </div>

                {/* Mini bar chart */}
                <div className="mt-5 flex items-end gap-1.5 h-12">
                  {[40, 60, 45, 80, 65, 90, 75, 100, 85, 95].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.05, duration: 0.5 }}
                      className="flex-1 rounded-sm bg-primary/30 group-hover:bg-primary/50 transition-colors duration-300"
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group relative rounded-[2rem] bg-white/[0.03] border border-white/8 p-7 overflow-hidden hover:border-emerald-500/40 hover:bg-white/[0.06] hover:shadow-[0_24px_80px_-16px_rgba(16,185,129,0.3)] transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/8 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute top-4 right-5 text-[100px] font-black text-white/[0.03] leading-none select-none">02</div>

              <div className="relative z-10">
                <div className="w-8 h-1 bg-emerald-500 rounded-full mb-6" />
                <div className="text-[10px] font-black text-emerald-500/70 uppercase tracking-[0.3em] mb-2">02</div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-3 tracking-tight leading-tight">
                  Growing<br />Startups
                </h3>
                <p className="text-slate-400 text-sm font-medium leading-relaxed mb-6">
                  Catch hidden vendor spend before it <span className="text-white font-bold">hurts your runway</span> and derails growth.
                </p>

                <div className="flex items-end gap-1 mt-auto">
                  <div className="text-3xl font-black text-emerald-400 tracking-tighter">2–5%</div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pb-1 ml-1">avg. leakage</div>
                </div>

                {/* Sparkline */}
                <div className="mt-5 h-12 w-full">
                  <svg viewBox="0 0 200 48" className="w-full h-full overflow-visible">
                    <defs>
                      <linearGradient id="card2-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M 0,38 C 40,38 60,10 100,20 C 140,30 160,2 200,5"
                      fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round"
                      initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }} transition={{ duration: 2, ease: "easeOut", delay: 0.4 }}
                    />
                    <motion.path
                      d="M 0,38 C 40,38 60,10 100,20 C 140,30 160,2 200,5 L 200,48 L 0,48 Z"
                      fill="url(#card2-grad)"
                      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                      viewport={{ once: true }} transition={{ duration: 1, delay: 1.5 }}
                    />
                  </svg>
                </div>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group relative rounded-[2rem] bg-white/[0.03] border border-white/8 p-7 overflow-hidden hover:border-sky-400/40 hover:bg-white/[0.06] hover:shadow-[0_24px_80px_-16px_rgba(56,189,248,0.25)] transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500/8 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute top-4 right-5 text-[100px] font-black text-white/[0.03] leading-none select-none">03</div>

              <div className="relative z-10">
                <div className="w-8 h-1 bg-sky-400 rounded-full mb-6" />
                <div className="text-[10px] font-black text-sky-400/70 uppercase tracking-[0.3em] mb-2">03</div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-3 tracking-tight leading-tight">
                  Finance &<br />AP Teams
                </h3>
                <p className="text-slate-400 text-sm font-medium leading-relaxed mb-6">
                  Automate invoice checks, <span className="text-white font-bold">reduce manual reviews</span> and reclaim time.
                </p>

                <div className="flex items-end gap-1 mt-auto">
                  <div className="text-3xl font-black text-sky-400 tracking-tighter">~80%</div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pb-1 ml-1">time saved</div>
                </div>

                {/* Floating doc widget */}
                <div className="mt-5 space-y-2">
                  {[100, 75, 88].map((w, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="flex items-center gap-2"
                    >
                      <div className={`h-2 rounded-full bg-sky-400/25 group-hover:bg-sky-400/40 transition-colors duration-300`} style={{ width: `${w}%` }} />
                      {i === 1 && <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Works Across Strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="border border-white/5 rounded-2xl bg-white/[0.02] px-6 py-4 flex flex-wrap items-center justify-between gap-4"
          >
            <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]">Works across</span>
            <div className="flex flex-wrap gap-2">
              {['SaaS', 'Logistics', 'Manufacturing', 'Facilities', 'Professional Services'].map((item, i) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35 + i * 0.06 }}
                  className="text-[11px] font-bold text-slate-400 bg-white/5 border border-white/8 px-4 py-1.5 rounded-full hover:text-white hover:border-primary/30 hover:bg-primary/5 transition-all duration-200 cursor-default"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>

        </div>
      </section>

      {/* Prevention vs. Recovery Section */}
      <section className="py-24 md:py-32 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-4">Prevention vs. Recovery</h2>
            <p className="text-on-surface-variant text-lg md:text-xl font-medium max-w-2xl mx-auto">
              Why waiting for a recovery audit is costing you thousands.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 md:p-12 bg-white rounded-[2rem] border border-slate-100 shadow-sm">
              <div className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-6">Traditional Recovery Audits</div>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-slate-500"><X className="w-5 h-5 text-error" /> Happens months or years later</li>
                <li className="flex items-center gap-3 text-slate-500"><X className="w-5 h-5 text-error" /> 25-50% contingency fees</li>
                <li className="flex items-center gap-3 text-slate-500"><X className="w-5 h-5 text-error" /> Strains vendor relationships</li>
                <li className="flex items-center gap-3 text-slate-500"><X className="w-5 h-5 text-error" /> Backward-looking only</li>
              </ul>
            </div>
            
            <div className="p-8 md:p-12 bg-primary/5 rounded-[2rem] border border-primary/10 shadow-sm relative overflow-hidden">
              <div className="text-primary font-bold uppercase tracking-widest text-xs mb-6">Real-time invoice checks before payment</div>
              <ul className="space-y-4 relative z-10">
                <li className="flex items-center gap-3 text-slate-900 font-bold"><Check className="w-5 h-5 text-emerald-500" /> Catches errors before you pay</li>
                <li className="flex items-center gap-3 text-slate-900 font-bold"><Check className="w-5 h-5 text-emerald-500" /> Fixed monthly pricing</li>
                <li className="flex items-center gap-3 text-slate-900 font-bold"><Check className="w-5 h-5 text-emerald-500" /> Professional, data-backed disputes</li>
                <li className="flex items-center gap-3 text-slate-900 font-bold"><Check className="w-5 h-5 text-emerald-500" /> Prevents 2-5% leakage monthly</li>
              </ul>
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -mr-16 -mt-16" />
            </div>
          </div>
        </div>
      </section>



      {/* Comparison Section */}
      <section className="py-24 md:py-32 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-8 leading-tight">The Modern way <br className="hidden md:block" /> to manage spend.</h2>
              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 relative group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">1</div>
                    <h4 className="font-bold text-lg">Autonomous Auditing</h4>
                  </div>
                  <p className="text-slate-500 text-sm">No more manual spot checks. ZeraSpend audits 100% of your invoices, 100% of the time.</p>
                </div>
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 relative group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">2</div>
                    <h4 className="font-bold text-lg">Evidence-Based Disputes</h4>
                  </div>
                  <p className="text-slate-500 text-sm">Vendors don't argue with data. We provide the exact contract clause being violated.</p>
                </div>
              </div>
            </motion.div>
            <div className="relative">
              <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-12 text-white">
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
                  <ShieldCheck className="text-primary" /> ZeraSpend vs Manual
                </h3>
                <div className="space-y-6">
                  {[
                    { label: "Audit Coverage", manual: "5-10%", zera: "100%" },
                    { label: "Detection Speed", manual: "Weeks", zera: "Seconds" },
                    { label: "Recovery Rate", manual: "Low", zera: "High" },
                    { label: "Admin Effort", manual: "High", zera: "Near Zero" }
                  ].map((row, i) => (
                    <div key={i} className="flex justify-between items-center py-4 border-b border-white/10 last:border-0">
                      <span className="text-slate-400 font-medium">{row.label}</span>
                      <div className="flex gap-8 text-right">
                        <span className="text-slate-600 line-through text-sm">{row.manual}</span>
                        <span className="text-primary font-black">{row.zera}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>





      {/* Pricing Section */}
      <section id="pricing" className="py-24 md:py-40 bg-slate-50/50 relative scroll-mt-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div {...fadeIn} className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6">Choose Your Audit Plan</h2>
            <p className="text-xl text-on-surface-variant font-medium max-w-2xl mx-auto">
              Transparent pricing for every stage of your company's growth.
            </p>
          </motion.div>
          
          <p className="text-slate-400 font-bold mb-8">
            Works alongside your existing AP system — no replacement required.
          </p>
          <div className="grid md:grid-cols-3 gap-8 items-stretch mb-16 text-left">
            {/* Beta Plan */}
            <motion.div 
              {...fadeIn} transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-[1.5rem] border border-slate-200 flex flex-col relative hover:shadow-lg transition-all group"
            >
              <div className="text-[10px] font-black text-primary bg-primary/10 px-3 py-1 rounded-full absolute top-6 right-6 uppercase tracking-wider">
                100% Off
              </div>
              
              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Beta Access</h3>
                <div className="text-slate-400 line-through text-sm font-bold">$99</div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-slate-900">Free</span>
                  <span className="text-slate-500 font-bold">/ month</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-primary font-bold mb-8">
                <Sparkles className="w-5 h-5" />
                <span>100 AI Audit Credits/mo</span>
              </div>
              
              <button 
                onClick={() => { navigate('/demo'); window.scrollTo(0,0); }}
                className="w-full py-3.5 bg-white border-2 border-primary text-primary rounded-xl font-black text-sm hover:bg-primary hover:text-white transition-all mb-4 active:scale-95"
              >
                Apply for Beta
              </button>
              <p className="text-[11px] text-slate-400 text-center font-bold mb-8">Limited to first 10 companies</p>

              <div className="bg-slate-50 p-5 rounded-xl space-y-3 mb-8">
                <div className="flex items-center gap-3 text-xs font-bold text-slate-500">
                  <CheckCircle2 className="w-4 h-4 text-primary/50" />
                  <span>30 Days Free Trial</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-slate-500">
                  <CheckCircle2 className="w-4 h-4 text-primary/50" />
                  <span>Basic Overcharge Detection</span>
                </div>
              </div>

              <div className="space-y-4 flex-1">
                <p className="text-xs font-black text-slate-900 uppercase tracking-widest">Beta benefits:</p>
                {[
                  "Up to 100 invoices",
                  "Contract & vendor storage",
                  "Detailed audit reports",
                  "Draft dispute emails",
                  "Priority Beta support"
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-[13px] text-slate-600 font-medium list-none">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </div>
            </motion.div>

            {/* Founding Plan - Most Popular */}
            <motion.div 
              {...fadeIn} transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-[1.5rem] border-2 border-primary flex flex-col relative shadow-2xl scale-105 z-10"
            >
              <div className="bg-primary text-white text-center py-2.5 text-[10px] font-black uppercase tracking-[0.2em] rounded-t-[1.3rem] -mt-8 -mx-8 mb-6">
                Most Popular
              </div>
              
              <div className="text-[10px] font-black text-primary bg-primary/10 px-3 py-1 rounded-full absolute top-10 right-6 uppercase tracking-wider">
                50% Off
              </div>
              
              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Founding Plan</h3>
                <div className="text-slate-400 line-through text-sm font-bold">$199</div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-slate-900">$99</span>
                  <span className="text-slate-500 font-bold">/ month</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-primary font-bold mb-8">
                <Sparkles className="w-5 h-5" />
                <span>250 AI Audit Credits/mo</span>
              </div>
              
              <button 
                onClick={() => { navigate('/demo'); window.scrollTo(0,0); }}
                className="w-full py-4 bg-primary text-white rounded-xl font-black text-sm hover:scale-[1.02] transition-all mb-4 shadow-lg shadow-primary/20 active:scale-95"
              >
                Continue After Beta
              </button>
              <p className="text-[11px] text-slate-400 text-center font-bold mb-8">Early Adopter Pricing (Limited)</p>

              <div className="bg-slate-50 p-5 rounded-xl space-y-3 mb-8">
                <div className="flex items-center gap-3 text-xs font-bold text-slate-500">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>1 inbox connection</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-slate-500">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>Detailed reports + drafts</span>
                </div>
              </div>

              <div className="space-y-4 flex-1">
                <p className="text-xs font-black text-slate-900 uppercase tracking-widest">Everything in Beta, plus:</p>
                {[
                  "Up to 100 invoices / month",
                  "Contract + vendor database",
                  "Priority overcharge detection",
                  "Advanced audit analytics",
                  "Locked-in pricing for 2 years"
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-[13px] text-slate-600 font-medium list-none">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </div>
            </motion.div>

            {/* Future Plans */}
            <motion.div 
              {...fadeIn} transition={{ delay: 0.3 }}
              className="bg-white p-8 rounded-[1.5rem] border border-slate-200 flex flex-col relative hover:shadow-lg transition-all group"
            >
              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Scaling Plans</h3>
                <div className="text-slate-400 opacity-0 text-sm font-bold">-</div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black text-slate-900">Custom</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-primary font-bold mb-8">
                <Sparkles className="w-5 h-5" />
                <span>Unlimited AI Audit Credits</span>
              </div>
              
              <button 
                onClick={() => { navigate('/demo'); window.scrollTo(0,0); }}
                className="w-full py-3.5 bg-white border-2 border-slate-900 text-slate-900 rounded-xl font-black text-sm hover:bg-slate-900 hover:text-white transition-all mb-4 active:scale-95"
              >
                Book Demo for Early Access
              </button>
              <p className="text-[11px] text-slate-400 text-center font-bold mb-8">Coming Soon</p>

              <div className="bg-slate-50 p-5 rounded-xl space-y-3 mb-8">
                <div className="flex items-center gap-3 text-xs font-bold text-slate-500">
                  <CheckCircle2 className="w-4 h-4 text-slate-300" />
                  <span>ERP Integrations</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-slate-500">
                  <CheckCircle2 className="w-4 h-4 text-slate-300" />
                  <span>Multi-entity support</span>
                </div>
              </div>

              <div className="space-y-4 flex-1">
                <p className="text-xs font-black text-slate-900 uppercase tracking-widest">Future capabilities:</p>
                {[
                  "Higher invoice volume",
                  "Multi-inbox support",
                  "Advanced workflows",
                  "Custom security protocols",
                  "Dedicated success manager"
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-[13px] text-slate-600 font-medium list-none">
                    <Check className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </div>
            </motion.div>


          </div>

          <div className="space-y-8 text-center mb-24">
             <p className="text-slate-900 font-black text-xl md:text-2xl flex items-center justify-center gap-2 italic">
               "Companies typically recover <span className="text-primary">2–5% of vendor spend</span> using ZeraSpend."
             </p>
             <p className="text-slate-500 font-bold flex items-center justify-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary" />
                Works alongside your existing AP system — no replacement required.
              </p>
           </div>
        </div>
      </section>

      {/* Fresh Savings Section */}
      <section className="py-10 md:py-14 px-6 bg-[#030014] relative overflow-hidden w-full">
        {/* Background glows */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-[-20%] left-[-5%] w-[700px] h-[700px] bg-emerald-500/8 rounded-full blur-[150px]" />
          <div className="absolute bottom-[-20%] right-[-5%] w-[700px] h-[700px] bg-primary/10 rounded-full blur-[150px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-5xl mx-auto relative z-10">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full mb-4 font-black text-[10px] uppercase tracking-widest border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              ROI Estimator
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white mb-2 leading-[0.95]">
              How much can{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">you save?</span>
            </h2>
            <p className="text-slate-400 font-medium max-w-lg mx-auto text-sm leading-relaxed">
              Estimate your potential recovery by dragging the slider below.
            </p>
          </motion.div>

          {/* Calculator Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="relative"
          >
            {/* Card glow */}
            <div className="absolute -inset-px bg-gradient-to-br from-emerald-500/20 via-transparent to-primary/20 rounded-[2.5rem] blur-sm" />

            <div className="relative bg-white/[0.03] border border-white/10 rounded-[2rem] p-5 md:p-8 backdrop-blur-xl shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)] overflow-hidden">

              {/* Inner grid */}
              <div className="grid md:grid-cols-2 gap-6 md:gap-10 items-center">

                {/* Left: Slider */}
                <div>
                  {/* Spend label */}
                  <div className="mb-2 text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Monthly Vendor Spend</div>

                  {/* Big number */}
                  <div className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4 leading-none">
                    ${vendorSpend >= 1 ? vendorSpend.toFixed(1) + 'M' : (vendorSpend * 1000).toFixed(0) + 'k'}
                  </div>

                  {/* Custom Slider */}
                  <div className="relative mb-4">
                    <style>{`
                      .savings-slider {
                        -webkit-appearance: none;
                        appearance: none;
                        width: 100%;
                        height: 6px;
                        border-radius: 9999px;
                        background: linear-gradient(to right,
                          #10b981 0%,
                          #10b981 ${((vendorSpend - 0.1) / (50 - 0.1)) * 100}%,
                          rgba(255,255,255,0.08) ${((vendorSpend - 0.1) / (50 - 0.1)) * 100}%,
                          rgba(255,255,255,0.08) 100%
                        );
                        outline: none;
                        cursor: pointer;
                      }
                      .savings-slider::-webkit-slider-thumb {
                        -webkit-appearance: none;
                        width: 22px;
                        height: 22px;
                        border-radius: 50%;
                        background: white;
                        box-shadow: 0 0 0 4px rgba(16,185,129,0.3), 0 4px 16px rgba(0,0,0,0.4);
                        cursor: pointer;
                        transition: box-shadow 0.2s;
                      }
                      .savings-slider::-webkit-slider-thumb:hover {
                        box-shadow: 0 0 0 6px rgba(16,185,129,0.4), 0 4px 20px rgba(0,0,0,0.5);
                      }
                      .savings-slider::-moz-range-thumb {
                        width: 22px;
                        height: 22px;
                        border-radius: 50%;
                        background: white;
                        border: none;
                        box-shadow: 0 0 0 4px rgba(16,185,129,0.3), 0 4px 16px rgba(0,0,0,0.4);
                        cursor: pointer;
                      }
                    `}</style>
                    <input
                      type="range"
                      min="0.1"
                      max="50"
                      step="0.1"
                      value={vendorSpend}
                      onChange={(e) => setVendorSpend(Number(e.target.value))}
                      className="savings-slider"
                    />
                  </div>

                  {/* Range labels */}
                  <div className="flex justify-between text-[10px] font-black text-slate-600 uppercase tracking-widest mb-4">
                    <span>$100k</span>
                    <span>$50M</span>
                  </div>

                  {/* Calculation breakdown */}
                  <div className="space-y-3 border border-white/5 rounded-2xl overflow-hidden divide-y divide-white/5">
                    {[
                      { label: "Annual Spend", value: `$${(vendorSpend * 12) >= 1 ? (vendorSpend * 12).toFixed(1) + 'M' : (vendorSpend * 12 * 1000).toFixed(0) + 'k'}` },
                      { label: "Avg. Overcharge Rate", value: "3%" },
                      { label: "Typical Recovery", value: "80–95%" },
                    ].map((row, i) => (
                      <div key={i} className="flex justify-between items-center px-3 py-2 bg-white/[0.02]">
                        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">{row.label}</span>
                        <span className="text-sm font-black text-slate-300">{row.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Output */}
                <div className="relative flex flex-col items-center justify-center text-center">
                  {/* Emerald glow orb */}
                  <div className="absolute inset-0 bg-emerald-500/10 rounded-[2rem] blur-3xl scale-75 pointer-events-none" />

                  <div className="relative z-10 flex flex-col items-center">
                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-2">Estimated Annual Savings</div>

                    {/* Main savings number */}
                    <div className="relative mb-2">
                      <div
                        className="text-5xl md:text-6xl font-black tracking-tighter leading-none"
                        style={{
                          background: 'linear-gradient(135deg, #34d399 0%, #10b981 50%, #059669 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                          filter: 'drop-shadow(0 0 30px rgba(16,185,129,0.5))',
                        }}
                      >
                        ${(vendorSpend * 12 * 0.03) >= 1
                          ? (vendorSpend * 12 * 0.03).toFixed(1) + 'M'
                          : (vendorSpend * 12 * 0.03 * 1000).toFixed(0) + 'k'}+
                      </div>
                      {/* Glow pulse ring */}
                      <div className="absolute inset-0 text-5xl md:text-6xl font-black tracking-tighter leading-none text-emerald-400 blur-2xl opacity-30 select-none" aria-hidden>
                        ${(vendorSpend * 12 * 0.03) >= 1
                          ? (vendorSpend * 12 * 0.03).toFixed(1) + 'M'
                          : (vendorSpend * 12 * 0.03 * 1000).toFixed(0) + 'k'}+
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-xs mb-4">
                      Based on a conservative <span className="text-slate-300 font-bold">3% overcharge rate</span> typically found in manual reviews.
                    </p>

                    {/* Divider */}
                    <div className="w-full border-t border-white/5 mb-4" />

                    {/* Stat pills */}
                    <div className="flex flex-wrap justify-center gap-3">
                      {[
                        { label: "Per Month", value: `$${(vendorSpend * 0.03) >= 1 ? (vendorSpend * 0.03).toFixed(1) + 'M' : (vendorSpend * 0.03 * 1000).toFixed(0) + 'k'}` },
                        { label: "Per Week", value: `$${(vendorSpend * 12 * 0.03 / 52 * 1000).toFixed(0)}k` },
                      ].map((pill, i) => (
                        <div key={i} className="flex flex-col items-center bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2">
                          <div className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-1">{pill.label}</div>
                          <div className="text-base font-black text-white">{pill.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom credibility bar */}
              <div className="mt-5 pt-5 border-t border-white/5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[10px] font-black text-slate-600 uppercase tracking-widest">
                <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Based on real customer data</span>
                <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full" /> Conservative 3% estimate</span>
                <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-sky-400 rounded-full" /> No ERP changes required</span>
              </div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 md:py-32 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl md:text-5xl font-black text-center mb-16 tracking-tighter">🧠 FAQs</h3>
          <div className="space-y-6">
            {[
              {
                q: "Do I need to change my ERP?",
                a: "No. ZeraSpend works before your existing AP system. We audit invoices at the point of ingestion, not post-payment."
              },
              {
                q: "Do you send emails automatically?",
                a: "No. We generate draft dispute emails for your team to review. You maintain 100% control over your vendor relationships."
              },
              {
                q: "How long does setup take?",
                a: "Less than 2 minutes. Simply forward your invoices or connect your inbox, and ZeraSpend starts auditing instantly."
              }
            ].map((faq, i) => (
              <motion.div 
                key={i} {...fadeIn} transition={{ delay: i * 0.1 }}
                className="bg-slate-50 p-8 rounded-[1.5rem] border border-slate-100"
              >
                <h4 className="text-xl font-bold mb-3 text-slate-900">{faq.q}</h4>
                <p className="text-slate-600 font-medium leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

        {/* Video Modal */}
        <AnimatePresence>
          {showVideoModal && (
            <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-black rounded-3xl overflow-hidden w-full max-w-5xl relative shadow-2xl ring-1 ring-white/10"
              >
                <button 
                  onClick={() => setShowVideoModal(false)}
                  className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-black/80 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                <div style={{padding:'56.25% 0 0 0',position:'relative'}}>
                  <iframe 
                    src="https://player.vimeo.com/video/1190916895?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1" 
                    frameBorder="0" 
                    allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" 
                    referrerPolicy="strict-origin-when-cross-origin" 
                    style={{position:'absolute',top:0,left:0,width:'100%',height:'100%'}} 
                    title="ZeraSpend Demo — Stop Vendor Overcharges Before You Pay"
                  ></iframe>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </>
      )} />
      </Routes>


      </main>


      {/* Footer */}
      <footer id="resources" className="bg-[#0B1221] pt-16 md:pt-20 pb-10 md:pb-12 px-8 lg:px-24 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-16 mb-12 md:mb-16">
            <div className="col-span-1 space-y-6">
              <div className="flex items-center gap-3">
                <img src="/ZeraSpend Logo v1.svg" alt="ZeraSpend Logo" className="h-8 md:h-10 w-auto object-contain" />
                <span className="text-xl font-extrabold tracking-tighter text-white">ZeraSpend</span>
              </div>
              <p className="text-slate-400 font-medium text-sm leading-relaxed">
                ZeraSpend helps you detect invoice overcharges before payment—so you only pay what you agreed.
              </p>
            </div>
            
            <div className="col-span-1 space-y-6">
              <h5 className="font-extrabold text-white text-xs tracking-widest uppercase">Product</h5>
              <ul className="space-y-3">
                <li><Link to="/features" onClick={() => window.scrollTo(0,0)} className="text-slate-400 hover:text-primary font-medium text-sm transition-colors text-left">Product</Link></li>
                <li><Link to="/how-it-works" onClick={() => window.scrollTo(0,0)} className="text-slate-400 hover:text-primary font-medium text-sm transition-colors text-left">How It Works</Link></li>
                <li><Link to="/pricing" onClick={() => window.scrollTo(0,0)} className="text-slate-400 hover:text-primary font-medium text-sm transition-colors text-left">Pricing</Link></li>
                <li><Link to="/demo" onClick={() => window.scrollTo(0,0)} className="text-slate-400 hover:text-primary font-medium text-sm transition-colors text-left">Live Demo</Link></li>
              </ul>
            </div>

            <div className="col-span-1 space-y-6">
              <h5 className="font-extrabold text-white text-xs tracking-widest uppercase">Support</h5>
              <ul className="space-y-3">
                <li><Link to="/security" onClick={() => window.scrollTo(0,0)} className="text-slate-400 hover:text-primary font-medium text-sm transition-colors text-left">Security</Link></li>
                <li><Link to="/contact" onClick={() => window.scrollTo(0,0)} className="text-slate-400 hover:text-primary font-medium text-sm transition-colors text-left">Contact</Link></li>
              </ul>
            </div>

            <div className="col-span-1 space-y-6">
              <h5 className="font-extrabold text-white text-xs tracking-widest uppercase">Legal</h5>
              <ul className="space-y-3">
                <li><Link to="/privacy" onClick={() => window.scrollTo(0,0)} className="text-slate-400 hover:text-primary font-medium text-sm transition-colors text-left">Privacy Policy</Link></li>
                <li><Link to="/terms" onClick={() => window.scrollTo(0,0)} className="text-slate-400 hover:text-primary font-medium text-sm transition-colors text-left">Terms of Service</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/in/umesh-solse-/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800/50 flex items-center justify-center hover:bg-primary/20 text-slate-300 hover:text-primary transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <Link to="/contact" onClick={() => window.scrollTo(0,0)} className="w-10 h-10 rounded-full bg-slate-800/50 flex items-center justify-center hover:bg-primary/20 text-slate-300 hover:text-primary transition-all">
                <AtSign className="w-4 h-4" />
              </Link>
            </div>
            <p className="text-slate-500 font-bold text-[10px]">© 2026 ZeraSpend. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
