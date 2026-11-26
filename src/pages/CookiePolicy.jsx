import { Cookie, Settings, ShieldCheck, CheckCircle2, Info, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import CTA from '../components/sections/CTA.jsx'

export default function CookiePolicy() {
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
                Cookies & Tracking
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-slate-800 tracking-tight text-balance leading-[1.12]">
                Cookie <span className="brand-text">Policy</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-4xl font-normal">
                This Cookie Policy explains how Demandive B2B uses cookies and similar web technologies to provide, customize, and improve your browsing experience.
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

            {/* Sidebar */}
            <aside className="hidden lg:block lg:col-span-4">
              <div className="sticky top-24 card p-6 space-y-4 text-sm">
                <h3 className="font-semibold text-slate-800 uppercase text-xs tracking-wider">Cookie Summary</h3>
                <ul className="space-y-2.5 text-slate-600">
                  <li className="flex items-center gap-2"><CheckCircle2 size={15} className="brand-text" /> Essential site functionality</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={15} className="brand-text" /> Anonymous aggregate analytics</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={15} className="brand-text" /> No invasive consumer profiling</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={15} className="brand-text" /> Full user browser control</li>
                </ul>
                <div className="pt-4 border-t border-slate-100">
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Have questions regarding your preferences or how our website handles sessions?
                  </p>
                  <a href="mailto:privacy@demandive.com" className="mt-3 btn-primary w-full text-xs py-2 text-center block">
                    Contact Us
                  </a>
                </div>
              </div>
            </aside>

            {/* Document body */}
            <div className="lg:col-span-8 space-y-10 text-slate-700 leading-relaxed">

              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <Info size={22} className="brand-text" /> 1. What Are Cookies?
                </h2>
                <p>
                  Cookies are small text files placed on your device (computer, tablet, or mobile) when you visit websites. They help websites remember your preferences, keep your session active, and understand how visitors interact with various pages.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <Cookie size={22} className="brand-text" /> 2. Types of Cookies We Use
                </h2>
                <div className="space-y-4">
                  <div className="card bg-slate-50 border-slate-200">
                    <h3 className="font-semibold text-slate-800">A. Strictly Necessary Cookies</h3>
                    <p className="mt-1 text-sm text-slate-600">
                      These cookies are essential for navigating the website and utilizing core features, such as secure forms and session management. Without these, certain parts of the site cannot function properly.
                    </p>
                  </div>
                  <div className="card bg-slate-50 border-slate-200">
                    <h3 className="font-semibold text-slate-800">B. Performance & Analytics Cookies</h3>
                    <p className="mt-1 text-sm text-slate-600">
                      We use basic analytics tools (such as aggregated website metrics) to understand visitor traffic patterns, popular service pages, and load times. This information is processed in an anonymized, aggregated manner.
                    </p>
                  </div>
                  <div className="card bg-slate-50 border-slate-200">
                    <h3 className="font-semibold text-slate-800">C. Functional Cookies</h3>
                    <p className="mt-1 text-sm text-slate-600">
                      These cookies remember your preferences (such as theme or region choices) to provide an enhanced and personalized user experience.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <Settings size={22} className="brand-text" /> 3. Managing Your Cookie Preferences
                </h2>
                <p className="mb-3">
                  You have full control over cookie settings. Most modern web browsers allow you to manage or block cookies through their settings:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 mb-4">
                  <li><strong>Chrome:</strong> Settings &gt; Privacy and security &gt; Third-party cookies</li>
                  <li><strong>Safari:</strong> Preferences &gt; Privacy &gt; Prevent cross-site tracking</li>
                  <li><strong>Firefox:</strong> Settings &gt; Privacy &amp; Security &gt; Cookies and Site Data</li>
                  <li><strong>Edge:</strong> Settings &gt; Cookies and site permissions &gt; Manage and delete cookies</li>
                </ul>
                <p className="text-sm text-slate-600">
                  Please note that disabling certain essential cookies may impact the formatting or functionality of specific interactive elements on our website.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <Mail size={22} className="brand-text" /> 4. Questions & Contact
                </h2>
                <p className="text-sm text-slate-600">
                  If you have any questions regarding our use of cookies or tracking technologies, please contact us:
                </p>
                <div className="mt-3 text-sm text-slate-800 space-y-1">
                  <p><strong>Demandive B2B</strong></p>
                  <p>Email: <a href="mailto:privacy@demandive.com" className="brand-text hover:underline">privacy@demandive.com</a></p>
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
