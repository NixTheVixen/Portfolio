import { useEffect, useState } from 'react'
import Modal from './Modal'
import { assetUrl } from '../lib/asset'
import thumb1Small from '../assets/thumb-1-800.webp'
import thumb1Large from '../assets/thumb-1-1600.webp'
import thumb2Small from '../assets/thumb-2-800.webp'
import thumb2Large from '../assets/thumb-2-1600.webp'
import thumb3Small from '../assets/thumb-3-800.webp'
import thumb3Large from '../assets/thumb-3-1600.webp'
import thumb4Small from '../assets/thumb-4-800.webp'
import thumb4Large from '../assets/thumb-4-1600.webp'

// Alt texts describe each thumbnail; there are no visible titles/captions.
const thumbnails = [
  {
    small: assetUrl(thumb1Small),
    large: assetUrl(thumb1Large),
    alt: 'Minecraft thumbnail: a character with hard highlights and a soft inner glow stands before Warped Planks on the left, while on the right a creeper farm is showcased behind two GUIs — one full of stacks of iron blocks and ingots, and the other holding stacks of gunpowder and string.',
  },
  {
    small: assetUrl(thumb2Small),
    large: assetUrl(thumb2Large),
    alt: 'Minecraft thumbnail: a character on the left with hard highlights, a soft inner glow, and a sparkling sword in hand; in the center, a house with highlighted roofing and god rays sits beneath a full moon partly covered by clouds, with a flock of bats flying behind.',
  },
  {
    small: assetUrl(thumb3Small),
    large: assetUrl(thumb3Large),
    alt: "Minecraft thumbnail: a character on the left with hard highlights and a soft inner glow reaches for a floating pink bundle with highlights, sparkles, and yellow radial beams behind it; in the background, mountains surround a Netherite-armored character raising a spear, two villager heads sit at bottom right, and red text reads 'BUNDLE SMP'.",
  },
  {
    small: assetUrl(thumb4Small),
    large: assetUrl(thumb4Large),
    alt: 'Minecraft thumbnail: a wide-eyed character in the center-left with yellow hard highlights and a soft inner glow, motion streaks trailing right, is pulled toward a black hole with a yellow event horizon that swirls the background along with a pig and three dirt blocks.',
  },
]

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

  const activeThumb = active !== null ? thumbnails[active] : null

  return (
    <section
      aria-label="Thumbnails"
      className="mx-auto w-[min(1180px,calc(100%_-_56px))] px-1 pb-[69px] pt-[69px] text-center max-sm:pb-12 max-sm:pt-12"
    >
      <h2 className="text-[38px] font-extrabold leading-[1.34] text-white max-sm:text-[30px]">
        Thumbnails
      </h2>
      <p className="mx-auto mt-3 max-w-[560px] text-base leading-[1.5] text-white/65">
        Click-worthy designs for Minecraft YouTube thumbnails—made to stand out in a crowded feed.
      </p>
      <div className="mt-12 grid grid-cols-2 gap-7 max-sm:mt-10 max-sm:grid-cols-1 max-sm:gap-5">
        {thumbnails.map((thumb, i) => (
          <button
            key={thumb.large}
            type="button"
            onClick={() => setActive(i)}
            className="block cursor-pointer overflow-hidden rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-deep"
          >
            <img
              src={thumb.large}
              srcSet={`${thumb.small} 800w, ${thumb.large} 1600w`}
              sizes="(max-width: 639px) calc(100vw - 56px), (max-width: 1180px) calc(50vw - 70px), 573px"
              width={1600}
              height={900}
              alt={thumb.alt}
              loading="lazy"
              decoding="async"
              draggable="false"
              className="aspect-[573/323] h-auto w-full rounded-[18px] object-cover transition-transform duration-300 hover:scale-[1.02]"
            />
          </button>
        ))}
      </div>

      <Modal open={active !== null} onClose={close} variant="media" label="Thumbnail preview">
        {activeThumb && (
          <>
            <img
              src={activeThumb.large}
              width={1600}
              height={900}
              alt={activeThumb.alt}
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
              className="group absolute bottom-1 right-1 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-none bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand-deep"
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-light text-brand transition duration-150 group-hover:scale-105 group-hover:bg-[#ffd0e0]"
              >
                {isFullscreen ? <CompressIcon /> : <ExpandIcon />}
              </span>
            </button>
          </>
        )}
      </Modal>
    </section>
  )
}
