import { content } from '../content'

export function Header({ onOpenNote }: { onOpenNote: () => void }) {
  return (
    <header className="header">
      <p className="eyebrow">{content.kicker}</p>
      <h1 className="title">
        {content.titleLead} <span className="title-accent">{content.titleAccent}</span>
      </h1>
      <div className="header-row">
        <p className="tagline">
          {content.tagline}{' '}
          <button type="button" className="note-link" onClick={onOpenNote}>
            {content.noteLink}
          </button>
        </p>
        <button type="button" className="note-pill" onClick={onOpenNote}>
          {content.noteButton}
        </button>
      </div>
    </header>
  )
}
