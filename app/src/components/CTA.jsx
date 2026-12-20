const features = ['Fast Turnaround', 'Unlimited Revisions', 'Custom Subtitles']

export default function CTA() {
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
        Commission me through YTJobs for a free edit trial or book a meeting
        now!
      </p>
      <div className="relative z-[1] mt-9 flex justify-center gap-[18px] max-sm:flex-wrap">
        <a
          href="https://calendly.com/aleycloy/30min"
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-pointer rounded-[14px] bg-[linear-gradient(135deg,#7dd3fc,#38bdf8)] px-[30px] py-4 text-[15px] font-bold leading-[20px] text-dark shadow-[0_14px_30px_-6px_rgba(56,189,248,0.55)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_42px_-8px_rgba(56,189,248,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark"
        >
          Book a Meeting
        </a>
        <a
          href="https://ytjobs.co/talent/profile/588939?r=618"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="pink"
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
          href="mailto:nix@nixthevixen.com"
          className="font-semibold text-brand-deep underline-offset-4 transition-colors hover:text-[#9d174d] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-deep"
        >
          nix@nixthevixen.com
        </a>
      </p>
    </section>
  )
}
