import ReelCard from './ReelCard'
import reel1Poster from '../assets/reel-1.webp'
import reel2Poster from '../assets/reel-2.webp'
import reel3Poster from '../assets/reel-3.webp'
import reel2Video from '../assets/reel2.mp4'

// View and like counts are maintained manually.
const reels = [
  {
    videoId: 'sbDRAsFKRms',
    poster: reel1Poster,
    posterWidth: 741,
    posterHeight: 1318,
    label: 'Minecraft short reel 1',
    views: '46.7K',
    likes: '1.2K',
  },
  {
    videoSrc: reel2Video,
    poster: reel2Poster,
    posterWidth: 720,
    posterHeight: 1280,
    label: 'Minecraft meme reel 2',
    views: '656K',
    likes: '34K',
  },
  {
    videoId: 'p0nJ6_oWiI4',
    poster: reel3Poster,
    posterWidth: 741,
    posterHeight: 1318,
    label: 'Minecraft short reel 3',
    views: '18K',
    likes: '1.1K',
  },
]

export default function FeaturedReels() {
  return (
    <section
      id="reels"
      aria-label="Reels"
      className="mx-auto w-[min(1180px,calc(100%_-_56px))] scroll-mt-[68px] px-1 pt-[69px] text-center max-md:scroll-mt-14 max-sm:pt-14 max-mobile:scroll-mt-[52px]"
    >
      <h2 className="text-[38px] font-extrabold leading-[1.34] text-white max-sm:text-[30px]">
        Reels
      </h2>
      <div className="mt-14 grid grid-cols-3 gap-[30px] max-lg:mx-auto max-lg:max-w-[360px] max-lg:grid-cols-1 max-sm:mt-10 max-sm:max-w-[340px]">
        {reels.map((reel) => (
          <ReelCard key={reel.videoId ?? reel.videoSrc} {...reel} />
        ))}
      </div>
    </section>
  )
}
