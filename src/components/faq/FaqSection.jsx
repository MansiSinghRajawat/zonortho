import { useState } from 'react'

const WA_FAQ_URL =
  'https://wa.me/919424526821?text=Hello%20Zonortho%20Healthcare%2C%20I%20have%20a%20question%20about%20a%20consultation.'

const FAQ_ITEMS = [
  {
    id: 'fitting-time',
    tag: 'Fitting Time',
    question: 'How long does it take to fit a custom prosthesis or orthotic brace?',
    answer:
      'The timeline depends on the type of device — whether it is a below-knee or above-knee prosthesis, AFO/KAFO brace, or custom insole. Every case begins with a clinical assessment and precise measurement, followed by fabrication and a trial fitting. Your specialist shares the exact schedule clearly during your consultation.',
  },
  {
    id: 'home-visits',
    tag: 'Home Visits',
    question: 'Do you offer home-visit consultations and fittings?',
    answer:
      'Yes. Along with appointments at our Namli, Ratlam clinic, we provide home-visit care for patients who find it difficult to travel. Simply message us on WhatsApp or call us to check availability and arrange a convenient visit.',
  },
  {
    id: 'adjustments',
    tag: 'Adjustments',
    question: 'What if my prosthesis or brace needs adjustments later?',
    answer:
      'As your body adapts and daily activity increases, minor alignment or comfort tuning is completely normal. You can reach out to our team anytime for follow-up adjustments, replacement liners, stump socks, or routine maintenance checks.',
  },
  {
    id: 'diabetic-footcare',
    tag: 'Diabetic Footcare',
    question: 'How do custom diabetic insoles and footcare orthotics help?',
    answer:
      'Custom diabetic orthotics and insoles are shaped to distribute pressure evenly under the foot, cushion sensitive spots, and reduce friction during daily walking. They work best alongside regular foot hygiene and your doctor’s ongoing medical advice.',
  },
  {
    id: 'first-visit',
    tag: 'First Visit',
    question: 'What should I bring to my first consultation?',
    answer:
      'If you have any recent prescriptions, medical reports, or X-rays, please bring them along. Also wear comfortable clothing that allows easy access to the limb or joint, and bring any brace, footwear, or prosthesis you currently use.',
  },
  {
    id: 'booking',
    tag: 'Appointments',
    question: 'How can I book a consultation or ask about a specific product?',
    answer:
      'You can message us directly on WhatsApp, call +91 9424526821, or email zonorthohealthcare@gmail.com. You are also welcome to visit our clinic on Station Road, Namli, Ratlam (M.P.) 457222.',
  },
]

export default function FaqSection() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id)

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section
      id="faq"
      aria-label="Frequently asked questions"
      className="relative scroll-mt-[74px] border-t border-slate-200/80 bg-[linear-gradient(180deg,#f1f5f9_0%,#ffffff_55%,#f8fafc_100%)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1220px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Heading + Quick Support Card */}
          <div className="lg:sticky lg:top-[104px] lg:col-span-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1d5fd6]/15 bg-[#eef4ff] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#1d5fd6]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
              Patient FAQ
            </span>

            <h2 className="mt-4 text-[clamp(26px,3.2vw,36px)] font-bold leading-[1.16] tracking-[-0.025em] text-[#0f172a]">
              Quick answers before your{' '}
              <span className="text-[#1d5fd6]">visit</span>
            </h2>

            <p className="mt-3 text-[14.5px] leading-[1.7] text-slate-600">
              Helpful details on fitting timelines, home visits, follow-up
              adjustments, and diabetic footcare at Zonortho Healthcare.
            </p>

            {/* Support Card */}
            <div className="mt-7 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_14px_34px_rgba(15,23,42,0.06)]">
              <p className="m-0 text-[14.5px] font-bold text-[#0f172a]">
                Still have a question?
              </p>
              <p className="mt-1 m-0 text-[13px] leading-relaxed text-slate-600">
                Talk directly with our team for clear guidance on your exact
                requirement.
              </p>

              <div className="mt-4 flex flex-col gap-2.5">
                <a
                  href={WA_FAQ_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1d5fd6] px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_8px_20px_rgba(29,95,214,0.24)] transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-[#0f172a]"
                >
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                    <path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.97-1.53A9.94 9.94 0 1 0 12.04 2zm5.8 14.07c-.24.68-1.4 1.3-1.93 1.37-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.59-.36.79-.36.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.82 2.02.89 2.17.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
                  </svg>
                  <span>Ask on WhatsApp</span>
                </a>
                <a
                  href="tel:+919424526821"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-5 py-2.5 text-[13px] font-semibold text-[#0f172a] transition-colors hover:border-[#1d5fd6]/40 hover:text-[#1d5fd6]"
                >
                  <span>Call +91 9424526821</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Accessible Accordion */}
          <div className="flex flex-col gap-3 lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id
              const panelId = `faq-panel-${item.id}`
              const buttonId = `faq-button-${item.id}`

              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-200 ${
                    isOpen
                      ? 'border-[#1d5fd6]/30 shadow-[0_16px_38px_rgba(15,23,42,0.07)]'
                      : 'border-slate-200/85 hover:border-slate-300'
                  }`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-6 sm:py-5"
                  >
                    <div className="min-w-0">
                      <div className="mb-1.5 flex items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-[#1d5fd6]">
                          0{idx + 1}
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-slate-600">
                          {item.tag}
                        </span>
                      </div>
                      <h3
                        className={`m-0 text-[15.5px] font-bold leading-snug transition-colors sm:text-[17px] ${
                          isOpen ? 'text-[#1d5fd6]' : 'text-[#0f172a]'
                        }`}
                      >
                        {item.question}
                      </h3>
                    </div>

                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,color,transform] duration-200 motion-reduce:transition-none ${
                        isOpen
                          ? 'rotate-45 border-[#1d5fd6] bg-[#1d5fd6] text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-600'
                      }`}
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="m-0 border-t border-slate-100 px-5 pt-3.5 pb-5 text-[14.5px] leading-[1.72] text-slate-600 sm:px-6 sm:pb-6">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
