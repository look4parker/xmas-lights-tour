import { useEffect, useRef } from 'react'
import { content } from '../content'
import { directionsUrl, type House } from '../houses'
import { DirectionsIcon } from './icons'
import { StopTags } from './StopTags'

interface StopListProps {
  houses: House[]
  index: number
  onSelect: (index: number) => void
}

// Desktop layout: every stop in a list beside the map, with the selected one expanded.
export function StopList({ houses, index, onSelect }: StopListProps) {
  const list = useRef<HTMLElement>(null)

  // Keep the selected stop visible when it is chosen from the map, without scrolling the page.
  useEffect(() => {
    const container = list.current
    const row = container?.querySelector<HTMLElement>('.stop-row-open')
    if (!container || !row) return
    const top = row.offsetTop - container.offsetTop
    if (top < container.scrollTop || top + row.offsetHeight > container.scrollTop + container.clientHeight) {
      container.scrollTo({ top: top - 48 })
    }
  }, [index])

  return (
    <section ref={list} className="stop-list" aria-labelledby="stops-heading">
      <div className="stop-list-header">
        <h2 id="stops-heading" className="eyebrow">
          {houses.length} stops
        </h2>
        <span className="hint">{content.stopsHint}</span>
      </div>
      <ol className="stop-rows">
        {houses.map((house, rowIndex) => {
          const open = rowIndex === index
          return (
            <li key={house.id} className={open ? 'stop-row stop-row-open' : 'stop-row'}>
              <button
                type="button"
                className="stop-row-button"
                aria-expanded={open}
                onClick={() => onSelect(rowIndex)}
              >
                <span className={open ? 'badge badge-current' : 'badge'}>{rowIndex + 1}</span>
                <span className="stop-row-name">{house.name}</span>
              </button>
              {open && (
                <div className="stop-row-details">
                  <p className="stop-address">{house.address}</p>
                  <StopTags house={house} />
                  <a className="button-primary button-compact" href={directionsUrl(house)} target="_blank" rel="noreferrer">
                    <DirectionsIcon size={16} />
                    Directions
                  </a>
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
