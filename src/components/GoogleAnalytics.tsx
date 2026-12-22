'use client'

import { useEffect } from 'react'
import { hasAnalyticsConsent, trackEvent } from '@/lib/analytics'

const GA_ID = 'G-509KW798YF'

export function GoogleAnalytics() {
  useEffect(() => {
    const load = () => {
      if (!hasAnalyticsConsent() || document.getElementById('sd-ga4')) return
      const tag = (window as Window & {gtag?: (...args: unknown[]) => void}).gtag
      if (!tag) return
      tag('consent', 'update', { analytics_storage: 'granted' })
      tag('js', new Date())
      tag('config', GA_ID)
      const script = document.createElement('script')
      script.async = true
      script.id = 'sd-ga4'
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID
      document.head.appendChild(script)
    }
    // Klick på mejladressen, var den än står. Själva adressen skickas aldrig till GA4.
    const mail = (event: MouseEvent) => {
      if ((event.target as Element | null)?.closest?.('a[href^="mailto:"]')) trackEvent('click_email', { page: location.pathname })
    }
    document.addEventListener('click', mail)
    window.addEventListener('sd-consent', load)
    load()
    return () => { document.removeEventListener('click', mail); window.removeEventListener('sd-consent', load) }
  }, [])
  return null
}
