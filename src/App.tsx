import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import { HouseMap } from './components/HouseMap'
import { MapErrorBoundary } from './components/MapErrorBoundary'
import { NavChooser } from './components/NavChooser'
import { StopCard } from './components/StopCard'
import { StopList } from './components/StopList'
import { StringLights } from './components/StringLights'
import { content } from './content'
import { houses, type House } from './houses'
import { loadNavApp, saveNavApp, type NavApp } from './navigation'

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY

export default function App() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [mapExpanded, setMapExpanded] = useState(false)
  const [navApp, setNavApp] = useState<NavApp | null>(loadNavApp)
  const [chooserHouse, setChooserHouse] = useState<House | null>(null)
  const hasHouses = houses.length > 0

  // Escape closes the full-screen map, unless the directions menu is open on top of it.
  useEffect(() => {
    if (!mapExpanded) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && !chooserHouse) setMapExpanded(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mapExpanded, chooserHouse])

  return (
    <>
      <StringLights />
      {/* One layout for both sizes: the list sits under the map on phones and beside it on desktop. */}
      <main className="page">
        <Header />
        <div className={mapExpanded ? 'map-area map-area-expanded' : 'map-area'}>
          {API_KEY ? (
            <MapErrorBoundary>
              <HouseMap
                apiKey={API_KEY}
                houses={houses}
                selectedIndex={selectedIndex}
                onSelect={setSelectedIndex}
                expanded={mapExpanded}
                onExpandedChange={setMapExpanded}
              />
            </MapErrorBoundary>
          ) : (
            <div className="map-frame map-placeholder">The map will appear here once a Google Maps API key is added.</div>
          )}
          {hasHouses && mapExpanded && (
            <StopCard
              houses={houses}
              index={selectedIndex}
              onChange={setSelectedIndex}
              navApp={navApp}
              onChooseApp={setChooserHouse}
            />
          )}
        </div>
        {hasHouses && (
          <StopList
            houses={houses}
            index={selectedIndex}
            onSelect={setSelectedIndex}
            navApp={navApp}
            onChooseApp={setChooserHouse}
          />
        )}
        <footer className="sign-off">{content.signOff}</footer>
      </main>
      <NavChooser
        house={chooserHouse}
        onChoose={(app) => {
          setNavApp(app)
          saveNavApp(app)
        }}
        onClose={() => setChooserHouse(null)}
      />
    </>
  )
}
