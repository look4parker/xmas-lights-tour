import { content } from '../content'
import { Sheet, SheetHeader } from './Sheet'

interface NoteDialogProps {
  open: boolean
  onClose: () => void
}

export function NoteDialog({ open, onClose }: NoteDialogProps) {
  return (
    <Sheet open={open} onClose={onClose} labelledBy="note-heading">
      <SheetHeader id="note-heading" title={content.noteHeading} onClose={onClose} />
      {content.greeting.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <p className="note-signature">{content.noteSignature}</p>
    </Sheet>
  )
}
