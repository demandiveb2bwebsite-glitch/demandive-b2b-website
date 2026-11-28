import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Target, Megaphone, CalendarCheck, ShieldCheck,
  TrendingUp, Sparkles, FileText, ArrowRight, Layers
} from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { subscribePublishedServices } from '../../firebase/services.js'

const CORE_SERVICES = [
  { slug: 'lead-generation', Icon: Target, name: 'Lead Generation', desc: 'Verified, opt-in B2B contacts sourced and warmed for your sales team.' },
  { slug: 'demand-generation', Icon: Megaphone, name: 'Demand Generation', desc: 'Full-funnel demand programs built around your buyers and buying committee.' },
  { slug: 'appointment-generation', Icon: CalendarCheck, name: 'Appointment Generation', desc: 'Booked meetings on your AEs’ calendars with 80%+ show-up rates.' },
  { slug: 'bant', Icon: ShieldCheck, name: 'BANT-Qualified Leads', desc: 'Phone-verified leads with documented budget, authority, need and timing.' },
  { slug: 'mql', Icon: TrendingUp, name: 'MQL Programs', desc: 'Marketing-qualified leads, scored and nurtured into sales-ready opportunities.' },
  { slug: 'sql', Icon: Sparkles, name: 'SQL Programs', desc: 'Sales-qualified leads, surfaced from intent signals and ready for outreach.' },
  { slug: 'content-syndication', Icon: FileText, name: 'Content Syndication', desc: 'Distribute your whitepapers and assets across publishers your buyers read.' },
]

export default function ServicesGrid() {
  const [customServices, setCustomServices] = useState([])

  useEffect(() => {
    const unsubscribe = subscribePublishedServices((rows) => {
      setCustomServices(rows || [])
    })
    return () => {
      unsubscribe()
    }
  }, [])

  return (
    <section className="section bg-slate-50/70 border-y border-slate-100">
      <div className="container-app">
        <SectionHeading
          eyebrow="What we offer"
          title="B2B appointment & pipeline generation services"
          subtitle="Run each engagement on its own, or combine them into a predictable outbound sales engine. Every service is built to deliver qualified sales conversations."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Render Core Hardcoded Services */}
          {CORE_SERVICES.map(({ slug, Icon, name, desc }) => (
            <Link
              key={slug}
              to={`/services/${slug}`}
              className="group flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/70 shadow-[0_8px_28px_-8px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_34px_-10px_rgba(15,23,42,0.1)] hover:border-slate-300/80 transition-all"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-brand-950 text-white flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  <Icon size={18} strokeWidth={2} />
                </div>
                <h3 className="text-base md:text-[16px] font-semibold tracking-tight text-slate-800 group-hover:brand-text transition-colors">
                  {name}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold uppercase tracking-wider brand-text">
                <span>Explore program</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}

          {/* Render Admin Custom Services Dynamically */}
          {customServices.map((svc) => (
            <Link
              key={svc.id}
              to={`/solutions/${svc.slug}`}
              className="group flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-white border border-dashed border-slate-300 shadow-[0_8px_28px_-8px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_34px_-10px_rgba(15,23,42,0.1)] hover:border-slate-400 transition-all"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-brand-950 text-white flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  <Layers size={18} strokeWidth={2} />
                </div>
                <h3 className="text-base md:text-[16px] font-semibold tracking-tight text-slate-800 group-hover:brand-text transition-colors">
                  {svc.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {svc.tagline || (svc.intro && svc.intro[0]) || 'Custom specialized engagement campaign.'}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider brand-text">
                  <span>View custom program</span>
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                </div>
                {/* <span className="inline-flex items-center gap-1.5 text-sm font-medium brand-text">
                  View Custom Solution <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </span> */}
              </div>
            </Link>
          ))}

          {/* Custom CTA card */}
          <Link
            to="/contact"
            className="group flex flex-col justify-between p-4 sm:p-5 rounded-2xl brand-tint-bg border border-brand-200/70 shadow-[0_8px_28px_-8px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_34px_-10px_rgba(15,23,42,0.1)] transition-all"
          >
            <div>
              <div className="w-10 h-10 rounded-full bg-brand-950 text-white flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                <ArrowRight size={18} strokeWidth={2} />
              </div>
              <h3 className="text-base md:text-[16px] font-semibold tracking-tight text-slate-800">
                Need something custom?
              </h3>
              <p className="mt-2.5 text-sm text-slate-700 leading-relaxed">
                We build tailored programs for niche ICPs, vertical-specific campaigns, and unique go-to-market motions. Get a free 30-minute consultation.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-brand-200/50">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold brand-text">
                Talk to us <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}






// import { useEffect, useState } from 'react'
// import { Link } from 'react-router-dom'
// import {
//   Target, Megaphone, CalendarCheck, ShieldCheck,
//   TrendingUp, Sparkles, FileText, ArrowRight, Layers
// } from 'lucide-react'
// import SectionHeading from '../ui/SectionHeading.jsx'
// import { getPublishedServices } from '../../firebase/services.js'

// const CORE_SERVICES = [
//   { slug: 'lead-generation', Icon: Target, name: 'Lead Generation', desc: 'Verified, opt-in B2B contacts sourced and warmed for your sales team.' },
//   { slug: 'demand-generation', Icon: Megaphone, name: 'Demand Generation', desc: 'Full-funnel demand programs built around your buyers and buying committee.' },
//   { slug: 'appointment-generation', Icon: CalendarCheck, name: 'Appointment Generation', desc: 'Booked meetings on your AEs’ calendars with 80%+ show-up rates.' },
//   { slug: 'bant', Icon: ShieldCheck, name: 'BANT-Qualified Leads', desc: 'Phone-verified leads with documented budget, authority, need and timing.' },
//   { slug: 'mql', Icon: TrendingUp, name: 'MQL Programs', desc: 'Marketing-qualified leads, scored and nurtured into sales-ready opportunities.' },
//   { slug: 'sql', Icon: Sparkles, name: 'SQL Programs', desc: 'Sales-qualified leads, surfaced from intent signals and ready for outreach.' },
//   { slug: 'content-syndication', Icon: FileText, name: 'Content Syndication', desc: 'Distribute your whitepapers and assets across publishers your buyers read.' },
// ]

// export default function ServicesGrid() {
//   const [customServices, setCustomServices] = useState([])

//   useEffect(() => {
//     let alive = true
//     getPublishedServices()
//       .then((rows) => {
//         if (alive) setCustomServices(rows || [])
//       })
//       .catch((err) => console.error("Error loading custom services:", err))
//     return () => { alive = false }
//   }, [])

//   return (
//     <section className="section bg-slate-50/60 border-y border-slate-100">
//       <div className="container-app">
//         <SectionHeading
//           eyebrow="What we offer"
//           title="B2B appointment & pipeline generation services"
//           subtitle="Run each engagement on its own, or combine them into a predictable outbound sales engine. Every service is built to deliver qualified sales conversations."
//         />

//         <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {/* Render Core Hardcoded Services */}
//           {CORE_SERVICES.map(({ slug, Icon, name, desc }) => (
//             <Link
//               key={slug}
//               to={`/services/${slug}`}
//               className="card card-hover group flex flex-col p-7 rounded-[22px] border border-slate-200/90 bg-white"
//             >
//               <div className="flex items-center justify-between mb-5">
//                 <span className="icon-badge w-12 h-12 rounded-2xl group-hover:scale-105 transition-transform">
//                   <Icon size={22} />
//                 </span>
//                 <span className="w-8 h-8 rounded-full bg-slate-50 border border-slate-200/60 flex items-center justify-center text-slate-400 group-hover:text-slate-800 group-hover:bg-slate-100 transition-colors">
//                   <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
//                 </span>
//               </div>
//               <h3 className="text-lg font-semibold text-slate-800 group-hover:brand-text transition-colors">
//                 {name}
//               </h3>
//               <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
//                 {desc}
//               </p>
//               <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider brand-text">
//                 Explore program <ArrowRight size={13} />
//               </div>
//             </Link>
//           ))}

//           {/* Render Admin Custom Services Dynamically */}
//           {customServices.map((svc) => (
//             <Link
//               key={svc.id}
//               to={`/solutions/${svc.slug}`}
//               className="card card-hover group flex flex-col p-7 rounded-[22px] border-dashed border-slate-300 bg-white"
//             >
//               <div className="flex items-center justify-between mb-5">
//                 <span className="icon-badge w-12 h-12 rounded-2xl group-hover:scale-105 transition-transform">
//                   <Layers size={22} />
//                 </span>
//                 <span className="w-8 h-8 rounded-full bg-slate-50 border border-slate-200/60 flex items-center justify-center text-slate-400 group-hover:text-slate-800 group-hover:bg-slate-100 transition-colors">
//                   <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
//                 </span>
//               </div>
//               <h3 className="text-lg font-semibold text-slate-800 group-hover:brand-text transition-colors">
//                 {svc.title}
//               </h3>
//               <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3 flex-1">
//                 {svc.tagline || (svc.intro && svc.intro[0]) || 'Custom specialized engagement campaign.'}
//               </p>
//               <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider brand-text">
//                 View custom program <ArrowRight size={13} />
//               </div>
//               <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium brand-text">
//                 View Custom Solution <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
//               </span>
//             </Link>
//           ))}

//           {/* Custom CTA card */}
//           <Link
//             to="/contact"
//             className="card card-hover group flex flex-col brand-tint-bg border-brand-100"
//           >
//             <span className="icon-badge mb-4 bg-white">
//               <ArrowRight size={20} />
//             </span>
//             <h3 className="text-lg font-semibold text-slate-800">
//               Need something custom?
//             </h3>
//             <p className="mt-2 text-sm text-slate-700 leading-relaxed flex-1">
//               We build tailored programs for niche ICPs, vertical-specific campaigns, and unique go-to-market motions. Get a free 30-minute consultation.
//             </p>
//             <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium brand-text">
//               Talk to us <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
//             </span>
//           </Link>
//         </div>
//       </div>
//     </section>
//   )
// }






// import { Link } from 'react-router-dom'
// import {
//   Target, Megaphone, CalendarCheck, ShieldCheck,
//   TrendingUp, Sparkles, FileText, ArrowRight,
// } from 'lucide-react'
// import SectionHeading from '../ui/SectionHeading.jsx'

// const SERVICES = [
//   { slug: 'lead-generation',         Icon: Target,         name: 'Lead Generation',         desc: 'Verified, opt-in B2B contacts sourced and warmed for your sales team.' },
//   { slug: 'demand-generation',       Icon: Megaphone,      name: 'Demand Generation',       desc: 'Full-funnel demand programs built around your buyers and buying committee.' },
//   { slug: 'appointment-generation',  Icon: CalendarCheck,  name: 'Appointment Generation',  desc: 'Booked meetings on your AEs\u2019 calendars with 80%+ show-up rates.' },
//   { slug: 'bant',                    Icon: ShieldCheck,    name: 'BANT-Qualified Leads',    desc: 'Phone-verified leads with documented budget, authority, need and timing.' },
//   { slug: 'mql',                     Icon: TrendingUp,     name: 'MQL Programs',            desc: 'Marketing-qualified leads, scored and nurtured into sales-ready opportunities.' },
//   { slug: 'sql',                     Icon: Sparkles,       name: 'SQL Programs',            desc: 'Sales-qualified leads, surfaced from intent signals and ready for outreach.' },
//   { slug: 'content-syndication',     Icon: FileText,       name: 'Content Syndication',     desc: 'Distribute your whitepapers and assets across publishers your buyers read.' },
// ]

// export default function ServicesGrid() {
//   return (
//     <section className="section bg-slate-50/60 border-y border-slate-100">
//       <div className="container-app">
//         <SectionHeading
//           eyebrow="What we offer"
//           title="A complete set of B2B demand services"
//           subtitle="Run each engagement on its own, or combine two or three into an end-to-end demand engine. Every service is built to deliver measurable pipeline impact."
//         />

//         <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {SERVICES.map(({ slug, Icon, name, desc }) => (
//             <Link
//               key={slug}
//               to={`/services/${slug}`}
//               className="card card-hover group flex flex-col"
//             >
//               <span className="icon-badge mb-4">
//                 <Icon size={20} />
//               </span>
//               <h3 className="text-lg font-semibold text-slate-800 group-hover:brand-text transition-colors">
//                 {name}
//               </h3>
//               <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
//                 {desc}
//               </p>
//               <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium brand-text">
//                 Learn more <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
//               </span>
//             </Link>
//           ))}

//           {/* Custom CTA card */}
//           <Link
//             to="/contact"
//             className="card card-hover group flex flex-col brand-tint-bg border-brand-100"
//           >
//             <span className="icon-badge mb-4 bg-white">
//               <ArrowRight size={20} />
//             </span>
//             <h3 className="text-lg font-semibold text-slate-800">
//               Need something custom?
//             </h3>
//             <p className="mt-2 text-sm text-slate-700 leading-relaxed flex-1">
//               We build tailored programs for niche ICPs, vertical-specific campaigns, and unique go-to-market motions. Get a free 30-minute consultation.
//             </p>
//             <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium brand-text">
//               Talk to us <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
//             </span>
//           </Link>
//         </div>
//       </div>
//     </section>
//   )
// }
