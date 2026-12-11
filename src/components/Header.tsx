import { content } from '../content'
import { PlayIcon } from './icons'

export function Header() {
  const id = content.spotifyPlaylistId

  return (
    <header className="header">
      <p className="eyebrow">{content.kicker}</p>
      <h1 className="title">
        {content.titleLead} <span className="title-accent">{content.titleAccent}</span>
      </h1>
      <div className="header-row">
        <p className="tagline">{content.tagline}</p>
        {id && (
          // A link rather than an embedded player: the Spotify app keeps playing while visitors use their maps app.
          <a
            className="play-button"
            href={`https://open.spotify.com/playlist/${id}`}
            target="_blank"
            rel="noreferrer"
            aria-label={content.playButtonLabel}
            title={content.playButtonLabel}
          >
            <PlayIcon size={22} />
          </a>
        )}
      </div>
    </header>
  )
}
