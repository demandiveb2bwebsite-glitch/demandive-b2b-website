import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, Clock, BookOpen, Layers, Lightbulb } from 'lucide-react'
import { useFeature } from '../context/SiteContext.jsx'
import CTA from '../components/sections/CTA.jsx'
import subpage_hero_image from '../assets/subpage-card-bg.png'

const POSTS = [
  { cat: 'Fieldnote', date: 'May 2026', read: '6 min', title: 'Why we don’t guarantee leads.', excerpt: 'Every guarantee in B2B lead-gen is a story about volume. We tell a different story  about meetings that move pipeline.' },
  { cat: 'Playbook', date: 'May 2026', read: '11 min', title: 'The two-week diagnostic we run before every engagement.', excerpt: 'The most under-rated phase of any go-to-market program is the one before any outreach happens. Here’s what we look at.' },
  { cat: 'Opinion', date: 'Apr 2026', read: '8 min', title: 'BANT isn’t dead. Lazy BANT is.', excerpt: 'Every few years someone declares BANT obsolete, replaced by [acronym of choice]. The framework was never the problem.' },
  { cat: 'Fieldnote', date: 'Apr 2026', read: '5 min', title: 'On building demand programs that end.', excerpt: 'A six-month engagement that ends on time, with the client running the program, is the metric we actually care about.' },
  { cat: 'Research', date: 'Mar 2026', read: '14 min', title: 'What we learned from 217 outbound campaigns.', excerpt: 'A look back across two years of engagements  what worked, what didn’t, and the patterns that show up regardless of vertical.' },
  { cat: 'Playbook', date: 'Mar 2026', read: '9 min', title: 'Designing a lead scoring model that survives audit.', excerpt: 'Most scoring models work because nobody questions them. Here’s how to build one that holds up when revenue ops digs in.' },
]

const CAT_COLORS = {
  Fieldnote: 'bg-blue-50 text-blue-700 border-blue-200',
  Playbook: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Opinion: 'bg-amber-50 text-amber-700 border-amber-200',
  Research: 'bg-violet-50 text-violet-700 border-violet-200',
}

const RESOURCE_HIGHLIGHTS = [
  {
    Icon: BookOpen,
    title: 'Operator-Written Fieldnotes',
    desc: 'Written by senior pipeline builders actively running outbound campaigns in production.',
  },
  {
    Icon: Layers,
    title: 'Empirical Campaign Benchmarks',
    desc: 'Tested sequence structures, reply metrics, and SQL conversion data across 200+ programs.',
  },
  {
    Icon: Lightbulb,
    title: 'Ready-to-Deploy Frameworks',
    desc: 'Tactical scoring models, account qualification checklists, and objection teardowns.',
  },
]

export default function Resources() {
  const show = useFeature('showResources')

  if (!show) {
    return (
      <section className="container-app py-24 text-center">
        <h1 className="text-h1 font-semibold text-slate-800">Resources are coming soon</h1>
        <p className="mt-4 text-slate-600">We'll be back with new posts shortly.</p>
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
                Knowledge & Playbooks
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white tracking-tight text-balance leading-[1.12]">
                Playbooks, fieldnotes & research.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-4xl font-normal">
                Practical notes on B2B demand - written by the people doing the work, not the marketing team. Infrequent on purpose.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#articles" className="btn-dark px-6 py-2.5 text-sm font-medium rounded-xl inline-flex items-center gap-2">
                  Explore library <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Under-hero 3-column highlights (Image 2 style) */}
          <div className="px-5 sm:px-6 lg:px-10 max-w-7xl mx-auto mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 pb-6">
            {RESOURCE_HIGHLIGHTS.map(({ Icon, title, desc }, idx) => (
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

      <section id="articles" className="section bg-slate-50/60 border-y border-slate-100 pt-10">
        <div className="container-app">
          {/* Featured post */}
          <article className="card card-hover lg:flex items-stretch p-0 overflow-hidden mb-10 rounded-[28px] border border-slate-200/90 bg-white">
            <div className="lg:w-2/5 bg-emerald-100 p-8 sm:p-10 md:p-12 flex flex-col justify-center">
              <span className={`chip ${CAT_COLORS[POSTS[0].cat]} self-start`}>{POSTS[0].cat}</span>
              <h2 className="mt-5 text-2xl md:text-3xl font-semibold text-slate-800 leading-tight">{POSTS[0].title}</h2>
            </div>
            <div className="lg:w-3/5 p-8 sm:p-10 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <span className="flex items-center gap-1.5"><Calendar size={13} />{POSTS[0].date}</span>
                <span>·</span>
                <span className="flex items-center gap-1.5"><Clock size={13} />{POSTS[0].read} read</span>
              </div>
              <p className="mt-4 text-slate-700 leading-relaxed text-base">{POSTS[0].excerpt}</p>
              <div className="mt-6">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold brand-text hover:underline cursor-pointer">
                  Read article <ArrowRight size={14} />
                </span>
              </div>
            </div>
          </article>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {POSTS.slice(1).map((p, i) => (
              <article key={i} className="card card-hover flex flex-col p-7 rounded-[24px] border border-slate-200/90 bg-white">
                <span className={`chip ${CAT_COLORS[p.cat]} self-start mb-4`}>{p.cat}</span>
                <h2 className="text-lg font-semibold text-slate-800 leading-snug">{p.title}</h2>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">{p.excerpt}</p>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-400">
                  <span className="flex items-center gap-1"><Calendar size={12} />{p.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} />{p.read} read</span>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-12 text-center text-xs md:text-sm text-slate-500 font-medium">
            More posts as we write them. We publish when we have something useful to say — never on an artificial schedule.
          </p>
        </div>
      </section>

      <CTA />
    </>
  )
}
