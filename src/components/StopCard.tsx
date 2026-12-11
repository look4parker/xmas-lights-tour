import { useRef } from 'react'
import { directionsUrl, type House } from '../houses'
import { ChevronLeftIcon, ChevronRightIcon, DirectionsIcon } from './icons'
import { StopTags } from './StopTags'

const SWIPE_DISTANCE = 50
// Beyond this many stops the dots no longer fit, so a progress bar is shown instead.
const MAX_DOTS = 12

interface StopCardProps {
  houses: House[]
  index: number
  onChange: (index: number) => void
}

// Phone layout: one stop at a time, with arrows and swipe to move through the tour.
export function StopCard({ houses, index, onChange }: StopCardProps) {
  const touchStartX = useRef<number | null>(null)
  const house = houses[index]
  const count = houses.length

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
      <div className="stop-card-nav">
        <button type="button" className="icon-button" aria-label="Previous stop" onClick={() => go(-1)}>
          <ChevronLeftIcon />
        </button>
        <div className="stop-progress">
          <span className="eyebrow" aria-live="polite">
            Stop {index + 1} of {count}
          </span>
          {count <= MAX_DOTS ? (
            <div className="dots" aria-hidden="true">
              {houses.map((candidate, dotIndex) => (
                <span
                  key={candidate.id}
                  className={dotIndex === index ? 'dot dot-current' : dotIndex < index ? 'dot dot-past' : 'dot'}
                />
              ))}
            </div>
          ) : (
            <div className="progress" aria-hidden="true">
              <span className="progress-fill" style={{ width: `${((index + 1) / count) * 100}%` }} />
            </div>
          )}
        </div>
        <button type="button" className="icon-button" aria-label="Next stop" onClick={() => go(1)}>
          <ChevronRightIcon />
        </button>
      </div>

      <div className="stop-heading">
        <h2 className="stop-name">{house.name}</h2>
        <p className="stop-address">{house.address}</p>
      </div>

      <StopTags house={house} />

      <div className="stop-actions">
        <a className="button-primary" href={directionsUrl(house)} target="_blank" rel="noreferrer">
          <DirectionsIcon size={18} />
          Directions
        </a>
        <button type="button" className="button-secondary" onClick={() => go(1)}>
          Next
          <ChevronRightIcon size={16} />
        </button>
      </div>
    </section>
  )
}
