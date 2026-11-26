import { useFeature } from '../../context/SiteContext.jsx'

const VERTICALS = [
  'B2B SaaS', 'FinTech', 'Cybersecurity', 'Enterprise Cloud',
  'HR Tech', 'MarTech', 'DevTools', 'Data Platforms',
  'Healthcare IT', 'AI Infrastructure', 'Logistics Tech', 'EdTech',
]

export default function LogoCloud() {
  const show = useFeature('showLogoCloud')
  if (!show) return null

  const items = [...VERTICALS, ...VERTICALS]

  return (
    <section className="bg-white py-12 md:py-16 border-b border-slate-100 overflow-hidden">
      <div className="container-app">
        <div className="text-center mb-8">
          <p className="text-xs uppercase font-semibold tracking-widest text-slate-400">
            Trusted by leaders across 12 high-growth B2B verticals
          </p>
        </div>

        <div className="relative">
          {/* Fade edges */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-white to-transparent" />

          <div className="overflow-hidden py-2">
            <div className="marquee-track inline-flex items-center gap-10">
              {items.map((v, i) => (
                <div key={i} className="flex items-center gap-10 shrink-0">
                  <span className="text-lg md:text-xl font-semibold tracking-tight text-slate-700 hover:text-slate-800 transition-colors">
                    {v}
                  </span>
                  <span
                    className="block h-1.5 w-1.5 rounded-full shrink-0 bg-emerald-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
