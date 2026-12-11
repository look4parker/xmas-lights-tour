import { useRef } from 'react'
import type { House } from '../houses'
import type { NavApp } from '../navigation'
import { DirectionsButton } from './DirectionsButton'
import { ChevronLeftIcon, ChevronRightIcon } from './icons'
import { stopDetails } from './StopTags'

const SWIPE_DISTANCE = 50

interface StopCardProps {
  houses: House[]
  index: number
  onChange: (index: number) => void
  navApp: NavApp | null
  onChooseApp: (house: House) => void
}

// The compact card on the full-screen map: one stop at a time, with arrows (or a swipe) and directions.
export function StopCard({ houses, index, onChange, navApp, onChooseApp }: StopCardProps) {
  const touchStartX = useRef<number | null>(null)
  const house = houses[index]
  const count = houses.length
  const details = stopDetails(house)

  function go(step: number) {
    onChange((index + step + count) % count)
  }

  return (
    <section
      className="stop-card"
      aria-label="Current stop"
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null
      }}
      onTouchEnd={(event) => {
        const start = touchStartX.current
        touchStartX.current = null
        if (start === null) return
        const distance = (event.changedTouches[0]?.clientX ?? start) - start
        if (Math.abs(distance) > SWIPE_DISTANCE) go(distance < 0 ? 1 : -1)
      }}
    >
      <div className="stop-card-top">
        <div className="stop-heading">
          <span className="eyebrow" aria-live="polite">
            Stop {index + 1} of {count}
          </span>
          <h2 className="stop-name">{house.name}</h2>
        </div>
        <button type="button" className="icon-button" aria-label="Previous stop" onClick={() => go(-1)}>
          <ChevronLeftIcon />
        </button>
        <button type="button" className="icon-button" aria-label="Next stop" onClick={() => go(1)}>
          <ChevronRightIcon />
        </button>
        <DirectionsButton house={house} navApp={navApp} onChooseApp={onChooseApp} iconOnly />
      </div>
      <p className="stop-address">{house.address}</p>
      {details && <p className="stop-details">{details}</p>}
    </section>
  )
}
