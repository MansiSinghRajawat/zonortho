import { useEffect, useRef, useState } from 'react'

const SHELL = 'mx-auto w-[min(1180px,calc(100%-48px))] max-[780px]:w-[calc(100%-32px)]'

const CARE_STEPS = [
  {
    number: '01',
    tag: 'Consultation',
    title: 'Assessment',
    copy: 'We listen, measure, and understand your movement, lifestyle, and goals.',
    accentBg: 'bg-[#1d5fd6]',
    accentSoft: 'bg-[#eef4ff] text-[#1d5fd6] border-[#1d5fd6]/20',
    accentBorder: 'border-[#1d5fd6]/35',
    icon: (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <path d="m9 14 2 2 4-4" />
      </svg>
    ),
  },
  {
    number: '02',
    tag: 'Blueprint',
    title: 'Design',
    copy: 'Your solution is planned around comfort, function, anatomy, and confidence.',
    accentBg: 'bg-[#0d9488]',
    accentSoft: 'bg-[#f0fdfa] text-[#0d9488] border-[#0d9488]/20',
    accentBorder: 'border-[#0d9488]/35',
    icon: (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
    ),
  },
  {
    number: '03',
    tag: 'Alignment',
    title: 'Fitting',
    copy: 'We refine every detail until the fit feels secure and movement feels natural.',
    accentBg: 'bg-[#1d5fd6]',
    accentSoft: 'bg-[#eef4ff] text-[#1d5fd6] border-[#1d5fd6]/20',
    accentBorder: 'border-[#1d5fd6]/35',
    icon: (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    number: '04',
    tag: 'Lifetime Care',
    title: 'Follow-up',
    copy: 'Long-term support, adjustment, and guidance keep you moving comfortably.',
    accentBg: 'bg-[#059669]',
    accentSoft: 'bg-emerald-50 text-emerald-700 border-emerald-500/20',
    accentBorder: 'border-emerald-500/35',
    icon: (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
]

const STEP_DELAYS = [
  'delay-[80ms]',
  'delay-[220ms]',
  'delay-[360ms]',
  'delay-[500ms]',
]

export default function CareJourney() {
  const sectionRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState(0)

  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.22 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-20 max-[780px]:py-14"
      aria-labelledby="process-title"
    >
      {/* Ultra-subtle medical dot backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(29,95,214,0.06)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_25%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className={`${SHELL} relative z-10`}>
        {/* Header with subtle EKG pulse line */}
        <div
          className={`mb-12 flex items-end justify-between gap-8 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none max-[780px]:mb-9 max-[780px]:flex-col max-[780px]:items-start ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          }`}
        >
          <div>
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#1d5fd6]/15 bg-[#eef4ff] px-3.5 py-1.5">
              <svg
                viewBox="0 0 28 12"
                width="24"
                height="11"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-[#1d5fd6]"
                aria-hidden="true"
              >
                <path d="M1 6h6l2.5-4.5 3.5 9 3-6.5 2 2h9" />
              </svg>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1d5fd6]">
                Your Journey
              </span>
            </div>

            <h2
              id="process-title"
              className="m-0 max-w-[700px] text-[clamp(32px,4vw,50px)] font-bold leading-[1.08] tracking-[-0.04em] text-[#111827]"
            >
              Simple care. Carefully delivered.
            </h2>
          </div>

          <p className="mb-1 max-w-[330px] text-[14.5px] leading-[1.7] text-slate-500">
            One continuous clinical pathway, from first conversation to
            confident everyday movement.
          </p>
        </div>

        {/* Continuous Animated Pathway Track (Desktop horizontal) */}
        <div className="relative">
          {/* Background hairline rail */}
          <div
            className="pointer-events-none absolute top-[11px] right-0 left-0 hidden h-[2px] overflow-hidden rounded-full bg-slate-200 lg:block"
            aria-hidden="true"
          >
            {/* Drawing gradient progress line */}
            <div
              className={`h-full w-full origin-left bg-[linear-gradient(90deg,#1d5fd6_0%,#0d9488_55%,#10b981_100%)] transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:transition-none ${
                inView ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
            {/* Subtle calm medical pulse along completed rail */}
            {inView && (
              <span className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.65)_50%,transparent_100%)] animate-pulse motion-reduce:hidden" />
            )}
          </div>

          <ol className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {CARE_STEPS.map((step, index) => {
              const isHighlighted = hoveredIndex === index
              return (
                <li
                  key={step.number}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onClick={() => setHoveredIndex(index)}
                  className={`group relative cursor-pointer pt-0 lg:pt-9 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none ${
                    STEP_DELAYS[index]
                  } ${inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
                >
                  {/* Desktop timeline node riding on the animated track */}
                  <span
                    className="pointer-events-none absolute top-[2px] left-6 hidden h-5 w-5 items-center justify-center lg:flex"
                    aria-hidden="true"
                  >
                    {isHighlighted && inView && (
                      <span
                        className={`absolute inset-0 rounded-full opacity-55 animate-ping motion-reduce:hidden ${step.accentBg}`}
                      />
                    )}
                    <span
                      className={`relative h-3.5 w-3.5 rounded-full border-[3px] border-[#f7f8fa] transition-transform duration-300 ${step.accentBg} ${
                        isHighlighted ? 'scale-125 ring-2 ring-[#1d5fd6]/25' : 'scale-100'
                      }`}
                    />
                  </span>

                  {/* Step Card */}
                  <div
                    className={`flex h-full flex-col rounded-2xl border bg-white p-6 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isHighlighted
                        ? `-translate-y-1 shadow-[0_20px_44px_rgba(15,23,42,0.09)] ${step.accentBorder}`
                        : 'border-slate-200/85 shadow-[0_6px_20px_rgba(15,23,42,0.03)] hover:-translate-y-0.5 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`grid h-11 w-11 place-items-center rounded-xl border transition-[background-color,color,transform] duration-300 ${
                          isHighlighted
                            ? `scale-105 border-transparent text-white shadow-md ${step.accentBg}`
                            : step.accentSoft
                        }`}
                      >
                        {step.icon}
                      </span>

                      <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-slate-400">
                        {step.number}
                      </span>
                    </div>

                    <span className="mt-5 inline-flex w-fit rounded-full bg-slate-100 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-slate-600">
                      {step.tag}
                    </span>

                    <h3 className="mt-2.5 mb-2 text-[20px] font-bold tracking-[-0.02em] text-[#111827]">
                      {step.title}
                    </h3>

                    <p className="m-0 text-[13.5px] leading-[1.68] text-slate-600">
                      {step.copy}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
