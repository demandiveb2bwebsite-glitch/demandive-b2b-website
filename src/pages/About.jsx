import { CheckCircle2, Target, Users, TrendingUp, Globe, Award, Heart, Mail, Phone, MapPin, ArrowRight, ShieldCheck, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import CTA from '../components/sections/CTA.jsx'
import { useSite } from '../context/SiteContext.jsx'
import subpage_hero_image from '../assets/subpage-card-bg.png'

const VALUES = [
  { Icon: Target, t: 'Outcomes over activity', d: 'We measure success by qualified meetings and pipeline impact  never by emails sent or calls made.' },
  { Icon: Users, t: 'Senior team, day one', d: 'No outsourced juniors. Every engagement is led by senior operators with real B2B experience.' },
  { Icon: TrendingUp, t: 'Transparent reporting', d: 'Daily standups, shared dashboards, and full visibility into what\u2019s working and what isn\u2019t.' },
  { Icon: Heart, t: 'Built to hand over', d: 'Six-month engagements with a clean handover. Your team owns the engine when we\u2019re done.' },
]

const FACTS = [
  { l: 'Focus', v: 'B2B Appointments' },
  { l: 'Headquarters', v: 'Pune, India' },
  { l: 'Team', v: 'Senior-only' },
  { l: 'Reach', v: 'US · Canada · APAC' },
]

const HIGHLIGHTS = [
  {
    Icon: Target,
    title: 'Senior-led account mapping',
    desc: 'Focus on your best-fit enterprise and mid-market accounts, not generic scraped contact directories.',
  },
  {
    Icon: ShieldCheck,
    title: 'Rigorous vetting before calendar',
    desc: 'Every meeting is qualified for decision-making authority, need, and active interest before booking.',
  },
  {
    Icon: Zap,
    title: 'Complete engine handover',
    desc: 'Your in-house team keeps all CRM data, sequences, and workflows with zero lock-in or proprietary walls.',
  },
]

export default function About() {
  const { settings } = useSite()
  const contact = settings?.contact || {}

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
                About Demandive
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white tracking-tight text-balance leading-[1.12]">
                We build the kind of B2B appointment engine that fills your sales calendar.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-4xl">
                Demandive B2B is a specialized B2B appointment-generation partner. We help B2B software, fintech and enterprise teams reach the right accounts, generate qualified sales conversations, and book meetings that accelerate revenue.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-dark px-6 py-2.5 text-sm font-medium rounded-xl inline-flex items-center gap-2">
                  Contact our team <ArrowRight size={14} />
                </Link>
                <Link to="/services" className="btn-secondary px-6 py-2.5 text-sm font-medium rounded-xl bg-white/90 backdrop-blur-sm">
                  Explore services
                </Link>
              </div>
            </div>
          </div>

          {/* Under-hero 3-column highlights (Image 2 style) */}
          <div className="px-5 sm:px-6 lg:px-10 max-w-7xl mx-auto mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 pb-6 border-b border-slate-100">
            {HIGHLIGHTS.map(({ Icon, title, desc }, idx) => (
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

      {/* STORY */}
      <section className="section bg-white">
        <div className="container-app">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <span className="eyebrow">Our story</span>
              <h2 className="section-heading">Built for B2B teams who want qualified meetings, not vanity metrics.</h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-slate-700 leading-relaxed text-sm md:text-base">
              <p className="text-base md:text-lg text-slate-800 font-medium leading-relaxed">
                Most B2B lead generation is noisy: scraped contact lists, generic mass emails, and calendars filled with no-shows. Sales teams spend hours chasing uninterested prospects instead of closing deals.
              </p>
              <p>
                We operate with a different approach: precision account mapping, multi-channel outbound execution led by senior operators, and rigorous qualification before any meeting lands on your calendar. Every prospect is vetted for relevance, decision-making authority, and active interest.
              </p>
              <p>
                We work closely with B2B software, fintech and enterprise platforms across the US, Canada, and APAC to build predictable outbound pipeline engines tailored to each client's unique sales motion.
              </p>
            </div>
          </div>

          {/* Fact strip */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {FACTS.map((f) => (
              <div key={f.l} className="card p-6 rounded-[20px] border border-slate-200/90 bg-slate-50/50">
                <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">{f.l}</div>
                <div className="mt-2 text-lg sm:text-xl font-semibold text-slate-800">{f.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section bg-slate-50/60 border-y border-slate-100">
        <div className="container-app">
          <SectionHeading
            eyebrow="What we believe"
            title="Four principles that guide every engagement"
            subtitle="Plainly stated, consistently applied."
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
            {VALUES.map(({ Icon, t, d }) => (
              <div key={t} className="card card-hover p-7 rounded-[22px] border border-slate-200/90 bg-white">
                <span className="icon-badge w-12 h-12 rounded-2xl mb-5"><Icon size={22} /></span>
                <h3 className="text-lg font-semibold text-slate-800">{t}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPANY DETAILS / CONTACT */}
      <section className="section bg-white">
        <div className="container-app">
          <div className="max-w-xl mx-auto">
            <div className="card p-8 rounded-[24px] border border-slate-200/90 shadow-sm text-center sm:text-left sm:flex items-start gap-6 bg-gradient-to-b from-white to-slate-50/40">
              <span className="icon-badge !w-12 !h-12 rounded-2xl shrink-0 mb-4 sm:mb-0 mx-auto sm:mx-0">
                <Globe size={24} className="brand-text" />
              </span>
              <div className="space-y-3 flex-1">
                <h3 className="text-lg font-semibold text-slate-800">Registered Office</h3>

                {contact.address && (
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                    {contact.address}
                  </p>
                )}

                <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row gap-3 text-xs text-slate-600">
                  {contact.email && (
                    <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-1.5 hover:text-slate-800 break-all font-medium">
                      <Mail size={13} className="text-slate-400 shrink-0" />
                      {contact.email}
                    </a>
                  )}
                  {contact.phone && (
                    <a href={`tel:${contact.phone}`} className="inline-flex items-center gap-1.5 hover:text-slate-800 font-medium">
                      <Phone size={13} className="text-slate-400 shrink-0" />
                      {contact.phone}
                    </a>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>Demandive B2B Private Limited</span>
                  <span>Pune, India</span>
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
