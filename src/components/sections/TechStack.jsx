import SectionHeading from '../ui/SectionHeading.jsx'

const STACK = [
  { cat: 'CRM & Pipeline', tools: ['Salesforce', 'HubSpot', 'Pipedrive', 'Zoho CRM'] },
  { cat: 'Sales Engagement & Outbound', tools: ['Apollo', 'Smartlead', 'Instantly', 'Salesloft'] },
  { cat: 'Data & Lead Intelligence', tools: ['LinkedIn Sales Navigator', 'Apollo', 'ZoomInfo', 'Lusha'] },
  { cat: 'Email & Deliverability', tools: ['Google Workspace', 'Microsoft 365', 'Mailgun', 'SendGrid'] },
  { cat: 'Analytics & Reporting', tools: ['Google Analytics 4', 'Looker Studio', 'Databox', 'Mixpanel'] },
]

export default function TechStack() {
  return (
    <section className="section bg-white border-y border-slate-100">
      <div className="container-app">
        <SectionHeading
          eyebrow="Tools & integrations"
          title="We work inside your existing stack"
          subtitle="No tool migrations, no lock-in. We operate inside whatever CRM, MA platform and outreach tools you're already using."
        />

        {/* Outer Grayish Container matching the reference layout */}
        <div className="mt-12 rounded-[28px] md:rounded-[32px] bg-gray-100 p-5 sm:p-8 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {STACK.map((row) => (
              <div
                key={row.cat}
                className="rounded-[20px] md:rounded-[24px] bg-white border border-slate-200/70 p-6 sm:p-7 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base sm:text-lg font-semibold tracking-tight text-slate-800">
                    {row.cat}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {row.tools.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-medium border border-slate-200/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-10 text-center text-sm text-slate-500">
          Don&apos;t see your tools?{' '}
          <a href="/contact" className="brand-text font-semibold hover:underline">
            Send us your stack
          </a>{' '}
          - we&apos;ve yet to find one we can&apos;t work inside.
        </p>
      </div>
    </section>
  )
}






// import SectionHeading from '../ui/SectionHeading.jsx'

// const STACK = [
//   { cat: 'CRM & Pipeline', tools: ['Salesforce', 'HubSpot', 'Pipedrive', 'Zoho CRM'] },
//   { cat: 'Sales Engagement & Outbound', tools: ['Apollo', 'Smartlead', 'Instantly', 'Salesloft'] },
//   { cat: 'Data & Lead Intelligence', tools: ['LinkedIn Sales Navigator', 'Apollo', 'ZoomInfo', 'Lusha'] },
//   { cat: 'Email & Deliverability', tools: ['Google Workspace', 'Microsoft 365', 'Mailgun', 'SendGrid'] },
//   { cat: 'Analytics & Reporting', tools: ['Google Analytics 4', 'Looker Studio', 'Databox', 'Mixpanel'] },
// ]

// export default function TechStack() {
//   return (
//     <section className="section bg-slate-50/60 border-y border-slate-100">
//       <div className="container-app">
//         <SectionHeading
//           eyebrow="Tools & integrations"
//           title="We work inside your existing stack"
//           subtitle="No tool migrations, no lock-in. We operate inside whatever CRM, MA platform and outreach tools you're already using."
//         />

//         <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {STACK.map((row) => (
//             <div key={row.cat} className="card p-7 rounded-[22px] border border-slate-200/90 bg-white">
//               <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
//                 {row.cat}
//               </h3>
//               <div className="mt-4 flex flex-wrap gap-2">
//                 {row.tools.map((t) => (
//                   <span key={t} className="text-xs px-3 py-1 rounded-full bg-slate-100/80 text-slate-700 font-medium border border-slate-200/60 shadow-xs">
//                     {t}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>

//         <p className="mt-10 text-center text-sm text-slate-500">
//           Don't see your tools? <a href="/contact" className="brand-text font-semibold hover:underline">Send us your stack</a> - we've yet to find one we can't work inside.
//         </p>
//       </div>
//     </section>
//   )
// }
