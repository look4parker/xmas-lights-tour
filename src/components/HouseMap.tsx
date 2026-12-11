import { useEffect, useMemo, useRef } from 'react'
import {
  AdvancedMarker,
  AdvancedMarkerAnchorPoint,
  APIProvider,
  Circle,
  ControlPosition,
  Map,
  useMap,
} from '@vis.gl/react-google-maps'
import type { House } from '../houses'
import { useGeolocation } from '../hooks/useGeolocation'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { content } from '../content'
import { CloseIcon, CollapseIcon, ExpandIcon, LocateIcon } from './icons'

const MAP_ID = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID || 'DEMO_MAP_ID'
const USER_ZOOM = 15
// When a stop is chosen, zoom in at least this far so neighbouring pins separate.
const STOP_ZOOM = 13
// Keeps pins off the map edge and gives a single house a sensible zoom.
const BOUNDS_MARGIN_DEGREES = 0.005
const LOCATION_BLUE = '#6FB7FF'

function getBounds(houses: House[]): google.maps.LatLngBoundsLiteral {
  const lats = houses.map((house) => house.lat)
  const lngs = houses.map((house) => house.lng)
  return {
    north: Math.max(...lats) + BOUNDS_MARGIN_DEGREES,
    south: Math.min(...lats) - BOUNDS_MARGIN_DEGREES,
    east: Math.max(...lngs) + BOUNDS_MARGIN_DEGREES,
    west: Math.min(...lngs) - BOUNDS_MARGIN_DEGREES,
  }
}

interface MapViewProps {
  houses: House[]
  selectedIndex: number
  onSelect: (index: number) => void
  /** Phones only: the map fills the screen. */
  expanded: boolean
  onExpandedChange: (expanded: boolean) => void
}

function MapView({ houses, selectedIndex, onSelect, expanded, onExpandedChange }: MapViewProps) {
  const map = useMap()
  const location = useGeolocation()
  // Matches the desktop breakpoint in index.css.
  const isDesktop = useMediaQuery('(min-width: 900px)')
  const { position, status, message } = location
  const userLatLng = useMemo(() => (position ? { lat: position.lat, lng: position.lng } : null), [position])
  const bounds = useMemo(() => (houses.length > 0 ? getBounds(houses) : undefined), [houses])
  const centeredOnUser = useRef(false)
  // Starts at the initial stop so the first view shows every house rather than panning to stop 1.
  const pannedIndex = useRef(selectedIndex)

  // Center once when location starts, then leave the map free to explore.
  useEffect(() => {
    if (!userLatLng) {
      centeredOnUser.current = false
      return
    }
    if (!map || centeredOnUser.current) return
    centeredOnUser.current = true
    map.panTo(userLatLng)
    if ((map.getZoom() ?? 0) < USER_ZOOM) map.setZoom(USER_ZOOM)
  }, [map, userLatLng])

  useEffect(() => {
    if (!map || pannedIndex.current === selectedIndex) return
    pannedIndex.current = selectedIndex
    const house = houses[selectedIndex]
    if (!house) return
    map.panTo({ lat: house.lat, lng: house.lng })
    if ((map.getZoom() ?? 0) < STOP_ZOOM) map.setZoom(STOP_ZOOM)
  }, [map, houses, selectedIndex])

  function centerOnUser() {
    if (!map || !userLatLng) return
    map.panTo(userLatLng)
    if ((map.getZoom() ?? 0) < USER_ZOOM) map.setZoom(USER_ZOOM)
  }

  return (
    <div className="map-frame">
      <Map
        mapId={MAP_ID}
        colorScheme="DARK"
        defaultBounds={bounds}
        defaultCenter={bounds ? undefined : { lat: 39.8283, lng: -98.5795 }}
        defaultZoom={bounds ? undefined : 4}
        disableDefaultUI
        // Phones pinch to zoom, so the buttons only show on desktop.
        zoomControl={isDesktop}
        // Mid-right keeps the zoom buttons clear of the Expand button and of the stop card on the full-screen map.
        zoomControlOptions={{ position: ControlPosition.RIGHT_CENTER }}
      >
        {houses.map((house, index) => (
          <AdvancedMarker
            key={house.id}
            position={{ lat: house.lat, lng: house.lng }}
            anchorPoint={AdvancedMarkerAnchorPoint.CENTER}
            title={`Stop ${index + 1}: ${house.name}`}
            zIndex={index === selectedIndex ? 10 : 1}
            onClick={() => onSelect(index)}
          >
            <span className={index === selectedIndex ? 'pin pin-current' : 'pin'}>{index + 1}</span>
          </AdvancedMarker>
        ))}

        {position && userLatLng && (
          <>
            <Circle
              center={userLatLng}
              radius={position.accuracy}
              clickable={false}
              fillColor={LOCATION_BLUE}
              fillOpacity={0.15}
              strokeColor={LOCATION_BLUE}
              strokeOpacity={0.4}
              strokeWeight={1}
            />
            <AdvancedMarker
              position={userLatLng}
              anchorPoint={AdvancedMarkerAnchorPoint.CENTER}
              title="You are here"
              zIndex={20}
            >
              <span className="user-dot" />
            </AdvancedMarker>
          </>
        )}
      </Map>

      {expanded ? (
        <button type="button" className="map-chip map-back" onClick={() => onExpandedChange(false)}>
          <CollapseIcon size={14} />
          {content.backToList}
        </button>
      ) : (
        <button type="button" className="map-chip map-expand" onClick={() => onExpandedChange(true)}>
          <ExpandIcon size={14} />
          Expand
        </button>
      )}

      <div className="map-controls">
        {status === 'active' ? (
          <>
            <button type="button" className="map-chip" onClick={centerOnUser}>
              <LocateIcon size={14} />
              Center on me
            </button>
            {bounds && (
              <button type="button" className="map-chip" onClick={() => map?.fitBounds(bounds)}>
                Show all
              </button>
            )}
            <button type="button" className="map-chip map-chip-icon" aria-label="Stop showing my location" onClick={location.stop}>
              <CloseIcon size={14} />
            </button>
          </>
        ) : (
          <button type="button" className="map-chip" onClick={location.start} disabled={status === 'locating'}>
            <LocateIcon size={14} />
            {status === 'locating' ? 'Finding you…' : 'My location'}
          </button>
        )}
      </div>

      <p className="map-status" role="status" hidden={!message}>
        {message}
      </p>
    </div>
  )
}

interface HouseMapProps extends MapViewProps {
  apiKey: string
}

export function HouseMap({ apiKey, ...mapViewProps }: HouseMapProps) {
  return (
    <APIProvider apiKey={apiKey}>
      <MapView {...mapViewProps} />
    </APIProvider>
  )
}
