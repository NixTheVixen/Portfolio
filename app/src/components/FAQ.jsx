import { trackEvent } from '../lib/analytics'
import { reelFaqs, thumbnailFaqs } from '../data/faqs'

const groups = [
  { id: 'reels-faq', title: 'Reels FAQ', items: reelFaqs },
  { id: 'thumbnail-faq', title: 'Thumbnails FAQ', items: thumbnailFaqs },
]

export default function FAQ() {
  return (
    <section
      id="faq"
      aria-label="Frequently asked questions"
      className="mx-auto w-[min(1180px,calc(100%_-_56px))] px-1 pb-[69px] pt-[20px] text-center max-sm:pb-12"
    >
      <h2 className="text-[38px] font-extrabold leading-[1.34] text-white max-sm:text-[30px]">
        Frequently Asked Questions
      </h2>
      <p className="mx-auto mt-3 max-w-[600px] text-base leading-[1.5] text-white/65">
        Quick answers for Minecraft creators about Shorts / Reels editing and thumbnail design.
      </p>

      <div className="mt-12 grid items-stretch gap-7 text-left md:grid-cols-2 max-sm:mt-10">
        {groups.map((group) => (
          <div
            key={group.id}
            id={group.id}
            className="flex scroll-mt-[96px] flex-col rounded-[32px] border border-white/70 bg-[linear-gradient(160deg,#fffafc_0%,#fdeef7_55%,#eef6fe_100%)] px-6 py-7 shadow-panel sm:px-8"
          >
            <h3 className="text-[24px] font-extrabold leading-tight text-ink">{group.title}</h3>
            <div className="mt-3 flex flex-1 flex-col">
              {group.items.map((item) => (
                <details
                  key={item.q}
                  className="group flex flex-1 flex-col justify-center border-b border-[#eadbe4] py-4 last:border-b-0"
                  onToggle={(e) => {
                    if (e.currentTarget.open) trackEvent('faq_open', { question: item.q, group: group.title })
                  }}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-[16px] font-bold leading-[1.4] text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-deep [&::-webkit-details-marker]:hidden">
                    <span>{item.q}</span>
                    <span
                      aria-hidden="true"
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-light text-[18px] font-bold leading-none text-brand-deep transition-transform duration-200 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-2 pr-8 text-[15px] leading-[1.65] text-muted">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
