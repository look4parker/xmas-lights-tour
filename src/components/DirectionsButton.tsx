import type { House } from '../houses'
import { navAppLabel, navigationUrl, type NavApp } from '../navigation'
import { DirectionsIcon } from './icons'

export interface DirectionsProps {
  house: House
  /** The visitor's saved app, or null to ask with the menu. */
  navApp: NavApp | null
  onChooseApp: (house: House) => void
}

interface DirectionsButtonProps extends DirectionsProps {
  compact?: boolean
  /** A round gold button showing only the arrow, as on the full-screen map's stop card. */
  iconOnly?: boolean
}

export function DirectionsButton({ house, navApp, onChooseApp, compact = false, iconOnly = false }: DirectionsButtonProps) {
  const className = iconOnly ? 'button-primary button-icon' : compact ? 'button-primary button-compact' : 'button-primary'
  const ariaLabel = iconOnly ? `Directions to ${house.name}` : undefined
  const label = iconOnly ? (
    <DirectionsIcon size={18} />
  ) : (
    <>
      <DirectionsIcon size={compact ? 16 : 18} />
      Directions
    </>
  )

  if (navApp) {
    return (
      <a className={className} href={navigationUrl(navApp, house)} target="_blank" rel="noreferrer" aria-label={ariaLabel}>
        {label}
      </a>
    )
  }
  return (
    <button type="button" className={className} onClick={() => onChooseApp(house)} aria-label={ariaLabel}>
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
