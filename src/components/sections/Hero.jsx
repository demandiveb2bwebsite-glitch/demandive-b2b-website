import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import TubesCursor from '../ui/TubesCursor.jsx'

export default function Hero() {
  return (
    <TubesCursor className="bg-slate-950 text-white">
      {/* Organic Nebius-style luminous ambient glow mesh */}
      <div className="pointer-events-none absolute -top-24 right-0 w-[550px] lg:w-[850px] h-[550px] lg:h-[700px] opacity-40 overflow-hidden z-[1]">
        <svg
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full transform scale-110 translate-x-12 -translate-y-8 blur-3xl"
        >
          <path
            d="M200,100 C380,50 520,280 700,180 C880,80 750,500 550,450 C350,400 150,550 80,380 C10,210 20,150 200,100 Z"
            fill="url(#nebiusWave)"
            opacity="0.85"
          />
          <defs>
            <linearGradient id="nebiusWave" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#86EFAC" stopOpacity="0.8" />
              <stop offset="35%" stopColor="#34D399" stopOpacity="0.6" />
              <stop offset="70%" stopColor="#e0ff4f" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#BBF7D0" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Hero Header Section */}
      <section className="relative pt-16 pb-16 md:pt-24 md:pb-24 z-10 pointer-events-none">
        <div className="container-app">
          <div className="max-w-4xl">
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-brand-950 via-brand-900/80 to-transparent text-brand-200 shadow-md mb-6 animate-fade-up pointer-events-auto backdrop-blur-md">
              The Outbound Pipeline Engine
            </div>

            {/* Headline */}
            <h1 className="text-h1 font-semibold text-white tracking-tight text-balance leading-[1.08] select-none [text-shadow:0_2px_16px_rgba(0,0,0,0.8)]">
              B2B Appointment <br className="hidden sm:inline" /> Generation That <br className="hidden sm:inline" />
              <span className="relative bg-gradient-to-r from-brand-300 via-brand-400 to-teal-200 bg-clip-text text-transparent [text-shadow:0_0_30px_rgba(16,185,129,0.35)]">
                Builds Your Sales Pipeline.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-2xl text-base md:text-lg text-slate-200/90 leading-relaxed font-normal select-none [text-shadow:0_1px_8px_rgba(0,0,0,0.8)]">
              Demandive B2B identifies target accounts, reaches key decision-makers, qualifies prospects, and books high-intent sales meetings on your calendar.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pointer-events-auto">
              <Link
                to="/contact"
                className="btn btn-lg bg-brand-600 hover:bg-brand-500 text-white font-medium rounded-lg shadow-lg shadow-brand-950/40 hover:-translate-y-0.5 transition-all"
              >
                Book a free consultation <ArrowRight size={16} />
              </Link>

              <Link
                to="/services"
                className="btn btn-lg bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md rounded-lg font-medium hover:-translate-y-0.5 transition-all group"
              >
                Explore services
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </TubesCursor>
  )
}
