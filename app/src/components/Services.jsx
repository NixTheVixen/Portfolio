import { trackEvent } from '../lib/analytics'
import { YTJOBS_URL } from '../data/site'

const offerings = [
  {
    key: 'thumbnails',
    eyebrow: 'THUMBNAILS',
    title: 'Minecraft Thumbnails',
    price: '$5',
    priceNote: 'per thumbnail',
    priceExtra: 'A/B variation +$5',
    description:
      'Clickable Minecraft thumbnails designed to earn the click — delivered ready to upload.',
    features: [
      '3840×2160 PNG + 1280×720 JPG ready for upload',
      '48-hour turnaround',
      '2 revision rounds included',
      'A/B variation for another $5',
      'Thumbnail text in English or Spanish',
    ],
    cta: 'Order a Thumbnail on YTJobs',
    ctaEvent: 'ytjobs_click',
    faqHref: '#thumbnail-faq',
    faqLabel: 'Thumbnail FAQ',
    panel: 'bg-[linear-gradient(160deg,#fffafc_0%,#fdeef7_55%,#eef6fe_100%)]',
  },
  {
    key: 'reels',
    eyebrow: 'SHORTS & REELS',
    title: 'Minecraft Shorts & Reels Editing',
    price: '$15',
    priceNote: 'per reel, up to 60s',
    priceExtra: '+$5 per extra 30s',
    description:
      'Hook-first edits that keep Minecraft viewers watching — built for Shorts, Reels, and TikTok.',
    features: [
      'Hook-focused cuts & pacing',
      'Captions / subtitles (English & Spanish)',
      'Motion graphics & zoom-ins',
      'Sound design, SFX & music selection',
      'Color correction & audio cleanup',
      '9:16 vertical export ready for Shorts / Reels / TikTok',
      '2–3 day turnaround',
      '2 revision rounds included',
    ],
    note:
      'What to send: a raw footage link (Google Drive or Dropbox), a YouTube link or reference video, and any style or music references.',
    cta: 'Order a Reel Edit on YTJobs',
    ctaEvent: 'ytjobs_click',
    faqHref: '#reels-faq',
    faqLabel: 'Reels FAQ',
    panel: 'bg-[linear-gradient(160deg,#fffafc_0%,#f3f0fd_55%,#eef6ff_100%)]',
  },
]

function CheckIcon() {
  return (
    <svg
      className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export default function Services() {
  return (
    <section
      id="services"
      aria-label="Services and pricing"
      className="mx-auto w-[min(1180px,calc(100%_-_56px))] scroll-mt-[84px] px-1 pb-[69px] pt-[20px] text-center max-sm:pb-12"
    >
      <h2 className="text-[38px] font-extrabold leading-[1.34] text-white max-sm:text-[30px]">
        Services &amp; Pricing
      </h2>
      <p className="mx-auto mt-3 max-w-[560px] text-base leading-[1.5] text-white/65">
        Simple, transparent pricing for Minecraft creators — in English and Spanish.
      </p>

      <div className="mt-12 grid items-stretch gap-7 text-left md:grid-cols-2 max-sm:mt-10">
        {offerings.map((item) => (
          <article
            key={item.key}
            className={`relative flex flex-col overflow-hidden rounded-[32px] border border-white/70 ${item.panel} p-7 shadow-panel sm:p-9`}
          >
            <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-16 h-[220px] w-[220px] rounded-full bg-[radial-gradient(circle,rgba(189,224,248,0.45),transparent_70%)]" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-14 h-[220px] w-[220px] rounded-full bg-[radial-gradient(circle,rgba(255,215,230,0.5),transparent_70%)]" />

            <div className="relative z-[1] flex flex-1 flex-col">
              <span className="inline-block w-fit rounded-[20px] bg-brand-light px-3.5 py-[5px] text-[12px] font-bold uppercase leading-[17px] tracking-[0.08em] text-brand-deep">
                {item.eyebrow}
              </span>
              <h3 className="mt-4 text-[26px] font-extrabold leading-[1.15] text-ink sm:text-[30px]">
                {item.title}
              </h3>
              <div className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="text-[42px] font-extrabold leading-none text-ink">
                  {item.price}
                </span>
                <span className="text-[15px] font-semibold text-muted">{item.priceNote}</span>
                <span className="rounded-full border border-brand/30 bg-white/70 px-2.5 py-0.5 text-[12px] font-bold text-brand-deep">
                  {item.priceExtra}
                </span>
              </div>
              <p className="mt-3 text-[15px] leading-[1.55] text-muted">{item.description}</p>

              <ul className="mt-5 space-y-2.5">
                {item.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-[15px] leading-[1.45] text-ink">
                    <CheckIcon />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {item.note && (
                <p className="mt-5 rounded-2xl border border-white/70 bg-white/60 px-4 py-3 text-[13px] leading-[1.55] text-muted">
                  {item.note}
                </p>
              )}
            </div>

            <div className="relative z-[1] mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
              <a
                href={YTJOBS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent(item.ctaEvent, { location: `services_${item.key}` })}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[14px] bg-dark px-6 py-3.5 text-[15px] font-semibold leading-[20px] text-white shadow-dark transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_42px_-10px_rgba(31,36,48,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark"
              >
                {item.cta}
              </a>
              <a
                href={item.faqHref}
                onClick={() => trackEvent('faq_jump', { from: `services_${item.key}` })}
                className="inline-flex items-center gap-1.5 rounded-md text-[15px] font-semibold leading-[20px] text-brand-deep underline-offset-4 transition-colors hover:text-[#9d174d] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-deep"
              >
                {item.faqLabel} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
