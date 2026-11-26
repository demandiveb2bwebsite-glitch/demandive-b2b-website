import React from 'react'
import { Link } from 'react-router-dom'
import {
  Download,
  Calendar,
  Users,
  Target,
  TrendingDown,
  PhoneCall,
  ArrowRight,
  Clock,
  Check
} from 'lucide-react'
import Logo from '../components/ui/Logo.jsx'

export default function Brochure() {
  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="bg-[#F1F5F9] text-[#0F172A] font-sans antialiased min-h-screen py-6 md:py-10 print:py-0 print:bg-white selection:bg-[var(--brand)] selection:text-white">
      {/* Strict Print / PDF formatting stylesheet */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @page {
          size: A4 landscape;
          margin: 0;
        }
        @media print {
          html, body {
            background-color: #FFFFFF !important;
            color: #0F172A !important;
            width: 100% !important;
            height: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          /* Hide site navbar, site footer, announcement bar, and screen toolbar only */
          body > #root > div > header,
          body > #root > div > footer,
          body > #root > div > div.brand-deep-bg,
          nav,
          .screen-toolbar {
            display: none !important;
          }
          .magazine-viewport {
            max-width: none !important;
            width: 100% !important;
            padding: 0 !important;
            margin: 0 !important;
            gap: 0 !important;
          }
          .magazine-slide {
            width: 100vw !important;
            height: 100vh !important;
            min-height: 100vh !important;
            max-height: 100vh !important;
            page-break-after: always !important;
            break-after: page !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            box-shadow: none !important;
            border: none !important;
            border-radius: 0 !important;
            padding: 9mm 14mm !important;
            box-sizing: border-box !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: space-between !important;
            background-color: #FFFFFF !important;
            overflow: hidden !important;
            position: relative !important;
          }
          /* Ensure slide headers and footers are strictly visible in PDF */
          .magazine-slide header {
            display: flex !important;
            visibility: visible !important;
            opacity: 1 !important;
          }
          .magazine-slide footer {
            display: flex !important;
            visibility: visible !important;
            opacity: 1 !important;
          }

          /* Force horizontal multi-column grids in Print/PDF mode */
          .print-grid-12 {
            display: grid !important;
            grid-template-columns: repeat(12, minmax(0, 1fr)) !important;
            align-items: center !important;
          }
          .print-col-7 {
            grid-column: span 7 / span 7 !important;
          }
          .print-col-5 {
            grid-column: span 5 / span 5 !important;
          }
          .print-col-6 {
            grid-column: span 6 / span 6 !important;
          }
          .print-col-3 {
            grid-column: span 3 / span 3 !important;
          }
          .print-grid-2 {
            display: grid !important;
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
          .print-grid-3 {
            display: grid !important;
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
          }
          .print-grid-4 {
            display: grid !important;
            grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
          }
        }
      `}} />

      {/* Screen Toolbar */}
      <div className="screen-toolbar max-w-6xl mx-auto px-4 sm:px-6 mb-6 flex flex-wrap items-center justify-between gap-4 text-slate-600 text-xs">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded brand-tint-bg brand-text font-mono text-[11px] font-semibold uppercase tracking-wider border border-slate-200">
            <span className="w-1.5 h-1.5 rounded-full brand-bg animate-pulse" />
            Company Brochure
          </span>
          <span className="text-slate-300 hidden sm:inline">/</span>
          <span className="text-slate-500 font-medium hidden sm:inline">
            Demandive B2B · Pay-Per-Meeting Growth Model
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-medium text-xs border border-slate-300 transition-all shadow-sm active:scale-95 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 brand-text" />
            Download PDF
          </button>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md brand-bg text-white hover:opacity-90 font-semibold text-xs transition-all shadow-md active:scale-95"
          >
            Book a Call
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Brochure Publication Slides Container */}
      <main className="magazine-viewport max-w-6xl mx-auto px-4 sm:px-6 space-y-12 print:space-y-0 print:px-0 print:max-w-none">

        {/* =========================================================
            SLIDE 01: COVER SPREAD (ONLY SECTION WITH LOGO)
           ========================================================= */}
        <article className="magazine-slide bg-[#FFFFFF] text-[#0F172A] rounded-md border border-slate-200 shadow-sm p-6 sm:p-10 md:p-12 md:aspect-[16/9] flex flex-col justify-between relative overflow-hidden">
          {/* Subtle brand background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 brand-tint-bg rounded-full blur-3xl opacity-50 pointer-events-none -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-slate-100 rounded-full blur-2xl pointer-events-none -ml-20 -mb-20" />

          {/* Top Bar with Real Logo */}
          <header className="flex items-center justify-between border-b border-slate-200 pb-3 relative z-10">
            <div className="flex items-center gap-3">
              <Logo className="scale-90 origin-left" />
              <span className="text-slate-300 hidden sm:inline">·</span>
              <span className="font-mono text-[10px] tracking-widest uppercase text-slate-500 hidden sm:inline">
                BUSINESS OVERVIEW
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-slate-500">
              <span className="px-2 py-0.5 rounded brand-tint-bg font-semibold brand-text border border-slate-200">
                PAGE 01
              </span>
            </div>
          </header>

          {/* Cover Body */}
          <div className="my-auto py-4 grid grid-cols-1 lg:grid-cols-12 print-grid-12 print:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-7 print-col-7 print:col-span-7 space-y-4">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] brand-text">
                Pay-Per-Meeting Model
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.1rem] print:text-4xl font-black tracking-tight text-[#0F172A] leading-[1.12]">
                Why pay for sales <span className="brand-text italic font-serif font-normal">meetings</span>
                <br />
                that never happen?
              </h1>

              {/* PAY $0 Banner */}
              <div className="inline-block brand-tint-bg border-l-4 border-[var(--brand)] pl-4 py-2 my-1">
                <div className="text-3xl sm:text-4xl md:text-5xl print:text-4xl font-black tracking-tight brand-text">
                  PAY $0
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-700 mt-0.5 font-serif italic">
                  until the qualified meeting actually takes place.
                </div>
              </div>

              <p className="text-xs sm:text-[13px] print:text-xs text-slate-600 font-normal leading-relaxed max-w-lg">
                We help B2B companies get qualified meetings directly on their calendar with real decision-makers. You only pay for meetings that actually happen. <strong className="font-semibold text-slate-800">No upfront cost. No monthly retainers. No wasted budget.</strong>
              </p>
            </div>

            {/* Right Graphic Badge / Portrait Composition */}
            <div className="lg:col-span-5 print-col-5 print:col-span-5 relative flex items-center justify-center">
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 print:w-72 print:h-72">
                {/* Brand Blue Halo backdrop */}
                <div className="absolute inset-0 rounded-md bg-gradient-to-br from-[var(--brand)] via-[var(--brand-dark)] to-[var(--brand-deep)] shadow-sm opacity-95 transform -rotate-6" />
                <div className="absolute inset-2 rounded-md bg-gradient-to-tr from-white/20 to-transparent backdrop-blur-sm" />

                {/* Main executive image cut in circle */}
                <div className="absolute inset-3 rounded-md overflow-hidden border-4 border-white shadow-2xl bg-slate-900">
                  <img
                    src="https://i.pinimg.com/736x/a1/51/fa/a151faae43b7043f7b131983cc3b6b03.jpg"
                    // src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80"
                    alt="Business Meeting"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                </div>

                {/* Floating Attendee Node Badge 1 */}
                <div className="hidden absolute -top-2 right-2 bg-white/95 backdrop-blur-md rounded-md p-2 shadow-sm border border-slate-200/80 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full brand-tint-bg flex items-center justify-center brand-text font-semibold text-xs">
                    VP
                  </div>
                  <div className="text-[10px] pr-2">
                    <div className="font-semibold text-slate-800 leading-tight">Real Decision-Makers</div>
                    <div className="text-slate-500 text-[9px]">Connect directly with Founders, CEOs, and VPs</div>
                  </div>
                </div>

                {/* Floating Attendee Node Badge 2 */}
                <div className="hidden absolute -bottom-2 -left-2 bg-white/95 backdrop-blur-md rounded-md p-2.5 shadow-sm border border-slate-200/80 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full brand-tint-bg flex items-center justify-center brand-text font-semibold text-xs">
                    CEO
                  </div>
                  <div className="text-[10px] pr-2">
                    <div className="font-semibold text-slate-800 leading-tight">Business Meeting</div>
                    <div className="brand-text font-semibold text-[9px]">100% Attended</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] font-mono text-slate-500 uppercase tracking-widest relative z-10">
            <span className="font-semibold text-slate-700">demandive.com</span>
            <span className="font-semibold brand-text">CONNECT · CONVERSE · GROW</span>
          </footer>
        </article>


        {/* =========================================================
            SLIDE 02: CLIENT STORIES / SPEECH BUBBLES (NO LOGO)
           ========================================================= */}
        <article className="magazine-slide bg-[#FFFFFF] text-[#0F172A] rounded-md border border-slate-200 shadow-sm p-6 sm:p-10 md:p-12 md:aspect-[16/9] flex flex-col justify-between relative overflow-hidden">
          {/* Top Bar */}
          <header className="flex items-center justify-between border-b border-slate-200 pb-3">
            <span className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-slate-700">
              02 / WHAT OUR CLIENTS SAY
            </span>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-slate-500">
              <span className="px-2 py-0.5 rounded brand-tint-bg font-semibold brand-text border border-slate-200">
                PAGE 02
              </span>
            </div>
          </header>

          {/* Two Speech Bubble Testimonials */}
          <div className="my-auto py-6 grid grid-cols-1 md:grid-cols-2 print-grid-2 print:grid-cols-2 gap-4 print:gap-8">
            {/* Story 1 - Speech Bubble */}
            <div className="relative group">
              {/* Speech Bubble Card Container */}
              <div className="relative bg-slate-50 rounded-lg p-6 sm:p-8 print:p-6 shadow-sm border border-slate-200 flex flex-col justify-between min-h-[260px] print:min-h-[220px]">
                {/* Avatar floating top right */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-slate-800 tracking-tight uppercase">
                      Sarah Lin
                    </h3>
                    <p className="text-xs font-semibold brand-text">
                      Head of Growth · CloudScale
                    </p>
                  </div>
                  <div className="w-16 h-16 -mt-3 -mr-2 rounded-full overflow-hidden border-4 border-white shadow-md shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
                      alt="Sarah Lin"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Quote Content */}
                <div className="relative my-2">
                  <span className="text-2xl font-serif brand-text font-semibold inline-block mr-1">“</span>
                  <p className="text-xs sm:text-sm print:text-xs text-slate-700 font-normal leading-relaxed italic inline">
                    Demandive B2B helped us get consistent, attended meetings with real decision-makers. It quickly became our most reliable source of qualified sales opportunities.
                  </p>
                  <span className="text-2xl font-serif brand-text font-semibold inline-block ml-1">”</span>
                </div>

                {/* Bottom Quote Mark Decorative */}
                <div className="flex justify-end pt-1">
                  <div className="brand-text/30 text-xl font-serif font-black">❝❞</div>
                </div>

                {/* Speech Bubble Tail Triangle */}
                <div className="absolute -bottom-4 left-14 w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-t-[16px] border-t-slate-100" />
              </div>
            </div>

            {/* Story 2 - Speech Bubble */}
            <div className="relative group">
              {/* Speech Bubble Card Container */}
              <div className="relative bg-slate-50 rounded-lg p-6 sm:p-8 print:p-6 shadow-sm border border-slate-200 flex flex-col justify-between min-h-[260px] print:min-h-[220px]">
                {/* Avatar floating top right */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-slate-800 tracking-tight uppercase">
                      Marcus Vance
                    </h3>
                    <p className="text-xs font-semibold brand-text">
                      VP of Sales · BioPulse Health
                    </p>
                  </div>
                  <div className="w-16 h-16 -mt-3 -mr-2 rounded-full overflow-hidden border-4 border-white shadow-md shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
                      alt="Marcus Vance"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Quote Content */}
                <div className="relative my-2">
                  <span className="text-2xl font-serif brand-text font-semibold inline-block mr-1">“</span>
                  <p className="text-xs sm:text-sm print:text-xs text-slate-700 font-normal leading-relaxed italic inline">
                    We expanded across the US and Europe without hiring a huge sales team. Their team gave us high-level conversations that turned into real, paying customers.                  </p>
                  <span className="text-2xl font-serif brand-text font-semibold inline-block ml-1">”</span>
                </div>

                {/* Bottom Quote Mark Decorative */}
                <div className="flex justify-end pt-1">
                  <div className="brand-text/30 text-xl font-serif font-black">❝❞</div>
                </div>

                {/* Speech Bubble Tail Triangle */}
                <div className="absolute -bottom-4 left-14 w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-t-[16px] border-t-slate-100" />
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            <span className="font-semibold text-slate-700">Verified Results</span>
            <span className="font-semibold brand-text">Client Feedback</span>
          </footer>
        </article>


        {/* =========================================================
            SLIDE 03: THE B2B PROBLEM / FALLING SHORT (NO LOGO)
           ========================================================= */}
        <article className="magazine-slide bg-[#FFFFFF] text-[#0F172A] rounded-md border border-slate-200 shadow-sm p-6 sm:p-10 md:p-12 md:aspect-[16/9] flex flex-col justify-between relative overflow-hidden">
          {/* Top Bar */}
          <header className="flex items-center justify-between border-b border-slate-200 pb-3">
            <span className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-slate-700">
              03 / THE B2B SALES PROBLEM
            </span>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-slate-500">
              <span className="px-2 py-0.5 rounded brand-tint-bg font-semibold brand-text border border-slate-200">
                PAGE 03
              </span>
            </div>
          </header>

          {/* Body */}
          <div className="my-auto py-2 space-y-3 sm:space-y-4">
            {/* Header / Intro */}
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] brand-text font-semibold block mb-1">
                Industry Reality
              </span>
              <h2 className="text-xl sm:text-2xl md:text-[1.85rem] print:text-2xl font-black uppercase brand-text leading-tight tracking-tight">
                B2B sales is getting harder. <span className="text-slate-800 font-black">Most teams struggle to book meetings.</span>
              </h2>
            </div>

            {/* 4 Problem Rows / Cards (2x2 Grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 print-grid-2 print:grid-cols-2 gap-3 sm:gap-4 print:gap-3 pt-1">
              {/* Row 1 */}
              <div className="bg-slate-50 hover:bg-slate-100/80 transition-colors rounded-md p-3 sm:p-3.5 print:p-3 border border-slate-200 flex items-start gap-3.5 shadow-xs">
                <div className="w-10 h-10 print:w-8 print:h-8 rounded-md brand-bg flex items-center justify-center text-white shrink-0 shadow-sm">
                  <Clock className="w-5 h-5 print:w-4 print:h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <span className="text-sm sm:text-base font-black text-slate-800">30–35%</span>
                    <span className="text-xs sm:text-xs font-semibold uppercase tracking-wider text-slate-800">
                      Time Spent Selling
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 font-normal mt-0.5 leading-snug">
                    Sales reps spend only a third of their time selling. The rest goes to admin work and scheduling.
                  </p>
                  <div className="mt-1 font-mono text-[9.5px] font-semibold uppercase brand-text">
                    Salesforce State of Sales
                  </div>
                </div>
              </div>

              {/* Row 2 */}
              <div className="bg-slate-50 hover:bg-slate-100/80 transition-colors rounded-md p-3 sm:p-3.5 print:p-3 border border-slate-200 flex items-start gap-3.5 shadow-xs">
                <div className="w-10 h-10 print:w-8 print:h-8 rounded-md brand-bg flex items-center justify-center text-white shrink-0 shadow-sm">
                  <PhoneCall className="w-5 h-5 print:w-4 print:h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <span className="text-sm sm:text-base font-black text-slate-800">8–12</span>
                    <span className="text-xs sm:text-xs font-semibold uppercase tracking-wider text-slate-800">
                      Touches Needed
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 font-normal mt-0.5 leading-snug">
                    It takes 8 to 12 follow-ups to secure a single meeting with a busy decision-maker.
                  </p>
                  <div className="mt-1 font-mono text-[9.5px] font-semibold uppercase brand-text">
                    SalesLoft Report
                  </div>
                </div>
              </div>

              {/* Row 3 */}
              <div className="bg-slate-50 hover:bg-slate-100/80 transition-colors rounded-md p-3 sm:p-3.5 print:p-3 border border-slate-200 flex items-start gap-3.5 shadow-xs">
                <div className="w-10 h-10 print:w-8 print:h-8 rounded-md brand-bg flex items-center justify-center text-white shrink-0 shadow-sm">
                  <TrendingDown className="w-5 h-5 print:w-4 print:h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <span className="text-sm sm:text-base font-black text-slate-800">44%</span>
                    <span className="text-xs sm:text-xs font-semibold uppercase tracking-wider text-slate-800">
                      Give Up Too Early
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 font-normal mt-0.5 leading-snug">
                    44% of sales reps stop after just one follow-up, losing good leads that needed more attention.
                  </p>
                  <div className="mt-1 font-mono text-[9.5px] font-semibold uppercase brand-text">
                    HubSpot Sales Statistics
                  </div>
                </div>
              </div>

              {/* Row 4 */}
              <div className="bg-slate-50 hover:bg-slate-100/80 transition-colors rounded-md p-3 sm:p-3.5 print:p-3 border border-slate-200 flex items-start gap-3.5 shadow-xs">
                <div className="w-10 h-10 print:w-8 print:h-8 rounded-md brand-bg flex items-center justify-center text-white shrink-0 shadow-sm">
                  <Calendar className="w-5 h-5 print:w-4 print:h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <span className="text-sm sm:text-base font-black text-slate-800">67%</span>
                    <span className="text-xs sm:text-xs font-semibold uppercase tracking-wider text-slate-800">
                      Drop-off Rate
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 font-normal mt-0.5 leading-snug">
                    67% of buyers drop off or cancel when scheduling is slow, confusing, or inconvenient.
                  </p>
                  <div className="mt-1 font-mono text-[9.5px] font-semibold uppercase brand-text">
                    Calendly Study
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            <span className="font-semibold text-slate-700">Industry Data</span>
            <span className="font-semibold brand-text">Sales Challenges</span>
          </footer>
        </article>


        {/* =========================================================
            SLIDE 04: STOP BURNING BUDGET / 8 BENEFITS (NO LOGO)
           ========================================================= */}
        <article className="magazine-slide bg-[#FFFFFF] text-[#0F172A] rounded-md border border-slate-200 shadow-sm p-6 sm:p-10 md:p-12 md:aspect-[16/9] flex flex-col justify-between relative overflow-hidden">
          {/* Top Bar */}
          <header className="flex items-center justify-between border-b border-slate-200 pb-3">
            <span className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-slate-700">
              04 / WHAT YOU GET
            </span>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-slate-500">
              <span className="px-2 py-0.5 rounded brand-tint-bg font-semibold brand-text border border-slate-200">
                PAGE 04
              </span>
            </div>
          </header>

          {/* Body */}
          <div className="my-auto py-2 space-y-4">
            {/* Headline */}
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] brand-text font-semibold block mb-1">
                Clear Advantages
              </span>
              <h2 className="text-xl sm:text-2xl md:text-[1.8rem] print:text-xl font-black uppercase brand-text leading-tight tracking-tight">
                Stop wasting budget on empty outreach. Pay only for real results.
              </h2>
              <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mt-1 font-mono">
                8 Core Benefits
              </p>
            </div>

            {/* 8 Benefits 2-Column Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 print-grid-2 print:grid-cols-2 gap-x-8 gap-y-3.5 print:gap-x-6 print:gap-y-2.5 pt-2">
              {/* Benefit 1 */}
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded brand-bg flex items-center justify-center text-white shrink-0 mt-0.5 font-mono text-xs font-semibold shadow-sm">
                  01
                </div>
                <div>
                  <h3 className="text-xs sm:text-[13px] font-black uppercase tracking-wider text-slate-800">
                    Pay-Per-Meeting
                  </h3>
                  <p className="text-xs text-slate-600 font-normal leading-snug">
                    Zero upfront cost. You only pay when a qualified prospect actually shows up.
                  </p>
                </div>
              </div>

              {/* Benefit 2 */}
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded brand-bg flex items-center justify-center text-white shrink-0 mt-0.5 font-mono text-xs font-semibold shadow-sm">
                  02
                </div>
                <div>
                  <h3 className="text-xs sm:text-[13px] font-black uppercase tracking-wider text-slate-800">
                    Lower Sales Costs
                  </h3>
                  <p className="text-xs text-slate-600 font-normal leading-snug">
                    Access 300+ trained sales specialists without hiring full-time staff.
                  </p>
                </div>
              </div>

              {/* Benefit 3 */}
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded brand-bg flex items-center justify-center text-white shrink-0 mt-0.5 font-mono text-xs font-semibold shadow-sm">
                  03
                </div>
                <div>
                  <h3 className="text-xs sm:text-[13px] font-black uppercase tracking-wider text-slate-800">
                    Real Decision-Makers
                  </h3>
                  <p className="text-xs text-slate-600 font-normal leading-snug">
                    We connect you directly with Founders, CEOs, VPs, and true budget holders.
                  </p>
                </div>
              </div>

              {/* Benefit 4 */}
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded brand-bg flex items-center justify-center text-white shrink-0 mt-0.5 font-mono text-xs font-semibold shadow-sm">
                  04
                </div>
                <div>
                  <h3 className="text-xs sm:text-[13px] font-black uppercase tracking-wider text-slate-800">
                    Smart Buyer Targeting
                  </h3>
                  <p className="text-xs text-slate-600 font-normal leading-snug">
                    We find companies that are actively searching for solutions like yours.
                  </p>
                </div>
              </div>

              {/* Benefit 5 */}
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded brand-bg flex items-center justify-center text-white shrink-0 mt-0.5 font-mono text-xs font-semibold shadow-sm">
                  05
                </div>
                <div>
                  <h3 className="text-xs sm:text-[13px] font-black uppercase tracking-wider text-slate-800">
                    Exact Customer Match
                  </h3>
                  <p className="text-xs text-slate-600 font-normal leading-snug">
                    We focus strictly on the specific industries and job titles you target.
                  </p>
                </div>
              </div>

              {/* Benefit 6 */}
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded brand-bg flex items-center justify-center text-white shrink-0 mt-0.5 font-mono text-xs font-semibold shadow-sm">
                  06
                </div>
                <div>
                  <h3 className="text-xs sm:text-[13px] font-black uppercase tracking-wider text-slate-800">
                    Easy to Scale
                  </h3>
                  <p className="text-xs text-slate-600 font-normal leading-snug">
                    Need 5 meetings this month or 50+? We easily adjust to match your goals.
                  </p>
                </div>
              </div>

              {/* Benefit 7 */}
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded brand-bg flex items-center justify-center text-white shrink-0 mt-0.5 font-mono text-xs font-semibold shadow-sm">
                  07
                </div>
                <div>
                  <h3 className="text-xs sm:text-[13px] font-black uppercase tracking-wider text-slate-800">
                    Global Coverage
                  </h3>
                  <p className="text-xs text-slate-600 font-normal leading-snug">
                    We handle scheduling across the US, Europe, Asia, and the Middle East.
                  </p>
                </div>
              </div>

              {/* Benefit 8 */}
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded brand-bg flex items-center justify-center text-white shrink-0 mt-0.5 font-mono text-xs font-semibold shadow-sm">
                  08
                </div>
                <div>
                  <h3 className="text-xs sm:text-[13px] font-black uppercase tracking-wider text-slate-800">
                    Direct CRM Sync
                  </h3>
                  <p className="text-xs text-slate-600 font-normal leading-snug">
                    Meeting notes and lead details are automatically added right to your CRM.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            <span className="font-semibold text-slate-700">Our Value</span>
            <span className="font-semibold brand-text">Why Choose Us</span>
          </footer>
        </article>


        {/* =========================================================
            SLIDE 05: COMPARISON TABLE (PILL-SHAPED ROWS) (NO LOGO)
           ========================================================= */}
        <article className="magazine-slide bg-[#FFFFFF] text-[#0F172A] rounded-md border border-slate-200 shadow-sm p-6 sm:p-10 md:p-12 md:aspect-[16/9] flex flex-col justify-between relative overflow-hidden">
          {/* Top Bar */}
          <header className="flex items-center justify-between border-b border-slate-200 pb-3">
            <span className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-slate-700">
              05 / SEE HOW WE COMPARE
            </span>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-slate-500">
              <span className="px-2 py-0.5 rounded brand-tint-bg font-semibold brand-text border border-slate-200">
                PAGE 05
              </span>
            </div>
          </header>

          {/* Body */}
          <div className="my-auto py-2 space-y-5">
            {/* Headline */}
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] brand-text font-semibold block mb-1">
                Clear Comparison
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-[2rem] print:text-2xl font-black uppercase brand-text leading-tight tracking-tight">
                How we compare to traditional agencies and in-house teams.
              </h2>
            </div>

            {/* Pill-Row Comparison Table */}
            <div className="space-y-3 pt-2">
              {/* Header Row */}
              <div className="grid grid-cols-12 print-grid-12 print:grid-cols-12 gap-3 px-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-700">
                <div className="col-span-6 sm:col-span-6 print-col-6 print:col-span-6">Key Metric</div>
                <div className="col-span-3 sm:col-span-3 print-col-3 print:col-span-3 text-center">Industry Average</div>
                <div className="col-span-3 sm:col-span-3 print-col-3 print:col-span-3 text-center brand-text">With Demandive B2B</div>
              </div>

              {/* Row 1 */}
              <div className="grid grid-cols-12 print-grid-12 print:grid-cols-12 gap-3 items-center">
                <div className="col-span-6 sm:col-span-6 print-col-6 print:col-span-6 bg-slate-100 text-slate-800 rounded-md px-5 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wide shadow-sm">
                  Return on Investment (ROI)
                </div>
                <div className="col-span-3 sm:col-span-3 print-col-3 print:col-span-3 bg-slate-100 text-slate-700 rounded-md py-3 text-center text-xs sm:text-sm font-mono font-semibold">
                  ~200% (2:1)
                </div>
                <div className="col-span-3 sm:col-span-3 print-col-3 print:col-span-3 brand-tint-bg brand-text border border-slate-200 rounded-md py-3 text-center text-xs sm:text-sm font-mono font-black shadow-sm">
                  300–400% (3–4:1)
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-12 print-grid-12 print:grid-cols-12 gap-3 items-center">
                <div className="col-span-6 sm:col-span-6 print-col-6 print:col-span-6 bg-slate-100 text-slate-800 rounded-md px-5 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wide shadow-sm">
                  Lead-to-Meeting Rate
                </div>
                <div className="col-span-3 sm:col-span-3 print-col-3 print:col-span-3 bg-slate-100 text-slate-700 rounded-md py-3 text-center text-xs sm:text-sm font-mono font-semibold">
                  15%
                </div>
                <div className="col-span-3 sm:col-span-3 print-col-3 print:col-span-3 brand-tint-bg brand-text border border-slate-200 rounded-md py-3 text-center text-xs sm:text-sm font-mono font-black shadow-sm">
                  30%+
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-12 print-grid-12 print:grid-cols-12 gap-3 items-center">
                <div className="col-span-6 sm:col-span-6 print-col-6 print:col-span-6 bg-slate-100 text-slate-800 rounded-md px-5 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wide shadow-sm">
                  Meeting-to-Deal Conversion
                </div>
                <div className="col-span-3 sm:col-span-3 print-col-3 print:col-span-3 bg-slate-100 text-slate-700 rounded-md py-3 text-center text-xs sm:text-sm font-mono font-semibold">
                  8%
                </div>
                <div className="col-span-3 sm:col-span-3 print-col-3 print:col-span-3 brand-tint-bg brand-text border border-slate-200 rounded-md py-3 text-center text-xs sm:text-sm font-mono font-black shadow-sm">
                  15%+
                </div>
              </div>

              {/* Row 4 */}
              <div className="grid grid-cols-12 print-grid-12 print:grid-cols-12 gap-3 items-center">
                <div className="col-span-6 sm:col-span-6 print-col-6 print:col-span-6 bg-slate-100 text-slate-800 rounded-md px-5 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wide shadow-sm">
                  No-Show / Cancellation Rate
                </div>
                <div className="col-span-3 sm:col-span-3 print-col-3 print:col-span-3 bg-slate-100 text-slate-700 rounded-md py-3 text-center text-xs sm:text-sm font-mono font-semibold">
                  28%
                </div>
                <div className="col-span-3 sm:col-span-3 print-col-3 print:col-span-3 brand-tint-bg brand-text border border-slate-200 rounded-md py-3 text-center text-xs sm:text-sm font-mono font-black shadow-sm">
                  &lt;10%
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            <span className="font-semibold text-slate-700">Proven Benchmarks</span>
            <span className="font-semibold brand-text">Performance Standards</span>
          </footer>
        </article>


        {/* =========================================================
            SLIDE 06: 11-STEP PROCESS (PILL-SHAPED STEP CARDS) (NO LOGO)
           ========================================================= */}
        <article className="magazine-slide bg-[#FFFFFF] text-[#0F172A] rounded-md border border-slate-200 shadow-sm p-6 sm:p-10 md:p-12 md:aspect-[16/9] flex flex-col justify-between relative overflow-hidden">
          {/* Top Bar */}
          <header className="flex items-center justify-between border-b border-slate-200 pb-3">
            <span className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-slate-700">
              06 / HOW IT WORKS
            </span>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-slate-500">
              <span className="px-2 py-0.5 rounded brand-tint-bg font-semibold brand-text border border-slate-200">
                PAGE 06
              </span>
            </div>
          </header>

          {/* Body */}
          <div className="my-auto py-2 space-y-4">
            {/* Headline */}
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] brand-text font-semibold block mb-1">
                Simple Workflow
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-[2rem] print:text-2xl font-black uppercase brand-text leading-tight tracking-tight">
                Our simple 11-step process to book qualified meetings.
              </h2>
              <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mt-1 font-mono">
                11 Steps
              </p>
            </div>

            {/* 11 Steps Grid with Circle Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 print-grid-3 print:grid-cols-3 gap-3 print:gap-2.5 pt-2">
              {[
                { num: '01', text: 'Understand your business and target buyers' },
                { num: '02', text: 'Write and approve custom call & email scripts' },
                { num: '03', text: 'Build a verified list of decision-makers' },
                { num: '04', text: 'Start outreach via phone, email & social' },
                { num: '05', text: 'Connect and start conversations with prospects' },
                { num: '06', text: 'Share your value proposition and ask key questions' },
                { num: '07', text: 'Confirm prospect details and book the meeting' },
                { num: '08', text: 'Check lead quality with our internal review team' },
                { num: '09', text: 'Send meeting details and calendar invite to you' },
                { num: '10', text: 'Send reminders to make sure prospects show up' },
                { num: '11', text: 'Introduce both parties live on the call' },
              ].map((step) => (
                <div
                  key={step.num}
                  className="bg-slate-50 hover:bg-slate-100 transition-colors rounded-md px-4 py-2.5 print:px-3 print:py-1.5 border border-slate-200 flex items-center gap-3 shadow-xs"
                >
                  <div className="w-7 h-7 print:w-6 print:h-6 rounded-full brand-bg text-white font-mono font-semibold text-[11px] print:text-[9px] flex items-center justify-center shrink-0 shadow-sm">
                    {step.num}
                  </div>
                  <p className="text-[11px] sm:text-xs print:text-[10px] text-slate-800 font-medium leading-snug truncate pr-2" title={step.text}>
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <footer className="flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            <span className="font-semibold text-slate-700">Quality Check Every Step</span>
            <span className="font-semibold brand-text">11-Step Process</span>
          </footer>
        </article>


        {/* =========================================================
            SLIDE 07: SCALE & RESULTS (CONNECTED STATS + INDUSTRIES) (NO LOGO)
           ========================================================= */}
        <article className="magazine-slide bg-[#FFFFFF] text-[#0F172A] rounded-md border border-slate-200 shadow-sm p-6 sm:p-10 md:p-12 md:aspect-[16/9] flex flex-col justify-between relative overflow-hidden">
          {/* Top Bar */}
          <header className="flex items-center justify-between border-b border-slate-200 pb-3">
            <span className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-slate-700">
              07 / OUR NUMBERS
            </span>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-slate-500">
              <span className="px-2 py-0.5 rounded brand-tint-bg font-semibold brand-text border border-slate-200">
                PAGE 07
              </span>
            </div>
          </header>

          {/* Body */}
          <div className="my-auto py-2 space-y-4">
            {/* Headline */}
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] brand-text font-semibold block mb-1">
                Proven Scale
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-[2rem] print:text-2xl font-black uppercase brand-text leading-tight tracking-tight">
                Trusted by fast-growing B2B companies worldwide.
              </h2>
            </div>

            {/* 4 Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 print-grid-4 print:grid-cols-4 gap-4 print:gap-3 pt-2">
              {/* Stat 1 */}
              <div className="bg-gradient-to-br from-slate-50 to-slate-100/60 rounded-md p-4 sm:p-5 print:p-3 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl sm:text-3xl print:text-2xl font-black font-mono text-slate-800">+1,700</span>
                  <div className="w-8 h-8 rounded-md brand-bg text-white flex items-center justify-center shadow-xs">
                    <Calendar className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Meetings Booked Monthly
                </div>
              </div>

              {/* Stat 2 */}
              <div className="bg-gradient-to-br from-slate-50 to-slate-100/60 rounded-md p-4 sm:p-5 print:p-3 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl sm:text-3xl print:text-2xl font-black font-mono text-slate-800">+900</span>
                  <div className="w-8 h-8 rounded-md brand-bg text-white flex items-center justify-center shadow-xs">
                    <Users className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Decision-Maker Talks Daily
                </div>
              </div>

              {/* Stat 3 */}
              <div className="bg-gradient-to-br from-slate-50 to-slate-100/60 rounded-md p-4 sm:p-5 print:p-3 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl sm:text-3xl print:text-2xl font-black font-mono text-slate-800">+99.9%</span>
                  <div className="w-8 h-8 rounded-md brand-bg text-white flex items-center justify-center shadow-xs">
                    <Target className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Target Customer Accuracy
                </div>
              </div>

              {/* Stat 4 */}
              <div className="bg-gradient-to-br from-slate-50 to-slate-100/60 rounded-md p-4 sm:p-5 print:p-3 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl sm:text-3xl print:text-2xl font-black font-mono brand-text">39%</span>
                  <div className="w-8 h-8 rounded-md brand-bg text-white flex items-center justify-center shadow-xs">
                    <TrendingDown className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Lower Acquisition Cost
                </div>
              </div>
            </div>

            {/* Industries Banner */}
            <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase tracking-widest text-slate-600 font-semibold">
              <span className="px-3 py-1 bg-slate-100 rounded-md">SOFTWARE & SAAS</span>
              <span className="px-3 py-1 bg-slate-100 rounded-md">CYBERSECURITY</span>
              <span className="px-3 py-1 bg-slate-100 rounded-md">FINTECH</span>
              <span className="px-3 py-1 bg-slate-100 rounded-md">CLOUD SOLUTIONS</span>
              <span className="px-3 py-1 bg-slate-100 rounded-md">MEDTECH & AI</span>
            </div>
          </div>

          {/* Footer */}
          <footer className="flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            <span className="font-semibold text-slate-700">Global Pipeline Growth</span>
            <span className="font-semibold brand-text">Worldwide Reach</span>
          </footer>
        </article>


        {/* =========================================================
            SLIDE 08: THREE CORE PILLARS / SUMMARY (NO LOGO)
           ========================================================= */}
        <article className="magazine-slide bg-[#FFFFFF] text-[#0F172A] rounded-md border border-slate-200 shadow-sm p-6 sm:p-10 md:p-12 md:aspect-[16/9] flex flex-col justify-between relative overflow-hidden">
          {/* Top Bar */}
          <header className="flex items-center justify-between border-b border-slate-200 pb-3">
            <span className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-slate-700">
              08 / WHY PARTNER WITH US
            </span>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-slate-500">
              <span className="px-2 py-0.5 rounded brand-tint-bg font-semibold brand-text border border-slate-200">
                PAGE 08
              </span>
            </div>
          </header>

          {/* Body */}
          <div className="my-auto py-2 space-y-6">
            {/* Headline */}
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] brand-text font-semibold block mb-1">
                Core Value
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-[2.1rem] print:text-2xl font-black uppercase brand-text leading-tight tracking-tight">
                Three simple reasons companies choose Demandive B2B.
              </h2>
            </div>

            {/* 3 Core Cards with Tab Numbers */}
            <div className="grid grid-cols-1 md:grid-cols-3 print-grid-3 print:grid-cols-3 gap-4 print:gap-4 pt-2">
              {/* Pillar 1 */}
              <div className="flex flex-col items-center">
                <div className="w-full bg-[#FFFFFF] rounded-md p-6 print:p-4 border border-slate-200 shadow-sm flex flex-col justify-between min-h-[170px] print:min-h-[140px]">
                  <h3 className="text-sm sm:text-base font-black text-slate-800 text-center uppercase tracking-wider mb-2">
                    Real Decision-Makers
                  </h3>
                  <p className="text-xs text-slate-600 text-center font-normal leading-relaxed">
                    We connect you directly with VPs, Directors, and C-level executives who actually have the budget and power to buy.
                  </p>
                </div>
                {/* Numbered Tab */}
                <div className="w-24 h-8 brand-bg rounded-b-md flex items-center justify-center font-mono font-black text-sm text-white shadow-sm -mt-1">
                  01
                </div>
              </div>

              {/* Pillar 2 */}
              <div className="flex flex-col items-center">
                <div className="w-full bg-[#FFFFFF] rounded-md p-6 print:p-4 border border-slate-200 shadow-sm flex flex-col justify-between min-h-[170px] print:min-h-[140px]">
                  <h3 className="text-sm sm:text-base font-black text-slate-800 text-center uppercase tracking-wider mb-2">
                    Zero Upfront Risk
                  </h3>
                  <p className="text-xs text-slate-600 text-center font-normal leading-relaxed">
                    You only pay when a qualified meeting takes place. No expensive retainers, no wasted spend.
                  </p>
                </div>
                {/* Numbered Tab */}
                <div className="w-24 h-8 brand-bg rounded-b-md flex items-center justify-center font-mono font-black text-sm text-white shadow-sm -mt-1">
                  02
                </div>
              </div>

              {/* Pillar 3 */}
              <div className="flex flex-col items-center">
                <div className="w-full bg-[#FFFFFF] rounded-md p-6 print:p-4 border border-slate-200 shadow-sm flex flex-col justify-between min-h-[170px] print:min-h-[140px]">
                  <h3 className="text-sm sm:text-base font-black text-slate-800 text-center uppercase tracking-wider mb-2">
                    Quality Over Quantity
                  </h3>
                  <p className="text-xs text-slate-600 text-center font-normal leading-relaxed">
                    Every prospect is vetted to ensure they are relevant, interested, and ready for a serious sales conversation.
                  </p>
                </div>
                {/* Numbered Tab */}
                <div className="w-24 h-8 brand-bg rounded-b-md flex items-center justify-center font-mono font-black text-sm text-white shadow-sm -mt-1">
                  03
                </div>
              </div>
            </div>

            {/* Central Closing Question */}
            <div className="pt-2 text-center">
              <p className="text-base sm:text-lg md:text-xl print:text-base font-serif font-semibold italic brand-text max-w-3xl mx-auto leading-relaxed">
                “Why pay for empty calendars when you can invest in real conversations that grow your business?”
              </p>
            </div>
          </div>

          {/* Footer */}
          <footer className="flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            <span className="font-semibold text-slate-700">Built for Results</span>
            <span className="font-semibold brand-text">Demandive B2B</span>
          </footer>
        </article>

      </main>
    </div>
  )
}
