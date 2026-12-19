import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import PawIcon from './PawIcon'
import Modal from './Modal'
import { scrollToBezier } from '../lib/scroll'

const links = ['Work', 'Process', 'About']
const triggers = { Process: 'process', About: 'about' }

export default function Navbar() {
  // which modal is open: 'process' | 'about' | null
  const [openModal, setOpenModal] = useState(null)
  const navRef = useRef(null)
  const close = () => setOpenModal(null)

  const handleNav = (link) => {
    if (link === 'Work') {
      const el = document.getElementById('reels')
      if (!el) return
      const offset = navRef.current ? navRef.current.offsetHeight : 0
      scrollToBezier(el.getBoundingClientRect().top + window.scrollY - offset)
    } else if (triggers[link]) {
      setOpenModal(triggers[link])
    }
  }

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-[100] flex h-[68px] w-full items-center bg-white/50 backdrop-blur-[3px] max-md:h-14 max-mobile:h-[52px]"
    >
      <div className="mx-auto flex h-full w-[min(1180px,calc(100%_-_56px))] items-center justify-between px-1 max-md:px-1.5 max-phone:w-[calc(100%_-_24px)] max-phone:px-0">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 text-xl font-extrabold leading-[27px] text-ink max-md:text-[17px] max-mobile:gap-2 max-mobile:text-[15px] max-micro:gap-0 max-micro:text-[0px]"
        >
          <span className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#fb7bab,#f472a0)] shadow-[0_6px_16px_-4px_rgba(244,114,160,0.55)] max-md:h-8 max-md:w-8 max-mobile:h-7 max-mobile:w-7 max-micro:h-6 max-micro:w-6">
            <PawIcon />
          </span>{' '}
          NIX.
        </Link>

        <ul className="flex h-full list-none items-stretch font-medium text-[#444] max-md:text-sm max-mobile:text-[12.5px] max-micro:text-xs">
          {links.map((link) => (
            <li
              key={link}
              onClick={() => handleNav(link)}
              data-cursor="pink"
              className="flex h-full cursor-pointer items-center px-9 transition-colors duration-150 hover:text-brand max-md:px-6 max-mobile:px-2.5 max-micro:px-1.5"
            >
              {link}
            </li>
          ))}
        </ul>

        <a
          href="https://ytjobs.co/talent/profile/588939?r=618"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="pink"
          className="shrink-0 cursor-pointer rounded-[30px] bg-[linear-gradient(135deg,#fb7bab,#f472a0)] px-6 py-[11px] text-base font-semibold leading-[21px] text-white shadow-pink transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-6px_rgba(244,114,160,0.6)] max-md:px-4 max-md:py-[9px] max-md:text-sm max-mobile:px-2.5 max-mobile:py-[7px] max-mobile:text-[12.5px] max-micro:px-2 max-micro:text-xs"
        >
          Hire Me
        </a>
      </div>

      <Modal open={openModal === 'about'} onClose={close}>
        <p>
          I started editing videos years ago just for fun, not really knowing
          how important of a skill that was. Nowadays, I'm beginning to look at
          editing as a very viable job opportunity.
        </p>
        <p>
          Aiming to grow and build great work relationships, and even
          friendships. My priorities are quality, consistency, communication and
          growth.
        </p>
      </Modal>

      <Modal open={openModal === 'process'} onClose={close}>
        <p>
          My process starts with audio corrections, color grading and image
          enhancement, if needed.
        </p>
        <p>
          Followed by cuts to make your content get the point across with
          minimal time wasted.
        </p>
        <p>
          Then, I apply graphics to better demonstrate what's being explained in
          your reels, followed by nice animations to catch the eye of the
          viewer.
        </p>
        <p>
          As a very important step, I add text and subtitles as requested by the
          client, highlighting key aspects of your speech.
        </p>
        <p>
          Last but not least, I add fitting music and sound effects that make
          your viewers want to stay for the whole thing.
        </p>
      </Modal>
    </nav>
  )
}
