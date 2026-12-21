import { useState } from 'react'
import PawIcon from './PawIcon'
import Modal from './Modal'
import { scrollToSection } from '../lib/scroll'
import { trackEvent } from '../lib/analytics'

const links = [
  { label: 'Work', type: 'scroll' },
  { label: 'Process', type: 'modal', modal: 'process' },
  { label: 'About', type: 'modal', modal: 'about' },
]

export default function Navbar() {
  // which modal is open: 'process' | 'about' | null
  const [openModal, setOpenModal] = useState(null)
  const close = () => setOpenModal(null)

  const onWorkClick = (e) => {
    e.preventDefault()
    trackEvent('work_scroll', { location: 'navbar' })
    scrollToSection('reels')
  }

  const itemClass =
    'flex h-full cursor-pointer items-center px-9 transition-colors duration-150 hover:text-brand-deep focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand-deep max-md:px-6 max-mobile:px-2.5 max-micro:px-1.5'

  return (
    <nav className="sticky top-0 z-[100] flex h-[68px] w-full items-center bg-[#f2f2f4] max-md:h-14 max-mobile:h-[52px]">
      <div className="mx-auto flex h-full w-[min(1180px,calc(100%_-_56px))] items-center justify-between px-1 max-md:px-1.5 max-phone:w-[calc(100%_-_24px)] max-phone:px-0">
        <a
          href="/"
          aria-label="Nix — back to top"
          className="flex shrink-0 items-center gap-2.5 rounded-full text-xl font-extrabold leading-[27px] text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-deep max-md:text-[17px] max-mobile:gap-2 max-mobile:text-[15px] max-micro:gap-0 max-micro:text-[0px]"
        >
          <span className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#fb7bab,#f472a0)] shadow-[0_6px_16px_-4px_rgba(244,114,160,0.55)] max-md:h-8 max-md:w-8 max-mobile:h-7 max-mobile:w-7 max-micro:h-6 max-micro:w-6">
            <PawIcon />
          </span>{' '}
          NIX.
        </a>

        <ul className="flex h-full list-none items-stretch font-medium text-ink max-md:text-sm max-mobile:text-[12.5px] max-micro:text-xs">
          {links.map((link) => (
            <li key={link.label} className="flex h-full">
              {link.type === 'scroll' ? (
                <a
                  href="#reels"
                  onClick={onWorkClick}
                  data-cursor="pink"
                  className={itemClass}
                >
                  {link.label}
                </a>
              ) : (
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setOpenModal(link.modal)}
                  data-cursor="pink"
                  className={itemClass}
                >
                  {link.label}
                </button>
              )}
            </li>
          ))}
        </ul>

        <a
          href="https://ytjobs.co/talent/profile/588939?r=618"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="pink"
          onClick={() => trackEvent('ytjobs_click', { location: 'navbar' })}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[30px] bg-[linear-gradient(135deg,#fb7bab,#f472a0)] px-6 py-[11px] text-base font-semibold leading-[21px] text-dark shadow-pink transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-6px_rgba(244,114,160,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-deep max-md:min-h-11 max-md:px-4 max-md:py-[9px] max-md:text-sm max-mobile:px-2.5 max-mobile:py-[7px] max-mobile:text-[12.5px] max-micro:px-2 max-micro:text-xs"
        >
          Hire Me
        </a>
      </div>

      <Modal
        open={openModal === 'about'}
        onClose={close}
        title="Meet Nix — Minecraft Thumbnail Designer & Video Editor"
      >
        <p>
          I started editing videos years ago just for fun, not really knowing
          how important that skill would become. Nowadays, I'm turning that
          passion into a viable career, one edit and thumbnail at a time.
        </p>
        <p>
          I'm aiming to grow and build great work relationships—and even
          friendships. My priorities are quality, consistency, communication and
          growth, whether I'm designing custom Minecraft thumbnails or editing
          your next reel.
        </p>
      </Modal>

      <Modal open={openModal === 'process'} onClose={close} title="My Process">
        <p>
          My process starts with audio corrections, color grading and image
          enhancement, if needed.
        </p>
        <p>
          Then I use cuts to get your point across with minimal time wasted.
        </p>
        <p>
          After that, I add graphics to better demonstrate what's being explained
          in your reels, followed by clean animations that catch the viewer's eye.
        </p>
        <p>
          As a very important step, I add text and subtitles as requested,
          highlighting key aspects of your speech.
        </p>
        <p>
          Last but not least, I add fitting music and sound effects that make
          your viewers want to stay for the whole thing.
        </p>
      </Modal>
    </nav>
  )
}
