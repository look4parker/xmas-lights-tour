import { content } from '../content'
import { MusicIcon } from './icons'

// Spotify's compact player. At 80px tall it shows artwork, title and its own play button.
const EMBED_HEIGHT = 80

export function PlaylistBar() {
  const id = content.spotifyPlaylistId

  return (
    <section className="playlist-bar" aria-label={content.playlistHeading}>
      <div className="playlist-header">
        <span className="playlist-title">
          <span className="playlist-icon">
            <MusicIcon size={14} />
          </span>
          {content.playlistHeading}
        </span>
        {id && (
          <a className="spotify-link" href={`https://open.spotify.com/playlist/${id}`} target="_blank" rel="noreferrer">
            Open in Spotify ↗
          </a>
        )}
      </div>
      {id ? (
        <iframe
          className="playlist-embed"
          title="Spotify playlist"
          src={`https://open.spotify.com/embed/playlist/${id}?theme=0`}
          height={EMBED_HEIGHT}
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        />
      ) : (
        <p className="playlist-placeholder">The playlist will appear here once its ID is added.</p>
      )}
    </section>
  )
}
