import { useEffect, useState } from 'react'
import ReelCard from './ReelCard'
import { fetchYouTubeStats } from '../lib/youtubeStats'
import { assetUrl } from '../lib/asset'
import reel1Poster from '../assets/reel-1.webp'
import reel2Poster from '../assets/reel-2.webp'
import reel3Poster from '../assets/reel-3.webp'
import reel2Video from '../assets/reel2.mp4'

const API_KEY = import.meta.env.VITE_YT_API_KEY
const REFRESH_MS = 5 * 60 * 1000 // re-poll every 5 minutes while the page is open

// Fallback counts shown when the YouTube API key is unavailable or blocked.
// Reel 2 is not on YouTube and is always manual.
const reels = [
  {
    videoId: 'sbDRAsFKRms',
    poster: assetUrl(reel1Poster),
    posterWidth: 741,
    posterHeight: 1318,
    alt: 'Tutorial-style Minecraft YouTube Short showing a giant custom tree build.',
    views: '46.7K',
    likes: '1.2K',
  },
  {
    videoSrc: assetUrl(reel2Video),
    poster: assetUrl(reel2Poster),
    posterWidth: 720,
    posterHeight: 1280,
    alt: 'Relatable Minecraft meme reel made with the Create: Estrogen Mod — hook-driven clips and on-screen comments about trans girls, uploaded to Instagram.',
    views: '650K+',
    likes: '34K+',
  },
  {
    videoId: 'p0nJ6_oWiI4',
    poster: assetUrl(reel3Poster),
    posterWidth: 741,
    posterHeight: 1318,
    alt: 'Tutorial-style Minecraft YouTube Short featuring a 9×9 puzzle build.',
    views: '18K',
    likes: '1.1K',
  },
]

// Live YouTube view/like counts keyed by video id. Re-polls periodically.
function useYouTubeStats(ids) {
  const [stats, setStats] = useState({})
  const key = ids.join(',')
  useEffect(() => {
    const list = key ? key.split(',') : []
    if (!API_KEY || list.length === 0) return undefined
    let active = true
    const load = () =>
      fetchYouTubeStats(list, API_KEY)
        .then((data) => {
          if (active) setStats(data)
        })
        .catch(() => {
          /* keep fallback counts if the API is blocked or offline */
        })
    load()
    const timer = setInterval(load, REFRESH_MS)
    return () => {
      active = false
      clearInterval(timer)
    }
  }, [key])
  return stats
}

export default function FeaturedReels() {
  const statsIds = reels.map((r) => r.videoId).filter(Boolean)
  const liveStats = useYouTubeStats(statsIds)

  return (
    <section
      id="reels"
      aria-label="Reels"
      className="mx-auto w-[min(1180px,calc(100%_-_56px))] scroll-mt-[68px] px-1 pt-[69px] text-center max-md:scroll-mt-14 max-sm:pt-14 max-mobile:scroll-mt-[52px]"
    >
      <h2 className="text-[38px] font-extrabold leading-[1.34] text-white max-sm:text-[30px]">
        Reels
      </h2>
      <p className="mx-auto mt-3 max-w-[560px] text-base leading-[1.5] text-white/65">
        Short-form Minecraft edits built to hold attention from the first frame.
      </p>
      <div className="mt-12 grid grid-cols-3 gap-[30px] max-lg:mx-auto max-lg:max-w-[360px] max-lg:grid-cols-1 max-sm:mt-10 max-sm:max-w-[340px]">
        {reels.map((reel) => {
          const live = reel.videoId ? liveStats[reel.videoId] : undefined
          return (
            <ReelCard
              key={reel.videoId ?? reel.videoSrc}
              {...reel}
              views={live?.views ?? reel.views}
              likes={live?.likes ?? reel.likes}
            />
          )
        })}
      </div>
    </section>
  )
}
