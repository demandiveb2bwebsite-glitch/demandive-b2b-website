import { FileText, CheckCircle2, ShieldAlert, Scale, Handshake, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import CTA from '../components/sections/CTA.jsx'

export default function TermsConditions() {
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
                Terms & Conditions
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-slate-800 tracking-tight text-balance leading-[1.12]">
                Terms of <span className="brand-text">Service</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-4xl font-normal">
                These Terms of Service govern the use of the Demandive B2B website and our B2B appointment generation, pipeline consulting, and outreach services.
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

            {/* Sidebar highlights */}
            <aside className="hidden lg:block lg:col-span-4">
              <div className="sticky top-24 card p-6 space-y-4 text-sm">
                <h3 className="font-semibold text-slate-800 uppercase text-xs tracking-wider">Service Highlights</h3>
                <ul className="space-y-2.5 text-slate-600">
                  <li className="flex items-center gap-2"><CheckCircle2 size={15} className="brand-text" /> Clear Statement of Work (SOW)</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={15} className="brand-text" /> Mutual Confidentiality</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={15} className="brand-text" /> 100% Client Data Ownership</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={15} className="brand-text" /> Compliance-First Execution</li>
                </ul>
                <div className="pt-4 border-t border-slate-100">
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Looking for custom engagement contracts or enterprise master service agreements (MSAs)?
                  </p>
                  <Link to="/contact" className="mt-3 btn-primary w-full text-xs py-2 text-center block">
                    Talk to our Team
                  </Link>
                </div>
              </div>
            </aside>

            {/* Document body */}
            <div className="lg:col-span-8 space-y-10 text-slate-700 leading-relaxed">

              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <Handshake size={22} className="brand-text" /> 1. Agreement & Services
                </h2>
                <p>
                  By accessing our website or engaging Demandive B2B for appointment generation, lead sourcing, or pipeline development services, you agree to these Terms. Specific service deliverables, volume parameters, targeting criteria (ICP), and pricing are formalized in an applicable Statement of Work (SOW) or Service Agreement signed by both parties.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <Scale size={22} className="brand-text" /> 2. Scope of Appointment Generation Services
                </h2>
                <p className="mb-3">
                  Demandive B2B provides outbound B2B appointment scheduling and sales prospecting services. Our obligations include:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600">
                  <li>Identifying and researching target accounts aligned with the agreed Ideal Customer Profile (ICP).</li>
                  <li>Executing personalized outbound communications across verified channels.</li>
                  <li>Qualifying prospect interest and scheduling introductory sales calls directly onto client calendars.</li>
                  <li>Providing transparent reporting, attendance updates, and briefing notes for scheduled meetings.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <FileText size={22} className="brand-text" /> 3. Client Obligations & Participation
                </h2>
                <p className="mb-3">
                  To ensure successful campaign execution, the client agrees to:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600">
                  <li>Provide accurate information regarding company value propositions, product features, and ICP parameters.</li>
                  <li>Maintain timely availability of Account Executives / sales reps to attend scheduled appointments.</li>
                  <li>Promptly notify Demandive B2B of any rescheduling requests or feedback regarding lead qualification criteria.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <CheckCircle2 size={22} className="brand-text" /> 4. Data Ownership & Intellectual Property
                </h2>
                <p>
                  All prospect contact records, conversation notes, campaign analytics, and customized outreach playbooks developed during the engagement remain the exclusive property of the Client upon settlement of invoices. Demandive B2B retains the rights to its proprietary operational frameworks, internal methodologies, and tools.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <ShieldAlert size={22} className="brand-text" /> 5. Warranties & Disclaimers
                </h2>
                <p>
                  Demandive B2B commits to conducting all outreach professionally, ethically, and in adherence to applicable communication laws (e.g., GDPR, CAN-SPAM). While we guarantee the delivery of qualified meetings matching the agreed criteria, downstream sales conversions, client closing rates, and commercial contract negotiations remain the sole responsibility of the client's sales organization.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <Mail size={22} className="brand-text" /> 6. Inquiries & Legal Notices
                </h2>
                <p className="text-sm text-slate-600">
                  For contractual inquiries or formal notices:
                </p>
                <div className="mt-3 text-sm text-slate-800 space-y-1">
                  <p><strong>Demandive B2B</strong></p>
                  <p>Email: <a href="mailto:info@demandive.com" className="brand-text hover:underline">info@demandive.com</a></p>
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
