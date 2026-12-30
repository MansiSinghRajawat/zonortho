import { useEffect, useState } from 'react'
import prostheticsImg from '../../assets/clinical-prosthetics.jpg'
import orthoticsImg from '../../assets/clinical-orthotics.jpg'
import footcareImg from '../../assets/clinical-footcare.jpg'

const WA_CONSULT_URL =
  'https://wa.me/919424526821?text=Hello%20Zonortho%20Healthcare%2C%20I%20would%20like%20to%20book%20a%20consultation.'

const CLINICAL_PILLARS = [
  {
    id: 'custom-prosthetics',
    step: '01',
    kicker: 'Upper & Lower Limb Solutions',
    title: 'Custom Prosthetics',
    badge: 'Prosthetic Care',
    copy: 'Lightweight, anatomically shaped prosthetic limbs crafted for smooth balance and everyday comfort — from below-knee and above-knee legs to silicone and cosmetic restoration.',
    highlights: ['BK & AK Limbs', 'Lightweight Carbon', 'Silicone Restoration'],
    image: prostheticsImg,
    alt: 'Indian prosthetist inspecting and adjusting a carbon-fiber below-knee prosthetic leg for a patient in a bright modern clinic',
  },
  {
    id: 'orthotics-bracing',
    step: '02',
    kicker: 'Joint Support & Alignment',
    title: 'Orthotics & Bracing',
    badge: 'Orthotic Care',
    copy: 'Custom-measured braces and splints engineered to stabilise joints, relieve pain, and improve posture — including AFO, KAFO, knee braces, and spinal supports.',
    highlights: ['AFO & KAFO', 'Knee & Spinal Braces', 'Custom Moulded'],
    image: orthoticsImg,
    alt: 'Orthotist specialist fitting a lightweight hinged knee brace and ankle-foot orthosis onto a smiling patient inside a sunlit clinic',
  },
  {
    id: 'footcare-recovery',
    step: '03',
    kicker: 'Foot Protection & Gait Recovery',
    title: 'Footcare & Recovery',
    badge: 'Mobility & Rehab',
    copy: 'Pressure-relieving custom insoles, diabetic footwear, and plantar fasciitis orthotics paired with guided gait support so every step feels steady and pain-free.',
    highlights: ['Diabetic Insoles', 'Pressure Relief', 'Guided Recovery'],
    image: footcareImg,
    alt: 'Confident Indian adult walking comfortably along a bright physiotherapy corridor wearing supportive custom orthopedic footwear',
  },
]

const CARE_STEPS = [
  {
    step: '01',
    title: 'Clinical Evaluation',
    desc: 'One-on-one assessment of joint alignment, skin health, and daily mobility goals.',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <path d="M9 14l2 2 4-4" />
      </svg>
    ),
  },
  {
    step: '02',
    title: 'Precision Measurement',
    desc: 'Accurate casting and component selection tailored to your comfort and lifestyle.',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
    ),
  },
  {
    step: '03',
    title: 'Trial Fitting & Gait Check',
    desc: 'Fine-tuned alignment checks to ensure natural balance, posture, and ease of walking.',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
    ),
  },
  {
    step: '04',
    title: 'Follow-Up & Home Care',
    desc: 'Ongoing adjustments, maintenance support, and clinic or home-visit appointments.',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
]

export default function ClinicalShowcase({ activeSection }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = CLINICAL_PILLARS[activeIndex]

  const goPrev = () =>
    setActiveIndex((i) => (i - 1 + CLINICAL_PILLARS.length) % CLINICAL_PILLARS.length)
  const goNext = () =>
    setActiveIndex((i) => (i + 1) % CLINICAL_PILLARS.length)

  // Keyboard arrow navigation when #home is in view
  useEffect(() => {
    if (!activeSection) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        setActiveIndex((i) => (i - 1 + CLINICAL_PILLARS.length) % CLINICAL_PILLARS.length)
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((i) => (i + 1) % CLINICAL_PILLARS.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeSection])

  return (
    <section
      id="home"
      aria-label="Clinical excellence showcase"
      className="relative scroll-mt-[74px] overflow-hidden bg-[linear-gradient(180deg,#f4f8ff_0%,#ffffff_55%,#f8fafc_100%)] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle architectural medical dot grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(29,95,214,0.08)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_25%,transparent_100%)]"
        aria-hidden="true"
      />
      {/* Soft top-right ambient tint */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[360px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(29,95,214,0.09)_0%,transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1220px] px-5 sm:px-6 lg:px-8">
        {/* Editorial Header Row */}
        <div className="mb-10 grid grid-cols-1 items-end gap-5 lg:mb-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1d5fd6]/15 bg-[#eef4ff] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1d5fd6]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.65)]"
                aria-hidden="true"
              />
              Specialised O&amp;P Care · Ratlam, M.P.
            </span>
            <h2 className="mt-4 text-[clamp(28px,3.8vw,44px)] font-bold leading-[1.12] tracking-[-0.03em] text-[#0f172a]">
              Restoring natural movement with{' '}
              <span className="text-[#1d5fd6]">clinical precision</span>
            </h2>
          </div>

          <p className="m-0 max-w-md text-[15px] leading-[1.7] text-slate-600 lg:col-span-5 lg:justify-self-end">
            Every body heals and moves differently. Our specialists combine
            modern prosthetics, custom bracing, and diabetic footcare to help
            you walk comfortably again.
          </p>
        </div>

        {/* Main Split Showcase: Interactive Pillars + Unobstructed Portrait Card */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive Numbered Clinical Pillars */}
          <div className="order-2 flex flex-col gap-3 lg:order-1 lg:col-span-6">
            <div role="tablist" aria-label="Clinical care pillars" className="flex flex-col gap-3">
              {CLINICAL_PILLARS.map((pillar, idx) => {
                const isActive = idx === activeIndex
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative w-full cursor-pointer overflow-hidden rounded-2xl border p-5 text-left transition-[background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:p-6 ${
                      isActive
                        ? 'border-[#1d5fd6]/30 bg-white shadow-[0_18px_44px_rgba(15,23,42,0.08)]'
                        : 'border-slate-200/80 bg-white/65 hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    <span
                      className={`absolute top-4 bottom-4 left-0 w-[3.5px] rounded-r-full bg-[#1d5fd6] transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                      aria-hidden="true"
                    />

                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <span
                          className={`mt-0.5 font-mono text-[12px] font-bold tracking-[0.06em] transition-colors ${
                            isActive ? 'text-[#1d5fd6]' : 'text-slate-400 group-hover:text-slate-600'
                          }`}
                        >
                          {pillar.step}
                        </span>
                        <div>
                          <span
                            className={`block text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                              isActive ? 'text-[#1d5fd6]' : 'text-slate-400'
                            }`}
                          >
                            {pillar.kicker}
                          </span>
                          <h3
                            className={`mt-1 text-[19px] font-bold tracking-[-0.015em] transition-colors sm:text-[21px] ${
                              isActive ? 'text-[#0f172a]' : 'text-slate-700 group-hover:text-[#0f172a]'
                            }`}
                          >
                            {pillar.title}
                          </h3>
                        </div>
                      </div>

                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-[background-color,color,border-color] duration-200 ${
                          isActive
                            ? 'border-[#1d5fd6] bg-[#1d5fd6] text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-500 group-hover:border-slate-300 group-hover:text-[#0f172a]'
                        }`}
                        aria-hidden="true"
                      >
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14m-6-6 6 6-6 6" />
                        </svg>
                      </span>
                    </div>

                    <div
                      className={`grid transition-[grid-template-rows,opacity,margin] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        isActive ? 'mt-3.5 grid-rows-[1fr] opacity-100' : 'mt-0 grid-rows-[0fr] opacity-0'
                      }`}
                      aria-hidden={!isActive}
                    >
                      <div className="overflow-hidden pl-8 sm:pl-9">
                        <p className="m-0 text-[14.5px] leading-[1.68] text-slate-600">
                          {pillar.copy}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2 pb-1">
                          {pillar.highlights.map((chip) => (
                            <span
                              key={chip}
                              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11.5px] font-semibold text-slate-700"
                            >
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                                aria-hidden="true"
                              />
                              {chip}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Action Buttons */}
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={WA_CONSULT_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1d5fd6] px-6 py-3.5 text-[13.5px] font-bold text-white shadow-[0_10px_24px_rgba(29,95,214,0.28)] transition-[transform,background-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:bg-[#0f172a] hover:shadow-[0_14px_30px_rgba(15,23,42,0.2)]"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.97-1.53A9.94 9.94 0 1 0 12.04 2zm5.8 14.07c-.24.68-1.4 1.3-1.93 1.37-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.59-.36.79-.36.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.82 2.02.89 2.17.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
                </svg>
                <span>Book Consultation</span>
              </a>

              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-[13.5px] font-semibold text-[#0f172a] shadow-sm transition-colors duration-150 hover:border-[#1d5fd6]/40 hover:bg-[#eef4ff] hover:text-[#1d5fd6]"
              >
                <span>Explore Services</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          {/* Right: Unobstructed 3:4 Editorial Photo Card (stacked cross-fade) */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="mx-auto w-full max-w-[440px] overflow-hidden rounded-[26px] border border-slate-200/90 bg-white shadow-[0_28px_72px_rgba(15,23,42,0.12)] lg:mr-0 lg:ml-auto">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100">
                {CLINICAL_PILLARS.map((pillar, idx) => {
                  const isCurrent = idx === activeIndex
                  return (
                    <img
                      key={pillar.id}
                      src={pillar.image}
                      alt={pillar.alt}
                      aria-hidden={!isCurrent}
                      className={`absolute inset-0 block h-full w-full object-cover object-center transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        isCurrent
                          ? 'z-10 scale-100 opacity-100'
                          : 'pointer-events-none z-0 scale-[1.04] opacity-0'
                      }`}
                    />
                  )
                })}

                <span className="absolute top-4 left-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-white/90 px-3 py-1.5 text-[11px] font-bold tracking-[0.04em] text-[#0f172a] shadow-sm backdrop-blur-md transition-all duration-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1d5fd6]" aria-hidden="true" />
                  {active.badge}
                </span>
              </div>

              {/* Clean docked caption & controls bar (keeps photo 100% unobstructed) */}
              <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-white px-5 py-3.5">
                <div className="min-w-0">
                  <span className="block font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#1d5fd6]">
                    {active.step} / 0{CLINICAL_PILLARS.length}
                  </span>
                  <span className="block truncate text-[14.5px] font-bold text-[#0f172a]">
                    {active.title}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous care pillar"
                    className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-[#1d5fd6] hover:bg-[#1d5fd6] hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next care pillar"
                    className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-[#1d5fd6] hover:bg-[#1d5fd6] hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Step Patient Care Journey */}
        <div className="mt-14 border-t border-slate-200/90 pt-10 lg:mt-16">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-slate-500">
              How Our Care Process Works
            </span>
            <span className="text-[12.5px] font-medium text-slate-500">
              Clinic &amp; home-visit appointments available
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {CARE_STEPS.map((item) => (
              <div
                key={item.step}
                className="group rounded-2xl border border-slate-200/80 bg-white p-5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[#1d5fd6]/30 hover:shadow-[0_14px_34px_rgba(15,23,42,0.06)]"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#1d5fd6]/15 bg-[#eef4ff] text-[#1d5fd6] transition-colors group-hover:bg-[#1d5fd6] group-hover:text-white">
                    {item.icon}
                  </span>
                  <span className="font-mono text-[11px] font-bold tracking-[0.08em] text-slate-300">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-4 text-[15.5px] font-bold text-[#0f172a]">
                  {item.title}
                </h3>
                <p className="mt-1.5 m-0 text-[13px] leading-[1.6] text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
