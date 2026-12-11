import type { House } from './houses'

export type NavApp = 'google' | 'apple' | 'waze'

export const NAV_APPS: { id: NavApp; label: string; hint: string }[] = [
  { id: 'google', label: 'Google Maps', hint: 'Works on any phone' },
  { id: 'apple', label: 'Apple Maps', hint: 'Best on iPhone' },
  { id: 'waze', label: 'Waze', hint: 'Needs the Waze app' },
]

// Each link opens the app when it is installed, and its website otherwise.
export function navigationUrl(app: NavApp, house: House): string {
  switch (app) {
    case 'google':
      return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(house.address)}`
    case 'apple':
      return `https://maps.apple.com/?daddr=${encodeURIComponent(house.address)}&dirflg=d`
    case 'waze':
      // The address, rather than the pin, so visitors can see where they are headed.
      return `https://waze.com/ul?q=${encodeURIComponent(house.address)}&navigate=yes`
  }
}

export function navAppLabel(app: NavApp): string {
  return NAV_APPS.find((candidate) => candidate.id === app)?.label ?? 'Maps'
}

const STORAGE_KEY = 'navApp'

// The choice is a per-visitor convenience. If storage is blocked, it lasts for this visit only.
export function loadNavApp(): NavApp | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return NAV_APPS.some((app) => app.id === saved) ? (saved as NavApp) : null
  } catch {
    return null
  }
}

export function saveNavApp(app: NavApp): void {
  try {
    localStorage.setItem(STORAGE_KEY, app)
  } catch {
    // Storage unavailable, such as some private browsing modes.
  }
}
