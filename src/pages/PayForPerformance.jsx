import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Target,
  TrendingUp,
  CheckCircle2,
  CalendarCheck,
  ShieldCheck,
  Zap,
  BarChart3,
  Users,
  Sparkles,
} from 'lucide-react'
import subpage_hero_image from '../assets/subpage-card-bg.png'
import FAQ from '../components/sections/FAQ.jsx'
import CTA from '../components/sections/CTA.jsx'

const VALUE_PILLARS = [
  {
    Icon: CalendarCheck,
    title: 'Attended Appointments',
    desc: 'You pay for decision-makers who actually show up and engage in qualified sales conversations on your calendar, not no-shows.',
  },
  {
    Icon: Target,
    title: 'Strict ICP Qualified Leads',
    desc: 'Every prospect matches your bespoke ideal customer profile criteria verified title, budget authority, and technology stack.',
  },
  {
    Icon: TrendingUp,
    title: 'Real Sales Pipeline',
    desc: 'Pay for tangible revenue opportunities and pipeline velocity instead of hollow vanity metrics or raw contact databases.',
  },
]

const COMPARISONS = [
  {
    metric: 'Billing Model',
    traditional: 'Fixed monthly retainer regardless of performance',
    demandive: 'Direct outcome-based: pay only for qualified results',
  },
  {
    metric: 'Primary Focus',
    traditional: 'Volume of emails sent and cold calls dialed',
    demandive: 'Attended meetings and validated sales opportunities',
  },
  {
    metric: 'Risk Distribution',
    traditional: '100% on the client; vendor gets paid either way',
    demandive: 'Shared alignment; we only succeed when you generate pipeline',
  },
  {
    metric: 'Lead Qualification',
    traditional: 'Basic automated scraping with high bounce & unverified criteria',
    demandive: 'Multi-layer human & intent verification before handoff',
  },
]

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Define Your Goals & ICP',
    desc: 'You specify your target industries, account tiers, decision-maker titles, and qualifying criteria. You define the exact benchmark of a qualified lead.',
  },
  {
    step: '02',
    title: 'Precision Multi-Channel Outreach',
    desc: 'Our engine deploys verified data, intent monitoring, and targeted email & phone cadences executed by experienced SDR specialists.',
  },
  {
    step: '03',
    title: 'We Deliver the Opportunities',
    desc: 'Meetings are confirmed and placed directly on your sales team’s calendar, complete with prospect notes, company intelligence, and context.',
  },
]

export default function PayForPerformance() {
  return (
    <>
      {/* HEADER — Hero Card */}
      <section className="pt-0 pb-8 bg-white">
        <div className="container-app max-w-[1500px]">
          <div className="subpage-hero-card relative overflow-hidden rounded-[24px] sm:rounded-[32px] bg-brand-950/80 text-white p-6 sm:p-10 md:p-14 shadow-nebius-hover">
            {/* Background Image Layer */}
            <img
              src={subpage_hero_image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-55 pointer-events-none"
            />

            {/* Brand Gradient Overlay */}
            <div className="subpage-hero-overlay absolute inset-0 bg-gradient-to-r from-brand-950/90 via-brand-900/80 to-brand-900/45 pointer-events-none" />

            {/* Ambient Brand Glows */}
            <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full brand-bg opacity-35 blur-3xl pointer-events-none" />
            <div className="absolute -left-16 -bottom-16 w-80 h-80 rounded-full bg-brand-400 opacity-20 blur-3xl pointer-events-none" />

            {/* Foreground Content */}
            <div className="relative z-10 max-w-5xl">
              {/* Pill badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-brand-950 via-brand-900/80 to-transparent text-brand-200 shadow-md mb-5 animate-fade-up pointer-events-auto backdrop-blur-md">
                Outcome-Based Outbound
              </div>

              {/* Main Heading */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight text-balance leading-[1.1]">
                Pay for Performance
              </h1>

              {/* Highlighted Subtitle */}
              <div className="mt-4 sm:mt-5 inline-flex items-center gap-2.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-brand-500/20 border border-brand-400/40 backdrop-blur-md shadow-sm">
                <Sparkles size={18} className="text-brand-300 shrink-0" />
                <span className="text-base sm:text-lg font-semibold tracking-tight text-brand-200 sm:text-white">
                  Results-Driven. Performance-Focused.
                </span>
              </div>

              {/* Core Promise & Value Proposition */}
              <div className="mt-6 space-y-4 max-w-4xl">
                <p className="text-lg sm:text-2xl font-semibold text-white/95 leading-snug">
                  "You define the goals. We deliver the opportunities."
                </p>
                <p className="text-base sm:text-lg text-slate-200/90 leading-relaxed font-normal">
                  Stop burning budget on arbitrary agency retainer fees and vanity metrics. With our Pay for Performance model, you invest exclusively in actual, verified business outcomes high-fit qualified leads, attended executive appointments, and genuine sales pipeline rather than basic outreach volume (emails blasted or cold calls dialed).
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/contact"
                  className="btn-dark px-6 py-3 text-sm font-medium rounded-lg inline-flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
                >
                  Start Performance Program <ArrowRight size={14} />
                </Link>
                <Link
                  to="/case-studies"
                  className="btn-secondary px-6 py-3 text-sm font-medium rounded-lg bg-white/90 backdrop-blur-sm hover:bg-white transition-all"
                >
                  View Proven Track Record
                </Link>
              </div>

              {/* Closing Tagline Banner */}
              <div className="mt-8 pt-6 border-t border-white/15 flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-wide text-brand-300 uppercase">
                <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
                <span>Qualified Conversations. Measurable Results.</span>
              </div>
            </div>
          </div>

          {/* Under-hero 3-column value pillars */}
          <div className="px-5 sm:px-6 lg:px-10 max-w-7xl mx-auto mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 pb-8 border-b border-slate-100">
            {VALUE_PILLARS.map(({ Icon, title, desc }, idx) => (
              <div key={idx} className="flex flex-col items-start p-4 sm:p-5 rounded-2xl bg-slate-50/70 border border-slate-200/70">
                <div className="w-11 h-11 rounded-xl brand-tint-bg text-brand-700 flex items-center justify-center mb-4 shadow-2xs">
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-semibold text-slate-800 tracking-tight">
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

      {/* COMPARISON TABLE SECTION */}
      <section className="section bg-white">
        <div className="container-app">
          <div className="max-w-5xl mb-12">
            <span className="eyebrow">The Demandive Difference</span>
            <h2 className="section-heading">Outcomes over activity. Alignment over retainers.</h2>
            <p className="section-sub">
              Most lead gen agencies charge high retainers upfront whether you sign deals or get no-shows. We align our revenue directly with your growth.
            </p>
          </div>

          <div className="card overflow-hidden p-0 border border-slate-200 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-4 px-6">Criteria</th>
                    <th className="py-4 px-6 text-slate-600">Traditional Agency Retainer</th>
                    <th className="py-4 px-6 text-brand-800 bg-brand-50/60 font-bold">Demandive Pay for Performance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {COMPARISONS.map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-5 px-6 font-semibold text-slate-900 whitespace-nowrap">
                        {row.metric}
                      </td>
                      <td className="py-5 px-6 text-slate-600">
                        {row.traditional}
                      </td>
                      <td className="py-5 px-6 font-medium text-slate-900 bg-brand-50/30">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 size={16} className="text-brand-600 shrink-0" />
                          <span>{row.demandive}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="section bg-slate-50/60 border-y border-slate-100">
        <div className="container-app">
          <div className="text-center max-w-5xl mx-auto mb-14">
            <span className="eyebrow justify-center">Simple 3-Step Engagement</span>
            <h2 className="section-heading">How our Pay for Performance model works.</h2>
            <p className="section-sub mx-auto">
              Transparent, accountable, and designed to generate measurable revenue from week one.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PROCESS_STEPS.map((item, idx) => (
              <div
                key={idx}
                className="card card-hover p-4 sm:p-5 bg-white border border-slate-200/90 relative flex flex-col justify-between"
              >
                <div>
                  <span className="text-3xl font-bold tracking-tight text-brand-600/30 block mb-4">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-semibold text-slate-900 tracking-tight mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Core Promise Callout Box */}
          <div className="mt-12 card p-8 sm:p-10 bg-brand-950 text-white rounded-2xl border-none shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-300">Our Guarantee & Standard</span>
              <h3 className="text-2xl font-semibold text-white tracking-tight">
                "You define the goals. We deliver the opportunities."
              </h3>
              <p className="text-sm text-slate-300 max-w-2xl">
                Every conversation is screened against your strict qualifying parameters. If a prospect doesn't match your criteria or misses the call, you don't pay.
              </p>
            </div>
            <Link
              to="/contact"
              className="btn bg-white hover:bg-slate-100 text-slate-900 font-semibold px-6 py-3 rounded-lg shrink-0 shadow-sm transition-all"
            >
              Discuss Your Target ICP
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <FAQ />

      {/* BOTTOM CTA */}
      <CTA />
    </>
  )
}
