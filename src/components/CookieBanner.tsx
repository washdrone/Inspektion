'use client'

import { useState, useEffect } from 'react'

function updateConsent(granted: boolean) {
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

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let consent: string | null = null
    try { consent = localStorage.getItem('cookie_consent') } catch { /* session only */ }
    if (!consent) {
      setVisible(true)
    } else if (consent === 'accepted') {
      updateConsent(true)
    }
  }, [])

  function accept() {
    try { localStorage.setItem('cookie_consent', 'accepted') } catch { /* session only */ }
    updateConsent(true)
    setVisible(false)
  }

  function decline() {
    try { localStorage.setItem('cookie_consent', 'declined') } catch { /* session only */ }
    updateConsent(false)
    setVisible(false)
  }

  if (!visible) return <div className="text-center py-2"><button type="button" className="underline text-sm p-2" onClick={() => setVisible(true)}>Cookieinställningar</button></div>

  return (
    <div
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-lg rounded-2xl border border-dark-100 bg-white p-5 shadow-card-hover md:left-auto md:right-6 md:bottom-6"
      role="dialog"
      aria-label="Cookiemedgivande"
    >
      <p className="text-body-sm text-dark-600">Vill du tillåta cookies från Google Analytics för att mäta besök och förfrågningar? Annonsfunktioner förblir avstängda. Du kan ändra ditt val längst ned på sidan.</p>
      <div className="mt-4 flex gap-3">
        <button onClick={accept} className="btn-primary text-sm">
          Acceptera
        </button>
        <button onClick={decline} className="btn-ghost text-sm">
          Avvisa
        </button>
      </div>
    </div>
  )
}
