import SectionHeading from '../ui/SectionHeading.jsx'
import { Search, Cog, Play, Award } from 'lucide-react'

const STEPS = [
  {
    n: '01',
    Icon: Search,
    t: 'Discovery & ICP',
    d: 'Two-week deep dive into your sales motion, recent wins/losses and buying committee. We map exactly who you should be reaching.',
    cardClass: 'bg-gray-100/80 border-gray-100/80 hover:border-gray-200',
    numClass: 'text-gray-300 group-hover:text-gray-400/50',
  },
  {
    n: '02',
    Icon: Cog,
    t: 'Engine setup',
    d: 'We build the data pipeline, scoring model, outreach sequences and reporting - all inside your tools, owned by you.',
    cardClass: 'bg-sky-100/75 border-sky-200/70 hover:border-sky-300',
    numClass: 'text-gray-300 group-hover:text-gray-400/50',
  },
  {
    n: '03',
    Icon: Play,
    t: 'Live operations',
    d: 'Daily outbound, weekly cohort reviews, and shared dashboards. We hold ourselves to qualified-meeting targets, not vanity metrics.',
    cardClass: 'bg-indigo-100/70 border-indigo-200/70 hover:border-indigo-300',
    numClass: 'text-gray-300 group-hover:text-gray-400/50',
  },
  {
    n: '04',
    Icon: Award,
    t: 'Handover',
    d: 'At month six, your in-house team owns the engine. Full playbooks, learnings and relationships transferred.',
    cardClass: 'bg-emerald-200/70 border-emerald-200/70 hover:border-emerald-300',
    numClass: 'text-gray-300 group-hover:text-gray-400/50',
  },
]

export default function Process() {
  return (
    <section className="section bg-white">
      <div className="container-app">
        <SectionHeading
          eyebrow="How we work"
          title="A proven 4-step engagement process"
          subtitle="Every engagement follows the same structured workflow — built for transparency, measurable outcomes, and a clean handover at the end."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map(({ n, Icon, t, d, cardClass, numClass }) => (
            <div
              key={n}
              className={`group relative overflow-hidden p-7 sm:p-8 rounded-[28px] transition-colors flex flex-col justify-between min-h-[290px] ${cardClass}`}
            >
              {/* Top content: title + description */}
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-lg font-bold tracking-tight text-slate-900">
                    {t}
                  </h3>
                  <Icon size={18} className="text-slate-700/80 shrink-0" />
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">
                  {d}
                </p>
              </div>

              {/* Bottom-left large step number matching the reference card style */}
              <div className="relative z-10 pt-8 select-none">
                <span className={`block text-5xl sm:text-6xl font-extrabold leading-none tracking-tighter transition-colors ${numClass}`}>
                  {Number(n)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}








// import SectionHeading from '../ui/SectionHeading.jsx'
// import { Search, Cog, Play, Award } from 'lucide-react'

// const STEPS = [
//   {
//     n: '01', Icon: Search, t: 'Discovery & ICP',
//     d: 'Two-week deep dive into your sales motion, recent wins/losses and buying committee. We map exactly who you should be reaching.',
//   },
//   {
//     n: '02', Icon: Cog, t: 'Engine setup',
//     d: 'We build the data pipeline, scoring model, outreach sequences and reporting — all inside your tools, owned by you.',
//   },
//   {
//     n: '03', Icon: Play, t: 'Live operations',
//     d: 'Daily outbound, weekly cohort reviews, and shared dashboards. We hold ourselves to qualified-meeting targets, not vanity metrics.',
//   },
//   {
//     n: '04', Icon: Award, t: 'Handover',
//     d: 'At month six, your in-house team owns the engine. Full playbooks, learnings and relationships transferred.',
//   },
// ]

// export default function Process() {
//   return (
//     <section className="section bg-white">
//       <div className="container-app">
//         <SectionHeading
//           eyebrow="How we work"
//           title="A proven 4-step engagement process"
//           subtitle="Every engagement follows the same structured workflow — built for transparency, measurable outcomes, and a clean handover at the end."
//         />

//         <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//           {STEPS.map(({ n, Icon, t, d }) => (
//             <div
//               key={n}
//               className="relative overflow-hidden p-7 sm:p-8 rounded-[28px] bg-emerald-50/75 border border-emerald-50/50 hover:border-emerald-50/50 transition-colors flex flex-col justify-between min-h-[290px]"
//             >
//               {/* Top content: compact emerald icon badge + title + description */}
//               <div className="relative z-10">
//                 <div className="flex items-center gap-3 mb-2">
//                   {/* <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/90 border border-emerald-200/80 text-emerald-700 shadow-2xs">
//                     <Icon size={18} />
//                   </div> */}
//                   <h3 className="text-lg font-semibold tracking-tight text-slate-800">
//                     {t}
//                   </h3>
//                 </div>

//                 <p className="text-sm text-slate-700 leading-relaxed">
//                   {d}
//                 </p>
//               </div>

//               {/* Bottom-left large step number matching the reference card style */}
//               <div className="relative z-10 pt-4 select-none">
//                 <span className="block text-5xl sm:text-6xl font-extrabold leading-none tracking-tighter text-emerald-600/20 group-hover:text-emerald-600/30 transition-colors">
//                   {Number(n)}
//                 </span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }








// import SectionHeading from '../ui/SectionHeading.jsx'
// import { Search, Cog, Play, Award } from 'lucide-react'

// const STEPS = [
//   {
//     n: '01', Icon: Search, t: 'Discovery & ICP',
//     d: 'Two-week deep dive into your sales motion, recent wins/losses and buying committee. We map exactly who you should be reaching.',
//   },
//   {
//     n: '02', Icon: Cog, t: 'Engine setup',
//     d: 'We build the data pipeline, scoring model, outreach sequences and reporting — all inside your tools, owned by you.',
//   },
//   {
//     n: '03', Icon: Play, t: 'Live operations',
//     d: 'Daily outbound, weekly cohort reviews, and shared dashboards. We hold ourselves to qualified-meeting targets, not vanity metrics.',
//   },
//   {
//     n: '04', Icon: Award, t: 'Handover',
//     d: 'At month six, your in-house team owns the engine. Full playbooks, learnings and relationships transferred.',
//   },
// ]

// export default function Process() {
//   return (
//     <section className="section bg-white">
//       <div className="container-app">
//         <SectionHeading
//           eyebrow="How we work"
//           title="A proven 4-step engagement process"
//           subtitle="Every engagement follows the same structured workflow — built for transparency, measurable outcomes, and a clean handover at the end."
//         />

//         <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//           {STEPS.map(({ n, Icon, t, d }) => (
//             <div key={n} className="card card-hover p-7 rounded-[24px] border border-slate-200/90 bg-white flex flex-col justify-between">
//               <div>
//                 <div className="flex items-center justify-between mb-5">
//                   <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-50 border border-brand-200/60 text-brand-700">
//                     <Icon size={22} />
//                   </div>
//                   <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
//                     Step {n}
//                   </span>
//                 </div>
//                 <h3 className="text-lg font-semibold text-slate-800">{t}</h3>
//                 <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{d}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }
