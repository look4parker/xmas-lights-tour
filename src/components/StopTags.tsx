import { formatLights, type House } from '../houses'
import { MusicIcon } from './icons'

export function StopTags({ house }: { house: House }) {
  return (
    <div className="tags">
      {house.music && (
        <span className="tag tag-music">
          <MusicIcon size={13} />
          Light show
        </span>
      )}
      <span className="tag tag-lights">{formatLights(house.lights)}</span>
      <span className="tag">
        Open {house.dates} · {house.hours}
      </span>
    </div>
  )
}
