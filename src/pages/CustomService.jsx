import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { subscribeServiceBySlug } from '../firebase/services.js'
import ServiceTemplate from '../components/sections/ServiceTemplate.jsx'
import PageShimmer from '../components/ui/PageShimmer.jsx'
import NotFound from './NotFound.jsx'

export default function CustomService() {
  const { slug } = useParams()
  const [state, setState] = useState('loading')
  const [service, setService] = useState(null)

  useEffect(() => {
    setState('loading')
    const unsubscribe = subscribeServiceBySlug(slug, (row) => {
      if (!row) {
        setState('missing')
      } else {
        setService(row)
        setState('found')
      }
    })
    return () => {
      unsubscribe()
    }
  }, [slug])

  if (state === 'loading') return <PageShimmer />
  if (state === 'missing' || !service) return <NotFound />

  return (
    <ServiceTemplate
      name={service.title}
      tagline={service.tagline || ''}
      intro={service.intro || []}
      whatYouGet={service.whatYouGet || []}
      process={service.process || []}
      faqs={service.faqs || []}
      metrics={[]}
      relatedSlug={undefined}
      relatedName={undefined}
    />
  )
}
