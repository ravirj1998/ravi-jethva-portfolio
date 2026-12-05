import { useEffect, useRef, type ReactNode } from 'react'
import { Reveal } from '../lib/Reveal'

export function Section({
  id,
  eyebrow,
  title,
  intro,
  tone = 'white',
  children,
}: {
  id: string
  eyebrow: string
  title: string
  intro?: string
  tone?: 'white' | 'mist'
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`px-5 py-20 sm:px-8 md:py-28 ${tone === 'mist' ? 'bg-mist' : 'bg-paper'}`}
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 max-w-2xl md:mb-16">
          <p className="mb-3 text-sm font-medium text-muted">{eyebrow}</p>
          <h2
            id={`${id}-title`}
            className="font-display text-[34px] leading-[1.05] font-semibold tracking-[-0.02em] text-ink md:text-5xl"
          >
            {title}
          </h2>
          {intro && <p className="mt-5 text-[17px] text-body">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

const btnBase =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition duration-200 whitespace-nowrap'
export const btnPrimary = `${btnBase} bg-ink text-white hover:bg-black hover:-translate-y-px`
export const btnSecondary = `${btnBase} border border-line bg-white text-ink hover:border-ink`

/** Disabled-looking button for links that haven't been supplied yet. */
export function PendingButton({ label, hint }: { label: string; hint: string }) {
  return (
    <span
      role="note"
      title={hint}
      className={`${btnBase} cursor-not-allowed border border-dashed border-[#cfcfcf] bg-white text-muted`}
    >
      {label}
      <span className="rounded-full bg-mist px-2 py-0.5 text-[11px] font-medium text-muted">
        Placeholder
      </span>
    </span>
  )
}

/** Clearly labelled stand-in for a screenshot, cover or video that hasn't been supplied. */
export function Placeholder({
  label,
  path,
  icon = 'image',
  compact = false,
}: {
  label: string
  path?: string
  icon?: 'image' | 'video' | 'person'
  compact?: boolean
}) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[repeating-linear-gradient(135deg,#f5f5f5_0_10px,#efefef_10px_20px)] p-4 text-center">
      <span className="grid size-10 place-items-center rounded-full border border-line bg-white text-muted">
        <Icon name={icon} />
      </span>
      <span className="text-[13px] font-medium text-ink">{label}</span>
      {!compact && path && (
        <code className="max-w-full rounded bg-white/80 px-2 py-0.5 text-[11px] break-all text-muted">
          public/{path}
        </code>
      )}
    </div>
  )
}

export function Icon({ name, className = 'size-4' }: { name: string; className?: string }) {
  const p = {
    image: 'M4 5h16v14H4zM4 15l4-4 4 4 3-3 5 5M15 9.5a1.5 1.5 0 1 0 0-.01',
    video: 'M4 6h11v12H4zM15 10l5-3v10l-5-3',
    person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c1.5-4 4.5-6 8-6s6.5 2 8 6',
    play: 'M8 5v14l11-7z',
    close: 'M6 6l12 12M18 6L6 18',
    left: 'M15 5l-7 7 7 7',
    right: 'M9 5l7 7-7 7',
    arrow: 'M7 17L17 7M9 7h8v8',
    down: 'M12 5v14M6 13l6 6 6-6',
    mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
    menu: 'M4 8h16M4 16h16',
    apple:
      'M16.5 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.8-3-.8-1.6 0-3 .9-3.8 2.3-1.6 2.8-.4 6.9 1.2 9.2.8 1.1 1.7 2.3 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.2.9-1.3 1.3-2.5 1.3-2.6 0 0-2.5-1-2.5-3.8zM14.2 5.8c.6-.8 1.1-1.8 1-2.8-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.7-1 2.7 1 .1 2.1-.5 2.7-1.3z',
  }[name]
  const filled = name === 'play' || name === 'apple'
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={p} />
    </svg>
  )
}

const modalStack: object[] = []

/** Accessible modal: Esc to close, focus moves in and back, page scroll locked. */
export function Modal({
  open,
  onClose,
  label,
  children,
  dark = false,
  onKey,
}: {
  open: boolean
  onClose: () => void
  label: string
  children: ReactNode
  dark?: boolean
  onKey?: (e: KeyboardEvent) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const id = {}
    modalStack.push(id)
    const prev = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    ref.current?.focus()
    const handler = (e: KeyboardEvent) => {
      if (modalStack[modalStack.length - 1] !== id) return // only the top-most dialog reacts
      if (e.key === 'Escape') onClose()
      onKey?.(e)
    }
    window.addEventListener('keydown', handler)
    return () => {
      window.removeEventListener('keydown', handler)
      modalStack.splice(modalStack.indexOf(id), 1)
      document.body.style.overflow = prevOverflow
      prev?.focus()
    }
  }, [open, onClose, onKey])

  if (!open) return null
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 ${
        dark ? 'bg-black/90' : 'bg-black/40 backdrop-blur-sm'
      }`}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className="relative max-h-full w-full outline-none"
        onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      >
        {children}
      </div>
    </div>
  )
}

export function CloseButton({ onClick, light = false }: { onClick: () => void; light?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Close"
      className={`grid size-11 place-items-center rounded-full transition ${
        light ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-mist text-ink hover:bg-line'
      }`}
    >
      <Icon name="close" className="size-5" />
    </button>
  )
}
