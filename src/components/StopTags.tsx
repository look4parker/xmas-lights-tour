import { formatLights, type House } from '../houses'
import { MusicIcon } from './icons'

export function StopTags({ house }: { house: House }) {
  const when = [house.dates && `Open ${house.dates}`, house.hours].filter(Boolean).join(' · ')
  if (!house.music && house.lights === undefined && !when) return null

  return (
    <div className="tags">
      {house.music && (
        <span className="tag tag-music">
          <MusicIcon size={13} />
          Light show
        </span>
      )}
      {house.lights !== undefined && <span className="tag tag-lights">{formatLights(house.lights)}</span>}
      {when && <span className="tag">{when}</span>}
    </div>
  )
}
