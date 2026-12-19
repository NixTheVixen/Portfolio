import { useEffect, useState } from 'react'
import ReelCard from './ReelCard'
import { fetchYouTubeStats } from '../lib/youtubeStats'
import reel1Poster from '../assets/reel-1.jpg'
import reel2Poster from '../assets/reel-2.jpg'
import reel3Poster from '../assets/reel-3.jpg'
import reel2Video from '../assets/reel2.mp4'

const API_KEY = import.meta.env.VITE_YT_API_KEY
const REFRESH_MS = 5 * 60 * 1000 // re-poll every 5 minutes while the page is open

// Figures below are the design defaults from Portfolio.figcraft; reels linked
// to YouTube override them with live view/like counts when the API key works.
const reels = [
  {
    videoId: 'sbDRAsFKRms',
    poster: reel1Poster,
    views: '46.7K',
    likes: '1.2K',
  },
  {
    videoSrc: reel2Video,
    poster: reel2Poster,
    views: '656K',
    likes: '34K',
  },
  {
    videoId: 'p0nJ6_oWiI4',
    poster: reel3Poster,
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
        .catch((err) => console.warn('YouTube stats fetch failed:', err))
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
      className="mx-auto w-[min(1180px,calc(100%_-_56px))] px-1 pt-[69px] text-center max-sm:pt-14"
    >
      <h2 className="text-[38px] font-extrabold leading-[1.34] text-white max-sm:text-[30px]">
        Reels
      </h2>
      <div className="mt-14 grid grid-cols-3 gap-[30px] max-lg:mx-auto max-lg:max-w-[360px] max-lg:grid-cols-1 max-sm:mt-10 max-sm:max-w-[340px]">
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
