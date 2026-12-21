'use client'

import { clarityConsent } from '@/lib/clarity'
import { useState, useEffect } from 'react'

function updateConsent(granted: boolean) {
  clarityConsent(granted)
  if (typeof window !== 'undefined' && 'gtag' in window) {
    const value = granted ? 'granted' : 'denied'
    ;(window as any).gtag('consent', 'update', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: value,
    })
  }
}

export function CookieBannerEn() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let consent: string | null = null
    try { consent = localStorage.getItem('cookie_consent_sd2') || (localStorage.getItem('cookie_consent') === 'declined' ? 'declined' : null) } catch { /* session only */ }
    if (!consent) {
      setVisible(true)
    } else if (consent === 'accepted') {
      updateConsent(true)
    }
  }, [])

  function accept() {
    try { localStorage.setItem('cookie_consent_sd2', 'accepted') } catch { /* session only */ }
    updateConsent(true)
    window.dispatchEvent(new Event('sd-consent'))
    setVisible(false)
  }

  function decline() {
    try { localStorage.setItem('cookie_consent_sd2', 'declined') } catch { /* session only */ }
    updateConsent(false)
    setVisible(false)
  }

  if (!visible) return <div className="text-center py-2"><button type="button" className="underline text-sm p-2" onClick={() => setVisible(true)}>Cookie settings</button></div>

  return (
    <div
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-lg rounded-2xl border border-dark-100 bg-white p-5 shadow-card-hover md:left-auto md:right-6 md:bottom-6"
      role="dialog"
      aria-label="Cookie consent"
    >
      <p className="text-body-sm text-dark-600">May we use Google Analytics and Microsoft Clarity cookies to measure visits and enquiries and analyse clicks and session recordings? Form fields are masked in Clarity. Advertising stays off. Change your choice in Cookie settings.</p>
      <div className="mt-4 flex gap-3">
        <button onClick={accept} className="btn-primary text-sm">
          Accept
        </button>
        <button onClick={decline} className="btn-ghost text-sm">
          Decline
        </button>
      </div>
    </div>
  )
}
