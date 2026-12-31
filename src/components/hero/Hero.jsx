import heroImg from '../../assets/clinical-prosthetics.jpg'

const WA_CONSULT_URL =
  'https://wa.me/919424526821?text=Hello%20Zonortho%20Healthcare%2C%20I%20would%20like%20to%20book%20a%20consultation.'

const QUICK_SPECIALTIES = [
  { label: 'Prosthetics', href: '#prosthetics', dot: 'bg-[#1d5fd6]' },
  { label: 'Orthotics', href: '#orthotics', dot: 'bg-[#0d9488]' },
  { label: 'Foot Care', href: '#foot-care', dot: 'bg-[#d97706]' },
  { label: 'Orthopedic Products', href: '#products', dot: 'bg-[#7c3aed]' },
]

const TRUST_POINTS = [
  'Custom Anatomical Fitting',
  'Clinic & Home-Visit Care',
  'Ongoing Adjustments',
]

export default function Hero({ onReplayIntro }) {
  return (
    <section
      aria-label="Zonortho Healthcare Hero"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[linear-gradient(180deg,#f4f8ff_0%,#ffffff_58%,#f8fafc_100%)] pt-[88px] sm:pt-[96px] lg:pt-[104px]"
    >
      {/* Subtle medical precision dot grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(29,95,214,0.085)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_70%_65%_at_70%_35%,#000_25%,transparent_100%)]"
        aria-hidden="true"
      />
      {/* Soft top-right ambient blue wash */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(29,95,214,0.12)_0%,transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      {/* Main Split Editorial Hero Stage */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-10 px-5 py-8 sm:px-6 sm:py-10 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-12">
        {/* Left Column: High-Trust Medical Copy & CTAs */}
        <div className="text-center lg:col-span-6 lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1d5fd6]/15 bg-[#eef4ff] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1d5fd6]">
            <span
              className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]"
              aria-hidden="true"
            />
            Prosthetics &amp; Orthotics · Ratlam, M.P.
          </div>

          <h1 className="mx-auto mt-5 max-w-xl text-[clamp(32px,4.6vw,56px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0f172a] lg:mx-0">
            Mobility care built around{' '}
            <span className="text-[#1d5fd6]">your comfort</span> &amp; recovery.
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-[15px] leading-[1.72] text-slate-600 sm:text-[16.5px] lg:mx-0">
            Personalised artificial limbs, custom orthotic braces, diabetic
            footcare, and silicone restoration — fitted with precision at our
            Namli clinic or in the comfort of your home.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
            <a
              href={WA_CONSULT_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1d5fd6] px-7 py-3.5 text-[14px] font-bold text-white shadow-[0_12px_28px_rgba(29,95,214,0.28)] transition-[transform,background-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:bg-[#0f172a] hover:shadow-[0_16px_34px_rgba(15,23,42,0.2)]"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.97-1.53A9.94 9.94 0 1 0 12.04 2zm5.8 14.07c-.24.68-1.4 1.3-1.93 1.37-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.59-.36.79-.36.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.82 2.02.89 2.17.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
              </svg>
              <span>Book Consultation</span>
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-[14px] font-semibold text-[#0f172a] shadow-sm transition-[background-color,border-color,color] duration-150 hover:border-[#1d5fd6]/40 hover:bg-[#eef4ff] hover:text-[#1d5fd6]"
            >
              <span>Explore Services</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Factual Medical Trust Checkpoints */}
          <ul className="m-0 mt-7 flex list-none flex-wrap items-center justify-center gap-x-5 gap-y-2 p-0 text-[13px] font-medium text-slate-600 lg:justify-start">
            {TRUST_POINTS.map((point) => (
              <li key={point} className="inline-flex items-center gap-1.5">
                <svg
                  viewBox="0 0 24 24"
                  width="15"
                  height="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0 text-emerald-600"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {/* Subtle Replay Intro link */}
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              className="mt-5 cursor-pointer bg-transparent font-mono text-[10.5px] uppercase tracking-[0.12em] text-slate-400 transition-colors hover:text-[#1d5fd6]"
            >
              ↺ Replay Intro
            </button>
          )}
        </div>

        {/* Right Column: Bright Studio Clinical Visual */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-[460px] lg:mr-0 lg:ml-auto">
            {/* Soft backplate accent shape */}
            <div
              className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full rounded-[30px] bg-[linear-gradient(135deg,#dbeafe_0%,#ccfbf1_100%)] sm:-right-4 sm:-bottom-4"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-[28px] border-4 border-white bg-slate-100 shadow-[0_28px_72px_rgba(15,23,42,0.14)]">
              <div className="aspect-[3/4] max-h-[540px] w-full overflow-hidden">
                <img
                  src={heroImg}
                  alt="Indian prosthetist inspecting and adjusting a carbon-fiber below-knee prosthetic leg for a patient inside a bright modern clinic"
                  className="block h-full w-full object-cover object-center"
                />
              </div>

              {/* Clean bottom-left docked clinical highlight pill */}
              <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/60 bg-white/92 px-4 py-3 shadow-[0_12px_28px_rgba(15,23,42,0.16)] backdrop-blur-xl sm:flex-nowrap">
                <div className="min-w-0">
                  <span className="block text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#1d5fd6]">
                    Clinic &amp; Home Visits
                  </span>
                  <span className="block truncate text-[13.5px] font-bold text-[#0f172a]">
                    Namli, Ratlam (M.P.)
                  </span>
                </div>
                <a
                  href="tel:+919424526821"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#eef4ff] px-3.5 py-2 text-[12px] font-bold text-[#1d5fd6] transition-colors hover:bg-[#1d5fd6] hover:text-white"
                >
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Bottom Specialty Quick-Jump Bar */}
      <div className="relative z-10 border-t border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[1240px] flex-wrap items-center justify-center gap-x-8 gap-y-2.5 px-5 py-4 sm:px-6 lg:justify-between lg:px-8">
          <span className="hidden text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400 lg:inline">
            Specialised Departments
          </span>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:gap-x-8">
            {QUICK_SPECIALTIES.map((spec) => (
              <a
                key={spec.href}
                href={spec.href}
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-700 transition-colors hover:text-[#1d5fd6]"
              >
                <span className={`h-2 w-2 rounded-full ${spec.dot}`} aria-hidden="true" />
                <span>{spec.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
