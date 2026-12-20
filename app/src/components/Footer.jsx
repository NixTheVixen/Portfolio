import PawIcon from './PawIcon'
import { DiscordIcon, InstagramIcon, YouTubeIcon } from './SocialIcons'
import { trackEvent } from '../lib/analytics'
import { DISCORD_URL, INSTAGRAM_URL, YOUTUBE_URL } from '../data/site'

const socials = [
  { label: 'Discord', url: DISCORD_URL, Icon: DiscordIcon, event: 'discord_click' },
  { label: 'YouTube', url: YOUTUBE_URL, Icon: YouTubeIcon, event: 'youtube_click' },
  { label: 'Instagram', url: INSTAGRAM_URL, Icon: InstagramIcon, event: 'instagram_click' },
]

export default function Footer() {
  return (
    <footer className="flex h-[72px] items-stretch bg-footer max-compact:h-auto">
      <div className="mx-auto grid h-full w-[min(1180px,calc(100%_-_56px))] grid-cols-[1fr_auto_1fr] items-stretch px-1 max-compact:h-auto max-compact:grid-cols-1 max-compact:justify-items-center max-compact:gap-3 max-compact:py-3 max-compact:text-center">
        <div className="flex h-full items-center gap-2.5 justify-self-start text-xl font-extrabold leading-[27px] text-white max-compact:h-auto max-compact:justify-self-center">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#fb7bab,#f472a0)] shadow-[0_6px_16px_-4px_rgba(244,114,160,0.55)]">
            <PawIcon />
          </span>{' '}
          NIX.
        </div>

        <div className="flex h-full items-stretch text-sm leading-[19px] text-white/70 max-compact:h-auto max-compact:flex-wrap max-compact:justify-center">
          {socials.map(({ label, url, Icon, event }) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="pink"
              onClick={() => trackEvent(event, { location: 'footer' })}
              className="inline-flex h-full cursor-pointer items-center gap-2 px-8 transition-colors duration-150 hover:text-[#f9a8c4] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#f9a8c4] max-compact:h-auto max-compact:min-h-11 max-compact:px-5 max-compact:py-3"
            >
              <span aria-hidden="true" className="inline-flex h-4 w-4 shrink-0 opacity-90 [&>svg]:h-full [&>svg]:w-full">
                <Icon />
              </span>
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
