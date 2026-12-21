import { useState } from 'react'
import Modal from './Modal'
import { BriefcaseIcon, DiscordIcon, InstagramIcon, MailIcon } from './SocialIcons'
import { trackEvent } from '../lib/analytics'
import {
  DISCORD_HANDLE,
  DISCORD_URL,
  EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  YTJOBS_URL,
} from '../data/site'

const features = ['48-Hour Thumbnails', '2–3 Day Reels', '2 Revision Rounds']

const contactMethods = [
  {
    name: 'YTJobs — Nix',
    detail: 'ytjobs.co/talent/profile/588939',
    href: YTJOBS_URL,
    Icon: BriefcaseIcon,
    event: 'ytjobs_click',
  },
  {
    name: 'Email',
    detail: EMAIL,
    href: `mailto:${EMAIL}`,
    Icon: MailIcon,
    event: 'email_click',
  },
  {
    name: 'Discord',
    detail: DISCORD_HANDLE,
    href: DISCORD_URL,
    Icon: DiscordIcon,
    event: 'discord_click',
  },
  {
    name: 'Instagram',
    detail: INSTAGRAM_HANDLE,
    href: INSTAGRAM_URL,
    Icon: InstagramIcon,
    event: 'instagram_click',
  },
]

export default function CTA() {
  const [contactOpen, setContactOpen] = useState(false)

  const openContact = () => {
    trackEvent('contact_open', { location: 'cta' })
    setContactOpen(true)
  }

  return (
    <section className="relative mx-auto mb-[69px] w-[min(1180px,calc(100%_-_56px))] overflow-hidden rounded-[36px] border border-white/70 bg-[linear-gradient(150deg,#fff4f9_0%,#f1ecfb_52%,#e9f5fe_100%)] px-10 py-[72px] text-center shadow-panel [backface-visibility:hidden] [transform:translateZ(0)] max-sm:mb-14 max-sm:rounded-[28px] max-sm:px-[22px] max-sm:py-[52px]">
      {/* matching aurora glow, mirrored from the hero panel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[90px] -top-[140px] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(189,224,248,0.6),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[150px] -right-[90px] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(255,215,230,0.6),transparent_70%)]"
      />

      <h2 className="relative z-[1] text-[38px] font-extrabold leading-[1.34] text-ink max-sm:text-[28px]">
        Ready to Scale Your Channel?
      </h2>
      <p className="relative z-[1] mt-4 text-base leading-[21px] text-muted">
        Let's grow your Minecraft channel — commission me through YTJobs or reach
        out through any contact method to talk about custom Minecraft thumbnails
        and reels built for your channel.
      </p>
      <div className="relative z-[1] mt-9 flex justify-center gap-[18px] max-sm:flex-wrap">
        <button
          type="button"
          onClick={openContact}
          className="cursor-pointer rounded-[14px] bg-[linear-gradient(135deg,#7dd3fc,#38bdf8)] px-[30px] py-4 text-[15px] font-bold leading-[20px] text-dark shadow-[0_14px_30px_-6px_rgba(56,189,248,0.55)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_42px_-8px_rgba(56,189,248,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark"
        >
          Contact Me
        </button>
        <a
          href={YTJOBS_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="pink"
          onClick={() => trackEvent('ytjobs_click', { location: 'cta' })}
          className="cursor-pointer rounded-[14px] bg-[linear-gradient(135deg,#fb7bab,#f472a0)] px-[30px] py-4 text-[15px] font-bold leading-[20px] text-dark shadow-pink transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_42px_-8px_rgba(244,114,160,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark"
        >
          Work With Me
        </a>
      </div>
      <div className="relative z-[1] mt-[50px] flex justify-center gap-10 text-sm leading-[19px] text-muted max-sm:mt-9 max-sm:flex-wrap max-sm:gap-x-5 max-sm:gap-y-3">
        {features.map((label) => (
          <span key={label} className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-brand-blue" />
            {label}
          </span>
        ))}
      </div>
      <p className="relative z-[1] mt-6 text-sm leading-[19px] text-muted">
        Prefer email?{' '}
        <a
          href={`mailto:${EMAIL}`}
          onClick={() => trackEvent('email_click', { location: 'cta_inline' })}
          className="font-semibold text-brand-deep underline-offset-4 transition-colors hover:text-[#9d174d] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-deep"
        >
          {EMAIL}
        </a>
      </p>

      <Modal open={contactOpen} onClose={() => setContactOpen(false)} title="Contact Me">
        <p>Pick whichever contact method you prefer:</p>
        <ul className="mt-4 space-y-3">
          {contactMethods.map(({ name, detail, href, Icon, event }) => {
            const isMail = href.startsWith('mailto:')
            return (
              <li key={name}>
                <a
                  href={href}
                  {...(isMail ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                  onClick={() => trackEvent(event, { location: 'contact_modal' })}
                  className="flex items-center gap-3 rounded-2xl border border-[#f0e2ec] bg-[#fdf8fb] px-4 py-3 transition-colors duration-150 hover:border-brand/60 hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-deep"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand-deep [&>svg]:h-[18px] [&>svg]:w-[18px]"
                  >
                    <Icon />
                  </span>
                  <span className="flex min-w-0 flex-col text-left">
                    <span className="text-[15px] font-bold leading-tight text-ink">{name}</span>
                    <span className="truncate text-[13px] leading-[1.4] text-muted">{detail}</span>
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </Modal>
    </section>
  )
}
