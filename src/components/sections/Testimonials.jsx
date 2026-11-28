import { useEffect, useState } from 'react'
import { Star, Quote } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { subscribeTestimonials } from '../../firebase/services.js'
import { useFeature } from '../../context/SiteContext.jsx'
import { SkeletonCard } from '../ui/PageShimmer.jsx'

const FALLBACK = [
  { id: 'fb-1', quote: 'Demandive B2B took us from noisy outbound to a focused engine. SQL volume is up, sales cycles are shorter, and we own all the data.', name: 'Priya Menon', title: 'VP Demand Generation', company: 'Northstar Cloud' },
  { id: 'fb-2', quote: 'They refused to send anything unqualified in month one. By month three, our pipeline had doubled. That kind of patience is rare in this industry.', name: 'Daniel Ortega', title: 'CMO', company: 'Levermark' },
  { id: 'fb-3', quote: 'Operates like an in-house team  daily standups, shared dashboards, candid feedback. The easiest renewal decision we made all year.', name: 'Mei Chen', title: 'Head of Growth', company: 'Polaris Data' },
]

export default function Testimonials() {
  const show = useFeature('showTestimonials')
  const [items, setItems] = useState(null)

  useEffect(() => {
    const unsubscribe = subscribeTestimonials((rows) => {
      setItems(rows?.length ? rows : FALLBACK)
    })
    return () => {
      unsubscribe()
    }
  }, [])

  if (!show) return null

  return (
    <section className="section bg-white">
      <div className="container-app">
        <SectionHeading
          eyebrow="What clients say"
          title="Loved by B2B marketing and sales leaders"
          subtitle="Engagements that translate into pipeline, repeatable processes, and measurable revenue impact."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items === null ? (
            <><SkeletonCard /><SkeletonCard /><SkeletonCard /></>
          ) : (
            items.slice(0, 6).map((t) => (
              <figure key={t.id} className="card card-hover flex flex-col h-full p-4 sm:p-5 rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white via-white to-slate-50/40">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={15} fill="currentColor" />)}
                  </div>
                  <span className="w-8 h-8 rounded-full bg-brand-50 flex items-center justify-center text-brand-600">
                    <Quote size={15} />
                  </span>
                </div>
                <blockquote className="text-slate-700 leading-relaxed text-sm md:text-[15px] flex-1 font-normal">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-sm font-semibold shadow-sm">
                    {t.name?.charAt(0) || '?'}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-800">{t.name}</div>
                    <div className="text-xs text-slate-500 font-medium">{t.title}{t.company && <>, {t.company}</>}</div>
                  </div>
                </figcaption>
              </figure>
            ))
          )}
        </div>
      </div>
    </section>
  )
}
