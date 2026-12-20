// Sends a GA4 event through gtag when analytics is loaded in the page.
export function trackEvent(name, params = {}) {
  if (typeof window === 'undefined') return
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, params)
  }
}
