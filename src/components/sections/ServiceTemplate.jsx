import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Plus, Zap, ShieldCheck, Target, TrendingUp, Calendar } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import CTA from './CTA.jsx'
import subpage_hero_image from '../../assets/subpage-card-bg.png'

export default function ServiceTemplate({
  name, tagline, intro = [], whatYouGet = [], process = [], faqs = [],
  metrics = [], relatedSlug, relatedName,
}) {
  const defaultHighlights = [
    {
      Icon: Target,
      title: 'Targeted ICP Account Mapping',
      desc: 'Precision list-building focused strictly on qualified decision-makers within your high-value accounts.',
    },
    {
      Icon: ShieldCheck,
      title: 'Vetted Sales-Ready Meetings',
      desc: 'Rigorous pre-qualification criteria verified before any conversation is scheduled on your calendar.',
    },
    {
      Icon: Zap,
      title: 'Full CRM Data Ownership',
      desc: 'All contacts, verified notes, and campaign intelligence live natively in your CRM with zero vendor lock-in.',
    },
  ]

  return (
    <article className="bg-white">
      {/* HEADER — Image 2 Card Design */}
      <section className="pt-0 pb-8 bg-white">
        <div className="container-app max-w-[1500px]">
          {/* Main Hero Card */}
          <div className="subpage-hero-card relative overflow-hidden rounded-[24px] sm:rounded-[32px] bg-emerald-950/80 text-white p-6 sm:p-10 md:p-14 shadow-nebius-hover">
            {/* 1. Background Image Layer */}
            <img
              src={subpage_hero_image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-55 pointer-events-none"
            />

            {/* 2. Emerald Gradient Overlay */}
            <div className="subpage-hero-overlay absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-900/80 to-emerald-900/45 pointer-events-none" />

            {/* Ambient Emerald Glows */}
            <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full brand-bg opacity-35 blur-3xl pointer-events-none" />
            <div className="absolute -left-16 -bottom-16 w-80 h-80 rounded-full bg-emerald-400 opacity-20 blur-3xl pointer-events-none" />

            {/* 3. Foreground Content */}
            <div className="relative z-10 max-w-3xl">
              {/* Breadcrumb pill */}
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 mb-6">
                <Link to="/" className="hover:text-white transition-colors">Home</Link>
                <span>/</span>
                <Link to="/services" className="hover:text-white transition-colors">Services</Link>
                <span>/</span>
                <span className="text-white font-semibold">{name}</span>
              </div>

              {/* Pill badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-emerald-950 via-emerald-900/80 to-transparent text-emerald-200 shadow-md mb-6 animate-fade-up pointer-events-auto backdrop-blur-md">
                Specialized Service Program
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white tracking-tight text-balance leading-[1.12]">
                {name}
              </h1>
              {tagline && (
                <p className="mt-5 text-base sm:text-lg md:text-xl text-slate-200 leading-relaxed max-w-2xl font-normal">
                  {tagline}
                </p>
              )}
              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link to="/contact" className="btn-dark px-6 py-2.5 text-sm font-medium rounded-xl inline-flex items-center justify-center gap-2 shadow-sm">
                  Book a consultation <ArrowRight size={14} />
                </Link>
                <Link to="/services" className="btn-secondary px-6 py-2.5 text-sm font-medium rounded-xl text-center bg-white/90 backdrop-blur-sm">
                  All services
                </Link>
              </div>
            </div>
          </div>

          {/* Under-hero 3-column highlights (Image 2 style) */}
          <div className="px-5 sm:px-6 lg:px-10 max-w-7xl mx-auto mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 pb-6 border-b border-slate-100">
            {metrics.length > 0 ? (
              metrics.slice(0, 3).map((m, idx) => (
                <div key={idx} className="flex flex-col items-start">
                  <div className="text-3xl font-extrabold brand-text tracking-tight mb-2">
                    {m.n}
                  </div>
                  <h3 className="text-base font-semibold text-slate-800 tracking-tight">
                    Performance Standard
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {m.l}
                  </p>
                </div>
              ))
            ) : (
              defaultHighlights.map(({ Icon, title, desc }, idx) => (
                <div key={idx} className="flex flex-col items-start">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-base md:text-lg font-semibold text-slate-800 tracking-tight">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      {intro.length > 0 && (
        <section className="section bg-white pt-8">
          <div className="container-app">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4">
                <span className="eyebrow">Overview</span>
                <h2 className="section-heading">Why this matters</h2>
              </div>
              <div className="lg:col-span-8 space-y-4 text-slate-700 leading-relaxed text-sm md:text-base">
                {intro.map((p, i) => (
                  <p key={i} className={i === 0 ? 'text-lg text-slate-800 font-medium' : ''}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* DELIVERABLES */}
      {whatYouGet.length > 0 && (
        <section className="section bg-slate-50/60 border-y border-slate-100">
          <div className="container-app">
            <SectionHeading
              eyebrow="What’s included"
              title="Tangible deliverables you keep"
              subtitle="Everything we build on this engagement lives in your tools and stays with you when the engagement ends."
            />
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
              {whatYouGet.map((item, i) => (
                <div key={i} className="card p-6 rounded-[20px] border border-slate-200/90 bg-white flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center shrink-0 mt-0.5 text-brand-600">
                    <CheckCircle2 size={18} />
                  </div>
                  <p className="text-slate-800 font-medium leading-relaxed text-sm md:text-base">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PROCESS */}
      {process.length > 0 && (
        <section className="section bg-white">
          <div className="container-app">
            <SectionHeading
              eyebrow="How it runs"
              title="The engagement workflow"
              subtitle="A predictable cadence with clear milestones at every stage."
            />
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {process.map((p, i) => (
                <div key={i} className="card p-7 rounded-[22px] border border-slate-200/90 bg-white flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full brand-bg text-white text-xs font-semibold mb-4 shadow-sm">
                      {i + 1}
                    </span>
                    <h3 className="text-lg font-semibold text-slate-800">{p.t}</h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{p.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQS */}
      {faqs.length > 0 && (
        <section className="section bg-slate-50/60 border-y border-slate-100">
          <div className="container-app">
            <SectionHeading
              eyebrow="FAQ"
              title="Questions worth asking"
              align="center"
            />
            <div className="mt-12 max-w-3xl mx-auto divide-y divide-slate-200 border-y border-slate-200">
              {faqs.map((f, i) => (
                <details key={i} className="group">
                  <summary className="flex items-start justify-between gap-4 py-5 cursor-pointer list-none">
                    <h3 className="text-base md:text-[17px] font-semibold text-slate-800 pr-6">{f.q}</h3>
                    <span className="shrink-0 w-7 h-7 inline-flex items-center justify-center rounded-full bg-white text-slate-600 group-open:brand-bg group-open:text-white transition-colors border border-slate-200 shadow-sm">
                      <Plus size={14} className="transition-transform group-open:rotate-45" />
                    </span>
                  </summary>
                  <p className="pb-5 -mt-1 text-slate-600 leading-relaxed pr-12 text-sm md:text-base">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* RELATED */}
      {relatedSlug && (
        <section className="bg-white">
          <div className="container-app py-12 md:py-16 border-t border-slate-100">
            <Link
              to={`/services/${relatedSlug}`}
              className="card card-hover p-8 rounded-[24px] border border-slate-200/90 flex items-center justify-between max-w-2xl mx-auto group bg-gradient-to-r from-white via-slate-50/40 to-white"
            >
              <div>
                <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Next service</span>
                <h3 className="mt-1 text-xl font-semibold text-slate-800 group-hover:brand-text transition-colors">{relatedName}</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 group-hover:brand-bg group-hover:text-white transition-all">
                <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          </div>
        </section>
      )}

      <CTA />
    </article>
  )
}
