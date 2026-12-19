import { useEffect } from 'react'
import { createPortal } from 'react-dom'

const panelStyles = {
  panel:
    'relative max-h-[85vh] w-[min(520px,100%)] animate-modal-up overflow-y-auto rounded-[28px] bg-white px-[42px] pb-[38px] pt-11 text-ink shadow-[0_40px_80px_-24px_rgba(31,36,48,0.4),0_12px_30px_-18px_rgba(0,0,0,0.15)] motion-reduce:[animation-duration:0.01ms] max-sm:rounded-[22px] max-sm:px-6 max-sm:pb-[30px] max-sm:pt-9 [&>p+p]:mt-[18px] [&>p]:text-base [&>p]:leading-[1.7] [&>p]:text-muted',
  media:
    'relative w-auto max-w-[min(1100px,100%)] animate-modal-up overflow-hidden rounded-[18px] shadow-[0_40px_80px_-24px_rgba(0,0,0,0.6)] motion-reduce:[animation-duration:0.01ms] [&:fullscreen]:flex [&:fullscreen]:h-screen [&:fullscreen]:w-screen [&:fullscreen]:max-w-none [&:fullscreen]:items-center [&:fullscreen]:justify-center [&:fullscreen]:rounded-none [&:fullscreen]:bg-black [&:fullscreen]:shadow-none',
}

export default function Modal({ open, onClose, children, variant = 'panel', label }) {
  // Close on Escape and lock background scroll while open.
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[10000] flex animate-modal-in items-center justify-center bg-black/0 p-6 motion-reduce:[animation-duration:0.01ms]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
        className={panelStyles[variant]}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-none bg-brand-light p-0 text-brand transition duration-150 hover:scale-105 hover:bg-[#ffd0e0]"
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
        </button>
        {children}
      </div>
    </div>,
    document.body,
  )
}
