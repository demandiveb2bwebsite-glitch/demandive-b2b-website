import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, TrendingUp, Award, BarChart3, Clock, CheckCircle2 } from 'lucide-react'
import { subscribeCaseStudies } from '../firebase/services.js'
import { useFeature } from '../context/SiteContext.jsx'
import { SkeletonCard } from '../components/ui/PageShimmer.jsx'
import CTA from '../components/sections/CTA.jsx'
import subpage_hero_image from '../assets/subpage-card-bg.png'

const FALLBACK = [
  { id: 'fb-1', client: 'Northstar Cloud', sector: 'B2B SaaS', headline: 'Rebuilt a stalled outbound motion into a 20x ROI engine in two quarters.', summary: 'After a year of generic agency work, Northstar\'s pipeline was thin and noisy. We rebuilt the ICP, redesigned every touchpoint, and centred the program on BANT-qualified meetings  not vanity volume.', metrics: [{ n: '20x', l: 'ROI in 12 months' }, { n: '750+', l: 'qualified opportunities' }, { n: '50%', l: 'lower CAC' }] },
  { id: 'fb-2', client: 'Levermark', sector: 'Enterprise FinTech', headline: 'From cold-list spray to a structured demand engine inside one quarter.', summary: 'Sequenced content syndication with MQL nurture and a dedicated appointment desk. Result: doubled pipeline value with the same headcount.', metrics: [{ n: '2x', l: 'pipeline value' }, { n: '35%', l: 'MQL → SQL' }, { n: '14d', l: 'avg follow-up' }] },
  { id: 'fb-3', client: 'Polaris Data', sector: 'Data Infrastructure', headline: 'Moved enterprise pipeline from one-meeting-per-month to one-per-week, sustainably.', summary: 'A two-quarter engagement focused on six-figure ACV accounts. By month four, AEs held qualified discovery calls weekly with named accounts they\'d previously failed to reach.', metrics: [{ n: '4x', l: 'enterprise meetings' }, { n: '85%', l: 'show-up rate' }, { n: '60+', l: 'accounts engaged' }] },
]

const CASE_HIGHLIGHTS = [
  {
    Icon: BarChart3,
    title: '20x Average Pipeline ROI',
    desc: 'Measured strictly by closed-won and pipeline opportunities generated from qualified meetings.',
  },
  {
    Icon: Clock,
    title: '14-Day Launch Velocity',
    desc: 'Discovery, TAM account list compilation, messaging sequences, and live outreach within two weeks.',
  },
  {
    Icon: Award,
    title: '100% Data Ownership',
    desc: 'All target contact records, custom objection responses, and call recordings stay in your CRM.',
  },
]

export default function CaseStudies() {
  const show = useFeature('showCaseStudies')
  const [items, setItems] = useState(null)

  useEffect(() => {
    const unsubscribe = subscribeCaseStudies((rows) => {
      setItems(rows?.length ? rows : FALLBACK)
    })
    return () => {
      unsubscribe()
    }
  }, [])

  if (!show) {
    return (
      <section className="container-app py-24 text-center">
        <h1 className="text-h1 font-semibold text-slate-800">Case studies coming soon</h1>
        <p className="mt-4 text-slate-600">Check back in a few weeks.</p>
      </section>
    )
  }

  return (
    <>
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
            <div className="relative z-10 max-w-6xl">
              {/* Pill badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-emerald-950 via-emerald-900/80 to-transparent text-emerald-200 shadow-md mb-6 animate-fade-up pointer-events-auto backdrop-blur-md">
                Selected Work & Impact
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white tracking-tight text-balance leading-[1.12]">
                Engagements that moved real pipeline.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-4xl font-normal">
                A small sample of work where the program made it past the deck and into measurable revenue impact. Full case studies and reference calls available on request.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-dark px-6 py-2.5 text-sm font-medium rounded-xl inline-flex items-center gap-2">
                  Request full case studies <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Under-hero 3-column highlights (Image 2 style) */}
          <div className="px-5 sm:px-6 lg:px-10 max-w-7xl mx-auto mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 pb-6">
            {CASE_HIGHLIGHTS.map(({ Icon, title, desc }, idx) => (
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
            ))}
          </div>
        </div>
      </section>

      {/* Case studies list */}
      <section className="section bg-slate-50/60 border-y border-slate-100 pt-10">
        <div className="container-app">
          {items === null ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <SkeletonCard /><SkeletonCard /><SkeletonCard />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((cs) => (
                <article key={cs.id} className="card card-hover flex flex-col p-7 rounded-[24px] border border-slate-200/90 bg-white">
                  <div className="flex items-center justify-between mb-4">
                    <span className="chip-brand">{cs.sector}</span>
                    <TrendingUp size={18} className="brand-text" />
                  </div>
                  <h2 className="text-xl font-semibold text-slate-800">{cs.client}</h2>
                  <h3 className="mt-2 text-base font-semibold text-slate-800 leading-snug">{cs.headline}</h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed flex-1">{cs.summary}</p>

                  {cs.metrics?.length > 0 && (
                    <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-3 gap-3">
                      {cs.metrics.map((m, idx) => (
                        <div key={idx}>
                          <div className="text-lg md:text-xl font-semibold brand-text">{m.n}</div>
                          <div className="text-[11px] text-slate-500 font-medium leading-tight mt-0.5">{m.l}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTA />
    </>
  )
}
