import type { House } from '../houses'
import { NAV_APPS, navigationUrl, type NavApp } from '../navigation'
import { ChevronRightIcon } from './icons'
import { Sheet, SheetHeader } from './Sheet'

interface NavChooserProps {
  /** The stop to navigate to. The menu is open while this is set. */
  house: House | null
  onChoose: (app: NavApp) => void
  onClose: () => void
}

export function NavChooser({ house, onChoose, onClose }: NavChooserProps) {
  return (
    <Sheet open={house !== null} onClose={onClose} labelledBy="nav-heading">
      <SheetHeader id="nav-heading" title="Get directions" onClose={onClose} />
      {house && (
        <>
          <p className="nav-destination">to {house.name}</p>
          <ul className="nav-options">
            {NAV_APPS.map((app) => (
              <li key={app.id}>
                <a
                  className="nav-option"
                  href={navigationUrl(app.id, house)}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => {
                    onChoose(app.id)
                    onClose()
                  }}
                >
                  <span className={`nav-icon nav-icon-${app.id}`} aria-hidden="true">
                    {app.label[0]}
                  </span>
                  <span className="nav-text">
                    <span className="nav-label">{app.label}</span>
                    <span className="nav-hint">{app.hint}</span>
                  </span>
                  <ChevronRightIcon size={18} />
                </a>
              </li>
            ))}
          </ul>
          <p className="nav-footnote">We’ll remember your choice for the other stops.</p>
        </>
      )}
    </Sheet>
  )
}
