import { useEffect, useState } from 'react'
import Modal from './Modal'
import thumb1 from '../assets/thumb-1.jpg'
import thumb2 from '../assets/thumb-2.jpg'
import thumb3 from '../assets/thumb-3.jpg'
import thumb4 from '../assets/thumb-4.jpg'

const thumbnails = [thumb1, thumb2, thumb3, thumb4]

function ExpandIcon() {
  return (
    <svg
      className="block h-3.5 w-3.5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
    </svg>
  )
}

function CompressIcon() {
  return (
    <svg
      className="block h-3.5 w-3.5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
    </svg>
  )
}

export default function Thumbnails() {
  const [active, setActive] = useState(null)
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const close = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    setActive(null)
  }

  const toggleFullscreen = (e) => {
    const panel = e.currentTarget.closest('[role="dialog"]')
    if (!panel) return
    if (document.fullscreenElement === panel) {
      document.exitFullscreen().catch(() => {})
    } else {
      panel.requestFullscreen().catch(() => {})
    }
  }

  return (
    <section
      aria-label="Thumbnails"
      className="mx-auto w-[min(1180px,calc(100%_-_56px))] px-1 pb-[69px] pt-[69px] text-center max-sm:pb-12 max-sm:pt-12"
    >
      <h2 className="text-[38px] font-extrabold leading-[1.34] text-white max-sm:text-[30px]">
        Thumbnails
      </h2>
      <div className="mt-[69px] grid grid-cols-2 gap-7 max-sm:mt-10 max-sm:grid-cols-1 max-sm:gap-5">
        {thumbnails.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Enlarge thumbnail ${i + 1}`}
            className="block cursor-pointer overflow-hidden rounded-[18px]"
          >
            <img
              src={src}
              alt=""
              draggable="false"
              className="aspect-[573/323] h-auto w-full rounded-[18px] object-cover transition-transform duration-300 hover:scale-[1.02]"
            />
          </button>
        ))}
      </div>

      <Modal open={active !== null} onClose={close} variant="media" label="Thumbnail preview">
        {active !== null && (
          <>
            <img
              src={thumbnails[active]}
              alt=""
              draggable="false"
              className={
                isFullscreen
                  ? 'block h-screen w-screen max-h-none max-w-none rounded-none object-contain'
                  : 'block max-h-[90vh] w-auto max-w-full rounded-[18px] object-contain'
              }
            />
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'View fullscreen'}
              className="absolute bottom-3 right-3 z-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-none bg-brand-light p-0 text-brand transition duration-150 hover:scale-105 hover:bg-[#ffd0e0]"
            >
              {isFullscreen ? <CompressIcon /> : <ExpandIcon />}
            </button>
          </>
        )}
      </Modal>
    </section>
  )
}
