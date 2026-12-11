import { useState } from 'react'
import { Header } from './components/Header'
import { HouseMap } from './components/HouseMap'
import { MapErrorBoundary } from './components/MapErrorBoundary'
import { NavChooser } from './components/NavChooser'
import { NoteDialog } from './components/NoteDialog'
import { PlaylistBar } from './components/PlaylistBar'
import { StopCard } from './components/StopCard'
import { StopList } from './components/StopList'
import { StringLights } from './components/StringLights'
import { content } from './content'
import { houses, type House } from './houses'
import { loadNavApp, saveNavApp, type NavApp } from './navigation'

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY

export default function App() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [noteOpen, setNoteOpen] = useState(false)
  const [navApp, setNavApp] = useState<NavApp | null>(loadNavApp)
  const [chooserHouse, setChooserHouse] = useState<House | null>(null)
  const hasHouses = houses.length > 0

  return (
    <>
      <StringLights />
      {/* One layout for both sizes. CSS places each part and shows the card on phones or the list on desktop. */}
      <main className="page">
        <Header onOpenNote={() => setNoteOpen(true)} />
        <PlaylistBar />
        <div className="map-area">
          {API_KEY ? (
            <MapErrorBoundary>
              <HouseMap apiKey={API_KEY} houses={houses} selectedIndex={selectedIndex} onSelect={setSelectedIndex} />
            </MapErrorBoundary>
          ) : (
            <div className="map-frame map-placeholder">The map will appear here once a Google Maps API key is added.</div>
          )}
        </div>
        {hasHouses && (
          <StopCard
            houses={houses}
            index={selectedIndex}
            onChange={setSelectedIndex}
            navApp={navApp}
            onChooseApp={setChooserHouse}
          />
        )}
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
      <NoteDialog open={noteOpen} onClose={() => setNoteOpen(false)} />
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
