import { useState } from 'react'

const ITEMS = [
  {
    question: 'How long does a custom fitting take?',
    answer:
      'Timing depends on the device and individual assessment. After clinical evaluation and precise measurement, your specialist will explain the fabrication and trial-fitting timeline clearly.',
  },
  {
    question: 'Do you provide home visits?',
    answer:
      'Yes. Home-visit appointments are available for patients who cannot easily travel to the clinic. Message us to check availability and arrange a convenient visit.',
  },
  {
    question: 'What should I bring to my first appointment?',
    answer:
      'Bring recent prescriptions, reports or X-rays if available, comfortable clothing, and any brace, footwear or prosthesis you currently use.',
  },
  {
    question: 'Can an existing device be adjusted later?',
    answer:
      'Yes. Liners, alignment, straps and comfort can often be adjusted as your body and activity level change. Follow-up support is an important part of our care.',
  },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="scroll-mt-[74px] bg-[#fffdf7] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid w-[min(1180px,calc(100%-48px))] gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20 max-[780px]:w-[calc(100%-32px)]">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#71806a]">
            Good to know
          </span>
          <h2 className="mt-4 font-serif text-[clamp(32px,4.5vw,54px)] leading-[1.05] tracking-[-0.035em] text-[#17372f]">
            Questions before
            <span className="block italic text-[#728168]">your visit</span>
          </h2>
          <p className="mt-5 max-w-[340px] text-[14.5px] leading-[1.75] text-[#526158]">
            Need something specific? Speak directly with our team for clear,
            practical guidance.
          </p>
          <a
            href="tel:+919424526821"
            className="mt-7 inline-flex border-b border-[#17372f] pb-2 text-[13px] font-bold text-[#17372f]"
          >
            Call +91 9424526821
          </a>
        </div>

        <div className="border-t border-[#17372f]/15">
          {ITEMS.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div key={item.question} className="border-b border-[#17372f]/15">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left sm:gap-6 sm:py-6"
                >
                  <span className="font-serif text-[19px] leading-snug text-[#17372f] sm:text-[24px]">
                    {item.question}
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#17372f]/20 text-[20px] text-[#17372f]">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                <div className={isOpen ? 'grid grid-rows-[1fr] pb-6' : 'grid grid-rows-[0fr]'}>
                  <div className="overflow-hidden">
                    <p className="m-0 max-w-[660px] pr-2 text-[14.5px] leading-[1.75] text-[#526158] sm:pr-12">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
