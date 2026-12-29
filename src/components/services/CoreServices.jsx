import { useEffect, useRef, useState } from 'react'

const WA_BASE = 'https://wa.me/919424526821?text='

const SERVICES = [
  {
    id: 'prosthetics',
    index: '01',
    filterLabel: 'Prosthetics',
    title: 'Prosthetics',
    subtitle: 'Upper & lower limb artificial solutions engineered for natural balance.',
    accent: '#1d5fd6',
    softBg: 'bg-[#1d5fd6]/[0.08]',
    borderHover: 'hover:border-[#1d5fd6]/40',
    glowBg: 'bg-[radial-gradient(circle_at_100%_0%,rgba(29,95,214,0.12)_0%,transparent_60%)]',
    barGradient: 'bg-[linear-gradient(90deg,#1d5fd6,#60a5fa)]',
    chipHover: 'hover:border-[#1d5fd6]/30 hover:bg-[#eff6ff] hover:text-[#1d5fd6]',
    dot: 'bg-[#1d5fd6]',
    textAccent: 'text-[#1d5fd6]',
    iconBg: 'border-[#1d5fd6]/20 bg-[#eff6ff] text-[#1d5fd6] group-hover:bg-[#1d5fd6] group-hover:text-white',
    items: [
      'Prosthetic Leg',
      'Below Knee Prosthesis (BK)',
      'Above Knee Prosthesis (AK)',
      'Prosthetic Foot',
      'Prosthetic Knee',
      'Artificial Hand',
      'Sports Prosthetics',
      'Cosmetic Prosthetics',
    ],
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v10M7 12h10" />
      </svg>
    ),
  },
  {
    id: 'orthotics',
    index: '02',
    filterLabel: 'Orthotics',
    title: 'Orthotics',
    subtitle: 'Custom-moulded braces and splints for joint stability, alignment, and pain relief.',
    accent: '#0d9488',
    softBg: 'bg-[#0d9488]/[0.08]',
    borderHover: 'hover:border-[#0d9488]/40',
    glowBg: 'bg-[radial-gradient(circle_at_100%_0%,rgba(13,148,136,0.12)_0%,transparent_60%)]',
    barGradient: 'bg-[linear-gradient(90deg,#0d9488,#34d399)]',
    chipHover: 'hover:border-[#0d9488]/30 hover:bg-[#f0fdfa] hover:text-[#0d9488]',
    dot: 'bg-[#0d9488]',
    textAccent: 'text-[#0d9488]',
    iconBg: 'border-[#0d9488]/20 bg-[#f0fdfa] text-[#0d9488] group-hover:bg-[#0d9488] group-hover:text-white',
    items: [
      'Ankle Foot Orthosis (AFO)',
      'Knee Ankle Foot Orthosis (KAFO)',
      'Hip KAFO (HKAFO)',
      'Knee Brace',
      'Spinal Braces (LSO / TLSO)',
      'Cervical Collar',
      'Wrist & Hand Splints',
      'Lumbar Support Belt',
    ],
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="7" y="4" width="10" height="5" rx="1.5" />
        <path d="M8 9v10M16 9v10" />
        <circle cx="12" cy="14" r="2" />
      </svg>
    ),
  },
  {
    id: 'foot-care',
    index: '03',
    filterLabel: 'Foot Care',
    title: 'Foot Care',
    subtitle: 'Pressure-relieving orthotics and diabetic foot solutions for everyday comfort.',
    accent: '#d97706',
    softBg: 'bg-[#d97706]/[0.08]',
    borderHover: 'hover:border-[#d97706]/40',
    glowBg: 'bg-[radial-gradient(circle_at_100%_0%,rgba(217,119,6,0.12)_0%,transparent_60%)]',
    barGradient: 'bg-[linear-gradient(90deg,#d97706,#fbbf24)]',
    chipHover: 'hover:border-[#d97706]/30 hover:bg-[#fffbeb] hover:text-[#b45309]',
    dot: 'bg-[#d97706]',
    textAccent: 'text-[#b45309]',
    iconBg: 'border-[#d97706]/20 bg-[#fffbeb] text-[#d97706] group-hover:bg-[#d97706] group-hover:text-white',
    items: [
      'Custom Foot Orthotics',
      'Custom Orthotic Insoles',
      'Diabetic Foot Orthotics',
      'Plantar Fasciitis Orthotics',
      'Sports Orthotics',
      'Foot Care & Diabetic Solutions',
    ],
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m7 6 9 6-9 6" />
        <path d="m11 6 6 6-6 6" />
      </svg>
    ),
  },
  {
    id: 'products',
    index: '04',
    filterLabel: 'Products',
    title: 'Surgical & Orthopedic Products',
    subtitle: 'Clinic-grade supports, liners, components, and mobility aids ready for order.',
    accent: '#7c3aed',
    softBg: 'bg-[#7c3aed]/[0.08]',
    borderHover: 'hover:border-[#7c3aed]/40',
    glowBg: 'bg-[radial-gradient(circle_at_100%_0%,rgba(124,58,237,0.11)_0%,transparent_60%)]',
    barGradient: 'bg-[linear-gradient(90deg,#7c3aed,#a78bfa)]',
    chipHover: 'hover:border-[#7c3aed]/30 hover:bg-[#f5f3ff] hover:text-[#7c3aed]',
    dot: 'bg-[#7c3aed]',
    textAccent: 'text-[#7c3aed]',
    iconBg: 'border-[#7c3aed]/20 bg-[#f5f3ff] text-[#7c3aed] group-hover:bg-[#7c3aed] group-hover:text-white',
    items: [
      'Orthopedic Supports & Braces',
      'Mobility Aids & Walking Frames',
      'Prosthetic Liners',
      'Stump Socks',
      'Prosthetic Components',
      'All Products & Enquiries',
    ],
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v18M3 12h18" />
        <rect x="5" y="5" width="14" height="14" rx="3" />
      </svg>
    ),
  },
]

const STAGGER_DELAYS = [
  'delay-0',
  'delay-[90ms]',
  'delay-[180ms]',
  'delay-[270ms]',
]

export default function CoreServices() {
  const [selected, setSelected] = useState('all')
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef(null)

  // Staggered scroll-reveal entrance (triggers once)
  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const shownServices =
    selected === 'all' ? SERVICES : SERVICES.filter((s) => s.id === selected)

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-label="Our core services"
      className="relative scroll-mt-[74px] overflow-hidden border-t border-slate-200/80 bg-[linear-gradient(180deg,#ffffff_0%,#f7faff_60%,#ffffff_100%)] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle top-left blue ambient wash */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(29,95,214,0.08)_0%,transparent_70%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(13,148,136,0.07)_0%,transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1220px] px-5 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div
          className={`mx-auto max-w-2xl text-center transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none ${
            visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-700">
            <span
              className="h-1.5 w-1.5 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            Our Core Services
          </span>

          <h2 className="mt-4 text-[clamp(26px,3.6vw,42px)] font-bold leading-[1.15] tracking-[-0.03em] text-[#0f172a]">
            Specialised{' '}
            <span className="text-[#1d5fd6]">Prosthetics &amp; Orthotics</span>{' '}
            Care in Ratlam
          </h2>

          <p className="mx-auto mt-3.5 max-w-xl text-[15px] leading-[1.7] text-slate-600">
            Custom-built artificial limbs, precision braces, diabetic footcare,
            and clinical-grade orthopedic supplies under one roof.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          className={`no-scrollbar mt-9 flex items-center justify-start gap-2 overflow-x-auto pb-1 sm:justify-center transition-[opacity,transform] duration-700 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none ${
            visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
          role="tablist"
          aria-label="Filter service specialties"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selected === 'all'}
            onClick={() => setSelected('all')}
            className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-[13px] font-semibold transition-[background-color,color,border-color,box-shadow] duration-200 ${
              selected === 'all'
                ? 'border-[#0f172a] bg-[#0f172a] text-white shadow-[0_8px_20px_rgba(15,23,42,0.16)]'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0f172a]'
            }`}
          >
            All Specialties
          </button>

          {SERVICES.map((s) => {
            const isActive = selected === s.id
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelected(s.id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition-[background-color,color,border-color,box-shadow] duration-200 ${
                  isActive
                    ? 'border-[#1d5fd6] bg-[#1d5fd6] text-white shadow-[0_8px_20px_rgba(29,95,214,0.24)]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0f172a]'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${isActive ? 'bg-white' : s.dot}`}
                  aria-hidden="true"
                />
                <span>{s.filterLabel}</span>
              </button>
            )
          })}
        </div>

        {/* Modern 2x2 Bento Grid */}
        <div
          className={`mt-9 grid gap-6 lg:gap-7 ${
            shownServices.length === 1
              ? 'mx-auto max-w-2xl grid-cols-1'
              : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {shownServices.map((service, idx) => {
            const waText = encodeURIComponent(
              `Hello Zonortho Healthcare, I would like to enquire about ${service.title}.`,
            )
            return (
              <article
                key={service.id}
                id={service.id}
                className={`group relative flex scroll-mt-[92px] flex-col overflow-hidden rounded-[24px] border border-slate-200/90 bg-white p-6 shadow-[0_12px_36px_rgba(15,23,42,0.05)] transition-[transform,box-shadow,border-color,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_26px_60px_rgba(15,23,42,0.11)] motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none sm:p-8 ${service.borderHover} ${
                  STAGGER_DELAYS[idx % STAGGER_DELAYS.length]
                } ${visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
              >
                {/* Soft corner radial tint */}
                <div
                  className={`pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100 ${service.glowBg}`}
                  aria-hidden="true"
                />

                {/* Top animated accent stripe */}
                <div
                  className={`absolute top-0 right-0 left-0 h-[3.5px] origin-left scale-x-[0.35] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 ${service.barGradient}`}
                  aria-hidden="true"
                />

                {/* Card Header */}
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span
                      className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl border transition-[background-color,color,transform] duration-300 group-hover:scale-105 ${service.iconBg}`}
                    >
                      {service.icon}
                    </span>

                    <div>
                      <span
                        className={`font-mono text-[11px] font-bold tracking-[0.12em] ${service.textAccent}`}
                      >
                        SPECIALTY {service.index}
                      </span>
                      <h3 className="mt-1 text-[20px] font-bold leading-snug tracking-[-0.02em] text-[#0f172a] sm:text-[22px]">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="relative z-10 mt-3.5 text-[14px] leading-[1.65] text-slate-600">
                  {service.subtitle}
                </p>

                {/* Scannable 2-Column Service Items Grid */}
                <ul className="relative z-10 m-0 mt-6 mb-auto grid list-none grid-cols-1 gap-2.5 p-0 sm:grid-cols-2">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className={`flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-[13.5px] font-medium leading-snug text-slate-700 transition-colors duration-200 ${service.chipHover}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${service.dot}`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Card Footer */}
                <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                  <span className="text-[12px] font-semibold text-slate-500">
                    {service.items.length} specialised solutions
                  </span>

                  <a
                    href={`${WA_BASE}${waText}`}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 text-[13px] font-bold transition-colors ${service.textAccent} hover:text-[#0f172a]`}
                  >
                    <span>Enquire on WhatsApp</span>
                    <span
                      className="transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </a>
                </div>
              </article>
            )
          })}
        </div>

        {/* Bottom Consultation Strip */}
        <div
          className={`mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/90 px-6 py-5 sm:flex-row sm:items-center sm:px-8 transition-[opacity,transform] duration-700 delay-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none ${
            visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <div>
            <p className="m-0 text-[15px] font-bold text-[#0f172a]">
              Not sure which prosthesis, brace, or orthotic is right for you?
            </p>
            <p className="mt-0.5 m-0 text-[13.5px] text-slate-600">
              Share your requirement on WhatsApp for quick, honest clinical guidance.
            </p>
          </div>

          <a
            href={`${WA_BASE}${encodeURIComponent(
              'Hello Zonortho Healthcare, I need guidance on choosing the right prosthetic or orthotic solution.',
            )}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0f172a] px-5 py-2.5 text-[13px] font-semibold text-white shadow-sm transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-[#1d5fd6]"
          >
            <span>Talk to a Specialist</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
