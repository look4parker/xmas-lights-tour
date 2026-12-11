import type { House } from '../houses'
import { navAppLabel, navigationUrl, type NavApp } from '../navigation'
import { DirectionsIcon } from './icons'

export interface DirectionsProps {
  house: House
  /** The visitor's saved app, or null to ask with the menu. */
  navApp: NavApp | null
  onChooseApp: (house: House) => void
}

export function DirectionsButton({ house, navApp, onChooseApp, compact = false }: DirectionsProps & { compact?: boolean }) {
  const className = compact ? 'button-primary button-compact' : 'button-primary'
  const label = (
    <>
      <DirectionsIcon size={compact ? 16 : 18} />
      Directions
    </>
  )

  if (navApp) {
    return (
      <a className={className} href={navigationUrl(navApp, house)} target="_blank" rel="noreferrer">
        {label}
      </a>
    )
  }
  return (
    <button type="button" className={className} onClick={() => onChooseApp(house)}>
      {label}
    </button>
  )
}

export function NavAppNote({ house, navApp, onChooseApp }: DirectionsProps) {
  if (!navApp) return null
  return (
    <p className="nav-note">
      Opens in {navAppLabel(navApp)} ·{' '}
      <button type="button" className="nav-change" onClick={() => onChooseApp(house)}>
        Change
      </button>
    </p>
  )
}
