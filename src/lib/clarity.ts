type Tracker = ((...args: unknown[]) => void) & { q?: unknown[][] }

export function clarityConsent(granted: boolean) {
  if (typeof window === 'undefined' || !['www.surveydrone.se','surveydrone.se'].includes(location.hostname)) return
  const host = window as Window & { clarity?: Tracker }
  if (!granted && !host.clarity) return
  try {
    if (!host.clarity) {
      const queued: Tracker = (...args) => { (queued.q ||= []).push(args) }
      host.clarity = queued
    }
    host.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: granted ? 'granted' : 'denied' })
    if (!granted) {
      if (localStorage.getItem('cookie_consent_sd2') === 'declined') location.reload()
      return
    }
    if (!document.getElementById('survey-clarity')) {
      const tag = document.createElement('script')
      tag.id = 'survey-clarity'
      tag.async = true
      tag.src = 'https://www.clarity.ms/tag/zw5nvdaytj'
      document.head.appendChild(tag)
    }
  } catch { /* Analytics must not block form submission or cookie preferences. */ }
}
