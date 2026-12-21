import { useEffect, useRef, useState } from 'react'
import profilePhoto from '../assets/profile.webp'
import { assetUrl } from '../lib/asset'
import { scrollToSection } from '../lib/scroll'
import { trackEvent } from '../lib/analytics'
import VideoIcon from './VideoIcon'

const PHRASES = ['Good Vibes.', 'Reliable Content.']
const TYPE_SPEED = 110
const DELETE_SPEED = 55
const PAUSE_MS = 2600
const profileSrc = assetUrl(profilePhoto)

export default function Hero() {
  // Small animated kicker above the keyword H1. Starts with the full phrase so
  // first paint matches the design; cycles to the second phrase after a pause.
  const [display, setDisplay] = useState(PHRASES[0])
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e) => {
      setReduceMotion(e.matches)
      if (e.matches) {
        setDisplay(PHRASES[0])
        setIsDeleting(false)
        setPhraseIdx(0)
      }
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (reduceMotion) return undefined
    const phrase = PHRASES[phraseIdx]
    let timer

    if (!isDeleting) {
      if (display.length < phrase.length) {
        timer = setTimeout(
          () => setDisplay(phrase.slice(0, display.length + 1)),
          TYPE_SPEED,
        )
      } else {
        timer = setTimeout(() => setIsDeleting(true), PAUSE_MS)
      }
    } else if (display.length > 0) {
      timer = setTimeout(
        () => setDisplay(phrase.slice(0, display.length - 1)),
        DELETE_SPEED,
      )
    } else {
      timer = setTimeout(() => {
        setIsDeleting(false)
        setPhraseIdx((i) => (i + 1) % PHRASES.length)
      }, 250)
    }

    return () => clearTimeout(timer)
  }, [display, isDeleting, phraseIdx, reduceMotion])

  const heroRef = useRef(null)
  const sceneRef = useRef(null)

  // Subtle 3D tilt on the profile card that follows the pointer across the hero.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    if (window.matchMedia('(pointer: coarse)').matches) return undefined
    const scene = sceneRef.current
    const hero = heroRef.current
    if (!scene || !hero) return undefined

    let raf = 0
    let targetX = 0
    let targetY = 0

    const update = () => {
      raf = 0
      // upper-right is (1, -1) in normalized space
      const rotateY = targetX * 7
      const rotateX = -targetY * 7
      const distToUpperRight = Math.hypot(targetX - 1, targetY + 1)
      // 0 at upper-right corner, ~2.8 at opposite corner -> move back most at corner
      const back = Math.max(0, 1 - distToUpperRight / 2.6) * -22
      const tx = targetX * 8
      const ty = targetY * 8
      scene.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(${tx}px, ${ty}px, ${back}px)`
    }

    let leaveTimer = 0

    const onMove = (e) => {
      if (leaveTimer) {
        clearTimeout(leaveTimer)
        leaveTimer = 0
      }
      scene.style.transition = 'transform 0.08s linear'
      const rect = hero.getBoundingClientRect()
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      if (!raf) raf = requestAnimationFrame(update)
    }

    const onLeave = () => {
      targetX = 0
      targetY = 0
      scene.style.transition = 'transform 1.5s cubic-bezier(0.455, 0.03, 0.515, 0.955)'
      if (!raf) raf = requestAnimationFrame(update)
      leaveTimer = window.setTimeout(() => {
        scene.style.transition = ''
      }, 1500)
    }

    hero.addEventListener('mousemove', onMove)
    hero.addEventListener('mouseleave', onLeave)
    return () => {
      hero.removeEventListener('mousemove', onMove)
      hero.removeEventListener('mouseleave', onLeave)
      if (raf) cancelAnimationFrame(raf)
      if (leaveTimer) clearTimeout(leaveTimer)
    }
  }, [])

  const onWorkClick = (e) => {
    e.preventDefault()
    trackEvent('work_scroll', { location: 'hero' })
    scrollToSection('reels')
  }

  const onServicesClick = (e) => {
    e.preventDefault()
    trackEvent('services_scroll', { location: 'hero' })
    scrollToSection('services')
  }

  return (
    <section
      ref={heroRef}
      className="relative mx-auto mt-[69px] flex w-[min(1180px,calc(100%_-_56px))] items-center justify-between gap-10 overflow-hidden rounded-[36px] border border-white/70 bg-[linear-gradient(150deg,#fffafc_0%,#fdeef7_45%,#eef6fe_100%)] px-14 pb-[60px] pt-14 shadow-panel max-lg:mt-8 max-lg:flex-col max-lg:px-7 max-lg:pb-11 max-lg:pt-10 max-lg:text-center max-sm:mt-5 max-sm:rounded-[28px] max-sm:px-5 max-sm:pb-10 max-sm:pt-9"
    >
      {/* soft aurora glow in the panel corners for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-[120px] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(189,224,248,0.55),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[140px] -left-[100px] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(255,215,230,0.6),transparent_70%)]"
      />

      <div className="relative z-[2] max-w-[560px] max-lg:max-w-full">
        <span className="mb-4 inline-block rounded-[20px] bg-brand-light px-4 py-[6px] text-[13px] font-semibold leading-[17px] text-brand-deep">
          Minecraft Thumbnails from $5
        </span>

        <div
          aria-hidden="true"
          className="flex min-h-[22px] items-center text-[15px] font-semibold leading-tight text-brand-deep max-lg:justify-center"
        >
          <span className="inline-flex flex-nowrap">
            {display.split('').map((ch, i) => (
              <span
                key={`${phraseIdx}-${i}-${ch}`}
                className="inline-block animate-char-in opacity-0 will-change-transform motion-reduce:animate-none motion-reduce:opacity-100"
                style={{ animationDelay: `${i * 0.02}s` }}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </span>
          <span className="ml-1 inline-block h-[1.1em] w-[2px] shrink-0 animate-cursor-blink rounded-[1px] bg-brand-deep align-middle motion-reduce:animate-none" />
        </div>

        <h1 className="mt-2 text-[44px] font-extrabold leading-[1.12] text-ink max-sm:text-[clamp(28px,8.6vw,36px)]">
          Minecraft Thumbnail Maker for Creators Who Want Clicks
        </h1>

        <p className="mt-5 max-w-[480px] text-[17px] leading-[1.6] text-muted max-lg:mx-auto max-sm:text-base">
          Hi, I'm Nix — a Minecraft thumbnail maker and video editor who turns
          your videos and ideas into high-retention Shorts, Reels, and custom
          Minecraft thumbnails that earn clicks. With a focus on quality and clear
          communication, I help creators pair every video with visuals that fit
          their channel and stand out in crowded feeds — in English and Spanish.
          Let's grow your channel together!
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 max-lg:justify-center">
          <a
            href="#reels"
            onClick={onWorkClick}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-[14px] bg-dark px-7 py-4 text-[15px] font-semibold leading-[20px] text-white shadow-dark transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_42px_-10px_rgba(31,36,48,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark"
          >
            <VideoIcon />
            View My Work
          </a>
          <a
            href="#services"
            onClick={onServicesClick}
            className="inline-flex items-center gap-1.5 rounded-md text-[15px] font-semibold leading-[20px] text-brand-deep underline-offset-4 transition-colors hover:text-[#9d174d] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-deep"
          >
            Services &amp; pricing <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <div className="relative z-[2] h-[420px] w-[420px] [perspective:900px] [transform-style:preserve-3d] max-lg:mt-12 max-lg:aspect-square max-lg:h-auto max-lg:w-[min(420px,100%)] max-sm:mt-10 max-sm:w-[min(340px,100%)]">
        <div
          ref={sceneRef}
          className="relative h-full w-full [transform-style:preserve-3d] will-change-transform"
        >
          <div className="relative flex h-full w-full items-center justify-center rounded-[32px] bg-white p-5 shadow-[0_34px_70px_-24px_rgba(151,116,178,0.5),0_12px_28px_-16px_rgba(0,0,0,0.12)]">
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[24px] bg-[linear-gradient(140deg,#ffd7e6_0%,#f6d2ef_30%,#d9d3f3_62%,#bfe0f8_100%)]">
              <div
                className="absolute left-[24%] top-[20%] z-[1] h-[60%] w-[52%] after:pointer-events-none after:absolute after:inset-0 after:bg-cover after:bg-top after:bg-no-repeat after:blur-[4px] after:content-[''] after:[background-image:var(--pfp)] after:[mask-image:linear-gradient(to_bottom,transparent_70%,#000_88%,transparent_100%)]"
                style={{ '--pfp': `url(${profileSrc})` }}
              >
                <img
                  src={profileSrc}
                  alt="Nix's Minecraft avatar"
                  width={640}
                  height={640}
                  fetchPriority="high"
                  decoding="async"
                  draggable="false"
                  className="h-full w-full object-cover object-top [mask-image:linear-gradient(to_bottom,#000_82%,transparent_100%)]"
                />
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-[56.6%] top-[17.9%] z-[3] inline-block select-none font-emoji text-[37px] leading-[1.08]"
              >
                ❄️
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-[17.3%] top-[69.5%] z-[3] inline-block select-none font-emoji text-[37px] leading-[1.08]"
              >
                🌸
              </span>
              <div className="absolute bottom-[18px] z-[2] rounded-[20px] bg-white px-[26px] py-[11px] text-base font-bold leading-[21px] text-brand-deep shadow-[0_12px_26px_-8px_rgba(151,116,178,0.5)]">
                @NixTheVixen
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
