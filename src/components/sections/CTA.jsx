import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

export default function CTA() {
  return (
    <section className="section py-16 md:py-24">
      <div className="container-app">
        <div className="relative rounded-[28px] md:rounded-[36px] overflow-hidden bg-emerald-950/80 text-white p-8 sm:p-12 md:p-16 shadow-nebius-hover">

          {/* 1. Background Image Layer */}
          <img
            src="https://i.pinimg.com/1200x/d0/1d/3d/d01d3dfaedbd6f2ea275eda1afbad6e9.jpg" // Replace with your image path (e.g., your dark emerald ribbon wave image)
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-55 pointer-events-none"
          />

          {/* 2. Emerald Gradient Overlay (keeps white text readable while showing the right side of the image) */}
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-900/80 to-emerald-900/45 pointer-events-none" />

          <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full brand-bg opacity-35 blur-3xl pointer-events-none" />
          <div className="absolute -left-16 -bottom-16 w-80 h-80 rounded-full bg-emerald-400 opacity-20 blur-3xl pointer-events-none" />

          {/* 3. Foreground Content (z-10 keeps it above all background layers) */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-emerald-950 via-emerald-900/80 to-transparent text-emerald-200 shadow-md mb-6 animate-fade-up pointer-events-auto backdrop-blur-md">
                Start Your Journey
              </div>
              <h2 className="text-h2 font-semibold tracking-tight text-balance leading-tight text-white">
                Ready to build predictable B2B pipeline?
              </h2>
              <p className="mt-4 text-base md:text-lg text-white/85 max-w-2xl leading-relaxed">
                Book a free 30-minute consultation. We'll review your current pipeline, identify the biggest opportunities, and share what a custom outbound engine looks like.
              </p>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-xs sm:text-sm text-white/90">
                {[
                  'Free 30-minute consultation',
                  'Custom proposal in 48 hours',
                  'Zero retainers or lock-in',
                ].map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-300 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5">
              <Link to="/contact" className="btn btn-lg bg-white text-slate-800 hover:bg-slate-100 shadow-md rounded-xl font-medium justify-center">
                Book a meeting <ArrowRight size={16} />
              </Link>
              <a href="mailto:hello@demandive.com" className="btn btn-lg border border-white/30 bg-white/5 backdrop-blur-sm text-white hover:bg-white/15 rounded-xl font-medium justify-center">
                Email us directly
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}







// import { Link } from 'react-router-dom'
// import { ArrowRight, CheckCircle2 } from 'lucide-react'

// export default function CTA() {
//   return (
//     <section className="section py-16 md:py-24">
//       <div className="container-app">
//         <div className="relative rounded-[28px] md:rounded-[36px] overflow-hidden brand-deep-bg text-white p-8 sm:p-12 md:p-16 shadow-nebius-hover">
//           {/* Luminous atmospheric gradient mesh */}
//           <div
//             className="absolute inset-0 opacity-[0.1]"
//             style={{
//               backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
//               backgroundSize: '24px 24px',
//             }}
//           />
//           <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full brand-bg opacity-40 blur-3xl pointer-events-none" />
//           <div className="absolute -left-16 -bottom-16 w-80 h-80 rounded-full bg-emerald-400 opacity-20 blur-3xl pointer-events-none" />

//           <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
//             <div className="lg:col-span-8">
//               <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-white/15 text-white backdrop-blur-md mb-4 border border-white/20">
//                 <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" />
//                 Start Your Journey
//               </span>
//               <h2 className="text-h2 font-semibold tracking-tight text-balance leading-tight text-white">
//                 Ready to build predictable B2B pipeline?
//               </h2>
//               <p className="mt-4 text-base md:text-lg text-white/85 max-w-2xl leading-relaxed">
//                 Book a free 30-minute consultation. We'll review your current pipeline, identify the biggest opportunities, and share what a custom outbound engine looks like.
//               </p>
//               <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-xs sm:text-sm text-white/90">
//                 {[
//                   'Free 30-minute consultation',
//                   'Custom proposal in 48 hours',
//                   'Zero retainers or lock-in',
//                 ].map((b) => (
//                   <li key={b} className="flex items-center gap-2">
//                     <CheckCircle2 size={16} className="text-emerald-300 shrink-0" />
//                     <span>{b}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//             <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5">
//               <Link to="/contact" className="btn btn-lg bg-white text-slate-800 hover:bg-slate-100 shadow-md rounded-xl font-medium justify-center">
//                 Book a meeting <ArrowRight size={16} />
//               </Link>
//               <a href="mailto:hello@demandive.com" className="btn btn-lg border border-white/30 text-white hover:bg-white/15 rounded-xl font-medium justify-center">
//                 Email us directly
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }
