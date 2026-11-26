import { createContext, useContext, useEffect, useState } from 'react'
import { subscribeSiteSettings, defaultSiteSettings } from '../firebase/services'

const SiteContext = createContext({
  settings: defaultSiteSettings,
  loading: true,
})

export function SiteProvider({ children }) {
  const [settings, setSettings] = useState(defaultSiteSettings)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = subscribeSiteSettings((s) => {
      setSettings(s)
      setLoading(false)
    })
    return () => {
      unsubscribe()
    }
  }, [])

  return (
    <SiteContext.Provider value={{ settings, loading }}>
      {children}
    </SiteContext.Provider>
  )
}

export function useSite() {
  return useContext(SiteContext)
}

// Convenience: feature flag hook
export function useFeature(flag) {
  const { settings } = useSite()
  return Boolean(settings?.features?.[flag])
}
