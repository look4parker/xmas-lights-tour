import { useEffect, useRef, type ReactNode } from 'react'
import { CloseIcon } from './icons'

interface SheetProps {
  open: boolean
  onClose: () => void
  labelledBy: string
  children: ReactNode
}

// A native modal dialog handles focus and the Escape key. On phones it is styled as a bottom sheet.
export function Sheet({ open, onClose, labelledBy, children }: SheetProps) {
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
      className="sheet"
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(event) => {
        // Clicks on the dimmed backdrop land on the dialog element itself.
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="sheet-body">{children}</div>
    </dialog>
  )
}

export function SheetHeader({ id, title, onClose }: { id: string; title: string; onClose: () => void }) {
  return (
    <div className="sheet-header">
      <h2 id={id} className="sheet-heading">
        {title}
      </h2>
      <button type="button" className="sheet-close" aria-label="Close" onClick={onClose}>
        <CloseIcon size={18} />
      </button>
    </div>
  )
}
