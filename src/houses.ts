import housesJson from './data/houses.json'

export interface House {
  id: string
  name: string
  address: string
  lat: number
  lng: number
  lights: number
  /** Synced to music. Shown as a "Light show" tag. */
  music: boolean
  /** When the display is listed as lit, such as "Dec 1 – Jan 5". */
  dates: string
  /** Nightly hours, such as "5–11 pm". */
  hours: string
}

// The annotation makes `npm run build` fail on a malformed entry instead of deploying a broken map.
export const houses: House[] = housesJson

export function directionsUrl(house: House): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(house.address)}`
}

export function formatLights(lights: number): string {
  if (lights >= 1_000_000) return `${lights / 1_000_000} million lights`
  return `${lights.toLocaleString('en-US')} lights`
}
