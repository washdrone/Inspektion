'use client'

type EventName =
  | 'click_email'
  | 'form_start'
  | 'generate_lead'
  | 'form_submit'
  | 'cta_click'
  | 'faq_toggle'
  | 'page_section_view'

interface EventParams {
  [key: string]: string | number | boolean
}

export function trackEvent(event: EventName, params?: EventParams) {
  if (typeof window !== 'undefined' && 'gtag' in window) {
    try {
      if (localStorage.getItem('cookie_consent_sd2') === 'accepted') (window as any).gtag('event', event, params)
    } catch { /* Analytics must never interrupt a form. */ }
  }
}
