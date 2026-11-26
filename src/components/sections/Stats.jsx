import { useFeature } from '../../context/SiteContext.jsx'

const STATS = [
  { n: '20x', l: 'Qualified opportunities sourced' },
  { n: '50%', l: 'Average ROI on full-funnel programs' },
  { n: '92%', l: 'Lower CAC vs. traditional agencies' },
  { n: '90%', l: 'Data accuracy on verified contacts' },
]

const RESULTS = [
  { n: '500+', l: 'Qualified meetings booked' },
  { n: '25+', l: 'Outbound campaigns launched' },
  { n: '4', l: 'Global continents covered' },
  { n: '90%', l: 'Client renewal & retention' },
]

export default function Stats() {
  const show = useFeature('showStats')
  if (!show) return null

  return (
    <section className="pb-12 md:pb-16 bg-white">
      <div className="container-app space-y-10">

        {/* Main Grayish Card Container */}
        <div className="rounded-[28px] md:rounded-[32px] bg-gray-100 p-7 sm:p-10 md:p-12">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-12 items-center">

            {/* Left Column: Text Content */}
            <div className="xl:col-span-7 space-y-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                RELIABLE PERFORMANCE AT SCALE
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-slate-800 leading-[1.12]">
                Measurable Outbound Pipeline Outcomes
              </h2>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Our platform combines precision data, advanced AI, and expert outbound strategies to deliver predictable pipeline growth. We help you scale your sales motions with higher efficiency and lower costs.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {['Data Accuracy', 'AI-Powered', 'Revenue Growth', 'Lower CAC'].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white border border-slate-200/90 text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: Compact Stat Cards Stack */}
            <div className="xl:col-span-5 flex flex-col gap-3">
              {STATS.map((s, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center justify-center text-center bg-emerald-700/80 px-5 py-4 rounded-[20px] md:rounded-[24px] shadow-sm"
                >
                  <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-none">
                    {s.n}
                  </div>
                  <div className="mt-1.5 text-xs sm:text-sm font-medium text-emerald-100 leading-snug max-w-xs">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Cumulative Delivery Milestones Strip */}
        <div>
          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-slate-800 leading-[1.12] py-6">
            Cumulative Delivery Milestones
          </h2>
          <div className="rounded-[24px] md:rounded-[28px] bg-emerald-700/80 p-6 sm:p-8 md:p-10">
            {/* <div className="text-xs font-semibold uppercase tracking-wider text-emerald-100 mb-6 text-center md:text-left">
              Cumulative Delivery Milestones
            </div> */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {RESULTS.map((s, i) => (
                <div
                  key={i}
                  className={`text-center md:text-left md:px-5 ${i > 0 ? 'md:border-l md:border-slate-200/90' : ''
                    }`}
                >
                  <div className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                    {s.n}
                  </div>
                  <div className="mt-1.5 text-xs sm:text-base font-medium text-emerald-100">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}



// import { useFeature } from '../../context/SiteContext.jsx'

// const STATS = [
//   { n: '20x', l: 'Qualified opportunities sourced' },
//   { n: '50%', l: 'Average ROI on full-funnel programs' },
//   { n: '92%', l: 'Lower CAC vs. traditional agencies' },
//   { n: '90%', l: 'Data accuracy on verified contacts' },
// ]

// const RESULTS = [
//   { n: '500+', l: 'Qualified meetings booked' },
//   { n: '25+', l: 'Outbound campaigns launched' },
//   { n: '4', l: 'Global continents covered' },
//   { n: '90%', l: 'Client renewal & retention' },
// ]

// export default function Stats() {
//   const show = useFeature('showStats')
//   if (!show) return null

//   return (
//     <section className="py-16 md:py-20 bg-white">
//       <div className="container-app space-y-10">

//         {/* Highlight Banner (Nebius "Reliable performance at scale") */}
//         <div className="rounded-[28px] border border-brand-200/80 bg-gradient-to-r from-brand-50 via-emerald-50/60 to-brand-50/30 p-8 md:p-12 shadow-sm">
//           <div className="text-center max-w-2xl mx-auto mb-10">
//             <span className="chip-brand">Reliable Performance At Scale</span>
//             <h3 className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight text-slate-800">
//               Measurable Outbound Pipeline Outcomes
//             </h3>
//           </div>

//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
//             {STATS.map((s, i) => (
//               <div
//                 key={i}
//                 className="text-center bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/60 shadow-sm"
//               >
//                 <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-800 brand-text">
//                   {s.n}
//                 </div>
//                 <div className="mt-2 text-xs sm:text-sm font-medium text-slate-600 leading-snug">
//                   {s.l}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Results Delivered Strip */}
//         <div className="rounded-[24px] border border-slate-200/90 bg-slate-50/60 p-6 md:p-8">
//           <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-6 text-center md:text-left">
//             Cumulative Delivery Milestones
//           </div>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             {RESULTS.map((s, i) => (
//               <div
//                 key={i}
//                 className={`text-center md:text-left md:px-4 ${i > 0 ? 'md:border-l border-slate-200' : ''}`}
//               >
//                 <div className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-800">
//                   {s.n}
//                 </div>
//                 <div className="mt-1 text-xs md:text-sm text-slate-600">
//                   {s.l}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//       </div>
//     </section>
//   )
// }
