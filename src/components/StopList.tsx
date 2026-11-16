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
  return (
    <section className="stop-list" aria-labelledby="stops-heading">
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
