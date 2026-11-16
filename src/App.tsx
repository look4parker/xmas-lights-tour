import { useState } from 'react'
import { Header } from './components/Header'
import { HouseMap } from './components/HouseMap'
import { MapErrorBoundary } from './components/MapErrorBoundary'
import { NoteDialog } from './components/NoteDialog'
import { PlaylistBar } from './components/PlaylistBar'
import { StopCard } from './components/StopCard'
import { StopList } from './components/StopList'
import { StringLights } from './components/StringLights'
import { content } from './content'
import { houses } from './houses'

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY

export default function App() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [noteOpen, setNoteOpen] = useState(false)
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
        {hasHouses && <StopCard houses={houses} index={selectedIndex} onChange={setSelectedIndex} />}
        {hasHouses && <StopList houses={houses} index={selectedIndex} onSelect={setSelectedIndex} />}
        <footer className="sign-off">{content.signOff}</footer>
      </main>
      <NoteDialog open={noteOpen} onClose={() => setNoteOpen(false)} />
    </>
  )
}
