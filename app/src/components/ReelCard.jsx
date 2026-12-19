import { useEffect, useRef } from 'react'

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

export default function ReelCard({ videoId, videoSrc, poster, views, likes }) {
  const videoRef = useRef(null)

  // Autoplay can be attempted before the browser is ready; retry muted playback
  // as soon as the video has data available.
  useEffect(() => {
    const v = videoRef.current
    if (!v) return undefined
    const tryPlay = () => {
      v.muted = true
      v.play().catch(() => {})
    }
    tryPlay()
    v.addEventListener('loadeddata', tryPlay)
    return () => v.removeEventListener('loadeddata', tryPlay)
  }, [videoSrc])

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <div className="group text-left [backface-visibility:hidden]">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[18px] bg-[#1e2433] shadow-[0_18px_40px_-18px_rgba(31,36,48,0.55)] transition-shadow duration-200 group-hover:shadow-[0_26px_50px_-18px_rgba(31,36,48,0.6)]">
        <img
          src={poster}
          alt=""
          draggable="false"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {videoId ? (
          <iframe
            className="absolute inset-0 h-full w-full border-0 bg-black"
            data-cursor="native"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&playsinline=1&loop=1&playlist=${videoId}&rel=0`}
            aria-label="Reel video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <video
            ref={videoRef}
            onClick={togglePlay}
            className="absolute inset-0 h-full w-full bg-black object-cover"
            data-cursor="native"
            src={videoSrc}
            poster={poster}
            muted
            playsInline
            autoPlay
            loop
          />
        )}
      </div>

      <div className="mx-auto mt-[18px] flex w-fit flex-col items-end gap-[5px] text-[13px] font-bold leading-[17px] text-white/65">
        <span className="inline-flex items-center gap-[5px]">
          <EyeIcon />
          {views}
        </span>
        <span className="inline-flex items-center gap-[5px]">
          <HeartIcon />
          {likes}
        </span>
      </div>
    </div>
  )
}
