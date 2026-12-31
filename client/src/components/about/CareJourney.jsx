const STEPS = [
  ['01', 'Listen', 'We understand your goals, concerns and daily movement needs.'],
  ['02', 'Assess', 'We evaluate fit, alignment, comfort and current mobility.'],
  ['03', 'Fit', 'We measure, design and refine your individual solution.'],
  ['04', 'Follow up', 'We adjust, support and stay involved as your needs change.'],
]

export default function CareJourney() {
  return (
    <section className="bg-[#e9eddf] py-20 sm:py-24 lg:py-28" aria-labelledby="process-title">
      <div className="mx-auto w-[min(1180px,calc(100%-48px))] max-[780px]:w-[calc(100%-32px)]">
        <div className="max-w-[620px]">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#71806a]">
            Your care journey
          </span>
          <h2
            id="process-title"
            className="mt-4 font-serif text-[clamp(38px,5vw,58px)] leading-[1.05] tracking-[-0.035em] text-[#17372f]"
          >
            Simple care.
            <span className="block italic text-[#728168]">Carefully delivered.</span>
          </h2>
        </div>

        <ol className="relative mt-12 grid list-none gap-px overflow-hidden border border-[#17372f]/10 bg-[#17372f]/10 p-0 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([number, title, copy]) => (
            <li
              key={number}
              className="group bg-[#fffdf7] p-7 transition-colors duration-200 hover:bg-[#f3efe4] sm:p-8"
            >
              <span className="text-[11px] font-bold text-[#9a8660]">{number}</span>
              <h3 className="mt-7 font-serif text-[28px] text-[#17372f]">{title}</h3>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#526158]">{copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
