/** Cookie / storage consent, kept in localStorage. Essential cookies never need consent. */
export const CONSENT_KEY = "avina-cookie-consent"
export const CONSENT_EVENT = "avina:cookie-settings"

export type Consent = { v: 1; analytics: boolean; at: string }

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY)
    const parsed = raw ? (JSON.parse(raw) as Consent) : null
    return parsed && parsed.v === 1 ? parsed : null
  } catch {
    return null
  }
}

export function saveConsent(analytics: boolean): Consent {
  const c: Consent = { v: 1, analytics, at: new Date().toISOString() }
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(c))
  } catch {}
  return c
}

/** Call before loading any analytics / marketing script. */
export function analyticsAllowed(): boolean {
  return readConsent()?.analytics === true
}

export const openCookieSettings = () => window.dispatchEvent(new Event(CONSENT_EVENT))
