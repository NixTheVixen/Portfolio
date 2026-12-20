import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'

const panelStyles = {
  panel:
    'relative max-h-[85vh] w-[min(520px,100%)] animate-modal-up overflow-y-auto rounded-[28px] bg-white px-[42px] pb-[38px] pt-11 text-ink shadow-[0_40px_80px_-24px_rgba(31,36,48,0.4),0_12px_30px_-18px_rgba(0,0,0,0.15)] motion-reduce:[animation-duration:0.01ms] max-sm:rounded-[22px] max-sm:px-6 max-sm:pb-[30px] max-sm:pt-9 [&>p+p]:mt-[18px] [&>p]:text-base [&>p]:leading-[1.7] [&>p]:text-muted',
  media:
    'relative w-auto max-w-[min(1100px,100%)] animate-modal-up overflow-hidden rounded-[18px] shadow-[0_40px_80px_-24px_rgba(0,0,0,0.6)] motion-reduce:[animation-duration:0.01ms] [&:fullscreen]:flex [&:fullscreen]:h-screen [&:fullscreen]:w-screen [&:fullscreen]:max-w-none [&:fullscreen]:items-center [&:fullscreen]:justify-center [&:fullscreen]:rounded-none [&:fullscreen]:bg-black [&:fullscreen]:shadow-none',
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, video[controls], iframe, [tabindex]:not([tabindex="-1"])'

export default function Modal({ open, onClose, children, variant = 'panel', label, title }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const onCloseRef = useRef(onClose)
  const headingId = useId()

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  // While open: lock scroll, make the page behind inert, move focus into the
  // dialog, trap Tab inside it, close on Escape, and restore focus afterwards.
  useEffect(() => {
    if (!open) return undefined
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const root = document.getElementById('root')
    root?.setAttribute('inert', '')
    root?.setAttribute('aria-hidden', 'true')
    document.body.style.overflow = 'hidden'

    const focusFrame = requestAnimationFrame(() => closeRef.current?.focus())

    const getFocusable = () => {
      const panel = panelRef.current
      if (!panel) return []
      return [...panel.querySelectorAll(FOCUSABLE)].filter(
        (el) => el.getClientRects().length > 0 && !el.hasAttribute('disabled'),
      )
    }

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onCloseRef.current?.()
        return
      }
      if (e.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const items = getFocusable()
      if (items.length === 0) {
        e.preventDefault()
        panel.focus()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (e.shiftKey) {
        if (active === first || !panel.contains(active)) {
          e.preventDefault()
          last.focus()
        }
      } else if (active === last || !panel.contains(active)) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey, true)
    return () => {
      cancelAnimationFrame(focusFrame)
      document.removeEventListener('keydown', onKey, true)
      document.body.style.overflow = ''
      root?.removeAttribute('inert')
      root?.removeAttribute('aria-hidden')
      previous?.focus?.({ preventScroll: true })
    }
  }, [open])

  if (!open) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[10000] flex animate-modal-in items-center justify-center bg-black/0 p-6 motion-reduce:[animation-duration:0.01ms]"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title ? undefined : label}
        aria-labelledby={title ? headingId : undefined}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className={`${panelStyles[variant]} focus:outline-none`}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="group absolute right-1 top-1 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-none bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand-deep"
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-light text-brand transition duration-150 group-hover:scale-105 group-hover:bg-[#ffd0e0]"
          >
            <svg
              className="block h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </span>
        </button>
        {title && (
          <h2 id={headingId} className="mb-4 pr-10 text-2xl font-extrabold leading-tight text-ink">
            {title}
          </h2>
        )}
        {children}
      </div>
    </div>,
    document.body,
  )
}
