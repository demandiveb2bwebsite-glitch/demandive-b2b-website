import { Link } from 'react-router-dom'
import { ArrowRight, Target, CalendarCheck, ShieldCheck } from 'lucide-react'
import ServicesGrid from '../components/sections/ServicesGrid.jsx'
import Process from '../components/sections/Process.jsx'
import Features from '../components/sections/Features.jsx'
import FAQ from '../components/sections/FAQ.jsx'
import CTA from '../components/sections/CTA.jsx'
import subpage_hero_image from '../assets/subpage-card-bg.png'

const SERVICE_HIGHLIGHTS = [
  {
    Icon: Target,
    title: 'Precision Account Targeting',
    desc: 'Bespoke account qualification across your ideal size, geography, technology stack, and funding stage.',
  },
  {
    Icon: CalendarCheck,
    title: 'Confirmed Executive Meetings',
    desc: 'High-intent discovery calls booked directly onto your account executives’ calendars with confirmed attendance.',
  },
  {
    Icon: ShieldCheck,
    title: 'Full Pipeline Transparency',
    desc: 'Daily visibility into outreach touchpoints, response rates, and qualification notes inside your CRM.',
  },
]

export default function Services() {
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
                Our Services & Capabilities
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white tracking-tight text-balance leading-[1.12]">
                Targeted B2B appointment & pipeline services.{' '}
                <span className="text-emerald-400">One delivery philosophy.</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-4xl font-normal">
                Each service is engineered to identify target accounts, qualify prospects, and book high-converting sales meetings on your calendar.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-dark px-6 py-2.5 text-sm font-medium rounded-xl inline-flex items-center gap-2">
                  Book a consultation <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Under-hero 3-column highlights (Image 2 style) */}
          <div className="px-5 sm:px-6 lg:px-10 max-w-7xl mx-auto mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 pb-6">
            {SERVICE_HIGHLIGHTS.map(({ Icon, title, desc }, idx) => (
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

      <ServicesGrid />
      <Process />
      <Features />
      <FAQ />
      <CTA />
    </>
  )
}
