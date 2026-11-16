import { useEffect, useRef } from 'react'
import { content } from '../content'
import { CloseIcon } from './icons'

interface NoteDialogProps {
  open: boolean
  onClose: () => void
}

// A native modal dialog handles focus and the Escape key. On phones it is styled as a bottom sheet.
export function NoteDialog({ open, onClose }: NoteDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    if (open && !element.open) element.showModal()
    if (!open && element.open) element.close()
  }, [open])

  return (
    <dialog
      ref={dialog}
      className="note"
      aria-labelledby="note-heading"
      onClose={onClose}
      onClick={(event) => {
        // Clicks on the dimmed backdrop land on the dialog element itself.
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="note-body">
        <div className="note-header">
          <h2 id="note-heading" className="note-heading">
            {content.noteHeading}
          </h2>
          <button type="button" className="note-close" aria-label="Close note" onClick={onClose}>
            <CloseIcon size={18} />
          </button>
        </div>
        {content.greeting.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="note-signature">{content.noteSignature}</p>
      </div>
    </dialog>
  )
}
