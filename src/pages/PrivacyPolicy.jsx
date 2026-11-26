import { ShieldCheck, Lock, Mail, Globe, Eye, FileText, CheckCircle2, UserCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import CTA from '../components/sections/CTA.jsx'

export default function PrivacyPolicy() {
  const lastUpdated = 'August 2026'

  return (
    <>
      {/* Header — Image 2 Card Design */}
      <section className="pt-6 md:pt-10 pb-8 bg-white">
        <div className="container-app max-w-[1400px]">
          <div className="subpage-hero-card">
            <div className="max-w-6xl">
              {/* Pill badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-emerald-950 via-emerald-900/80 to-transparent text-emerald-200 shadow-md mb-6 animate-fade-up pointer-events-auto backdrop-blur-md">
                Legal & Transparency
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-slate-800 tracking-tight text-balance leading-[1.12]">
                Privacy <span className="brand-text">Policy</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-4xl font-normal">
                This Privacy Policy explains how Demandive B2B ("Demandive B2B", "we", "us", or "our") collects, processes, and protects business information across our website and outbound appointment generation services.
              </p>
              <p className="mt-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Last updated: {lastUpdated}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section bg-white">
        <div className="container-app">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">

            {/* Sidebar quick links */}
            <aside className="hidden lg:block lg:col-span-4">
              <div className="sticky top-24 card p-6 space-y-4 text-sm">
                <h3 className="font-semibold text-slate-800 uppercase text-xs tracking-wider">Policy Highlights</h3>
                <ul className="space-y-2.5 text-slate-600">
                  <li className="flex items-center gap-2"><CheckCircle2 size={15} className="brand-text" /> 100% B2B Professional Focus</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={15} className="brand-text" /> GDPR & CAN-SPAM Compliant</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={15} className="brand-text" /> Clear Opt-Out Mechanism</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={15} className="brand-text" /> No Unauthorized Selling of Data</li>
                </ul>
                <div className="pt-4 border-t border-slate-100">
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Have questions regarding your data or wish to be removed from our outreach records?
                  </p>
                  <a href="mailto:privacy@demandive.com" className="mt-3 btn-primary w-full text-xs py-2">
                    Contact Privacy Team
                  </a>
                </div>
              </div>
            </aside>

            {/* Document body */}
            <div className="lg:col-span-8 space-y-10 text-slate-700 leading-relaxed">

              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <Globe size={22} className="brand-text" /> 1. Scope and Business Model
                </h2>
                <p>
                  Demandive B2B is a dedicated business-to-business (B2B) appointment generation partner. We facilitate qualified sales conversations between business solutions providers and corporate decision-makers. We do not engage in consumer (B2C) marketing or collect sensitive personal consumer data.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <Eye size={22} className="brand-text" /> 2. Information We Collect
                </h2>
                <p className="mb-3">
                  We process data across two main categories:
                </p>
                <div className="space-y-4">
                  <div className="card bg-slate-50 border-slate-200">
                    <h3 className="font-semibold text-slate-800">A. Website Visitors & Inquiries</h3>
                    <p className="mt-1 text-sm text-slate-600">
                      When you interact with our website, request a consultation, or submit our contact form, we collect your name, business email address, company name, phone number, and details regarding your inquiry.
                    </p>
                  </div>
                  <div className="card bg-slate-50 border-slate-200">
                    <h3 className="font-semibold text-slate-800">B. Professional B2B Contact Information (Outreach)</h3>
                    <p className="mt-1 text-sm text-slate-600">
                      In providing appointment generation services for our enterprise clients, we collect public professional business records, including business name, job title, company name, corporate email address, LinkedIn profile URL, and office phone numbers from publicly accessible directories and verified business sources.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <FileText size={22} className="brand-text" /> 3. How We Use Information
                </h2>
                <p className="mb-3">We use collected professional information strictly for legitimate commercial business purposes, including:</p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600">
                  <li>Connecting relevant B2B solutions providers with decision-makers who have a demonstrable business need.</li>
                  <li>Facilitating scheduled appointments, discovery calls, and qualified sales meetings.</li>
                  <li>Responding to inbound consultation requests and service inquiries.</li>
                  <li>Ensuring deliverability, compliance, and list hygiene across communication channels.</li>
                  <li>Operating and improving our website performance and user experience.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <ShieldCheck size={22} className="brand-text" /> 4. Compliance with International Data Regulations
                </h2>
                <p className="mb-3">
                  We adhere to global privacy frameworks and outbound communication standards:
                </p>
                <ul className="space-y-3 text-sm">
                  <li className="card bg-slate-50/50">
                    <strong className="text-slate-800">GDPR (EU & UK):</strong> Outreach conducted under the legal basis of Legitimate Interest (Article 6(1)(f)). We perform rigorous balancing assessments to ensure communications are strictly relevant to the recipient's professional function.
                  </li>
                  <li className="card bg-slate-50/50">
                    <strong className="text-slate-800">CAN-SPAM & US Privacy Laws:</strong> Every direct business communication includes accurate sender identification, physical mailing address, and a clear, functional one-click opt-out / unsubscribe mechanism.
                  </li>
                  <li className="card bg-slate-50/50">
                    <strong className="text-slate-800">Digital Personal Data Protection (India):</strong> We handle corporate business contact points responsibly, honoring data correction and deletion requests promptly.
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <UserCheck size={22} className="brand-text" /> 5. Your Rights and Opt-Out Mechanism
                </h2>
                <p className="mb-3">
                  You have the right at any time to:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 mb-4">
                  <li>Request access to the professional details we hold about you.</li>
                  <li>Request immediate correction or deletion of your business profile.</li>
                  <li>Opt-out permanently from receiving future B2B appointment generation communications.</li>
                </ul>
                <div className="p-4 bg-brand-50 border border-brand-200 rounded-lg text-sm">
                  <strong className="text-brand-900 block mb-1">To Exercise Your Opt-Out Right:</strong>
                  <p className="text-brand-800">
                    Reply with "Unsubscribe" to any email received, or email our Data Privacy Officer directly at <a href="mailto:privacy@demandive.com" className="font-semibold underline">privacy@demandive.com</a>. We will process your removal within 48 business hours.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <Lock size={22} className="brand-text" /> 6. Data Security & Retention
                </h2>
                <p>
                  We implement administrative, technical, and physical security measures to safeguard information against unauthorized access, alteration, or disclosure. We retain professional business data only for as long as necessary to fulfill the purposes outlined in this policy or to comply with legal recordkeeping requirements.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <Mail size={22} className="brand-text" /> 7. Contact Us
                </h2>
                <p className="text-sm text-slate-600">
                  For privacy inquiries, opt-out requests, or questions regarding our data practices:
                </p>
                <div className="mt-3 text-sm text-slate-800 space-y-1">
                  <p><strong>Demandive B2B</strong></p>
                  <p>Email: <a href="mailto:privacy@demandive.com" className="brand-text hover:underline">privacy@demandive.com</a> / <a href="mailto:info@demandive.com" className="brand-text hover:underline">info@demandive.com</a></p>
                  <p>Address: Office No 15A, 4th Floor, City Vista, Tower A, Suite # 1411, Fountain Road, Kharadi, Vadgaon Sheri, Pune 411014, Maharashtra, India</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
