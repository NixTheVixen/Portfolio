import { useEffect, useRef, useState } from 'react'

// Feather icons (MIT-licensed, royalty-free) — inlined so there are no external deps.
function EyeIcon() {
  return (
    <svg
      className="h-[15px] w-[15px] shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg className="h-[15px] w-[15px] shrink-0 text-brand" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 21s-7.5-5-10-10A5 5 0 0 1 12 6a5 5 0 0 1 10 5c-2.5 5-10 10-10 10z" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg className="ml-1 h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

export default function ReelCard({
  videoId,
  videoSrc,
  poster,
  posterWidth,
  posterHeight,
  alt,
  views,
  likes,
}) {
  const cardRef = useRef(null)
  const videoRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [userPlayed, setUserPlayed] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e) => setReduceMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Below-the-fold media is only mounted once the card reaches the viewport.
  useEffect(() => {
    const el = cardRef.current
    if (!el) return undefined
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return undefined
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const shouldLoadMedia = inView && (!reduceMotion || userPlayed)
  const showPlayButton = !shouldLoadMedia && reduceMotion && inView

  // Autoplay can be attempted before the browser is ready; retry muted playback
  // as soon as the video has data available.
  useEffect(() => {
    const v = videoRef.current
    if (!v || !shouldLoadMedia) return undefined
    const tryPlay = () => {
      v.muted = true
      v.play().catch(() => {})
    }
    tryPlay()
    v.addEventListener('loadeddata', tryPlay)
    return () => v.removeEventListener('loadeddata', tryPlay)
  }, [videoSrc, shouldLoadMedia])

  return (
    <div ref={cardRef} className="group text-left [backface-visibility:hidden]">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[18px] bg-[#1e2433] shadow-[0_18px_40px_-18px_rgba(31,36,48,0.55)] transition-shadow duration-200 group-hover:shadow-[0_26px_50px_-18px_rgba(31,36,48,0.6)]">
        <img
          src={poster}
          alt={showPlayButton || shouldLoadMedia ? '' : alt}
          width={posterWidth}
          height={posterHeight}
          loading="lazy"
          decoding="async"
          draggable="false"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {shouldLoadMedia ? (
          videoId ? (
            <iframe
              className="absolute inset-0 h-full w-full border-0 bg-black"
              data-cursor="native"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&playsinline=1&loop=1&playlist=${videoId}&rel=0`}
              aria-label={`Video: ${alt}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full bg-black object-cover"
              data-cursor="native"
              src={videoSrc}
              poster={poster}
              width={posterWidth}
              height={posterHeight}
              muted
              playsInline
              autoPlay
              loop
              controls
              preload="metadata"
              aria-label={`Video: ${alt}`}
            />
          )
        ) : showPlayButton ? (
          <button
            type="button"
            onClick={() => setUserPlayed(true)}
            aria-label={`Play video: ${alt}`}
            className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/25 transition-colors hover:bg-black/35 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
          >
            <span
              aria-hidden="true"
              className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-dark shadow-lg"
            >
              <PlayIcon />
            </span>
          </button>
        ) : null}
      </div>

      <div className="mx-auto mt-[18px] flex w-fit flex-col items-end gap-[5px] text-[13px] font-bold leading-[17px] text-white/65">
        <span className="inline-flex items-center gap-[5px]">
          <span className="sr-only">{views} views</span>
          <span aria-hidden="true" className="inline-flex items-center gap-[5px]">
            <EyeIcon />
            {views}
          </span>
        </span>
        <span className="inline-flex items-center gap-[5px]">
          <span className="sr-only">{likes} likes</span>
          <span aria-hidden="true" className="inline-flex items-center gap-[5px]">
            <HeartIcon />
            {likes}
          </span>
        </span>
      </div>
    </div>
  )
}
