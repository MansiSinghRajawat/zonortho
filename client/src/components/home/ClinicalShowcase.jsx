import clinicalOrthotics from '../../assets/clinical-orthotics.jpg'

export default function ClinicalShowcase({ onNavigate }) {
  return (
    <section
      
      className="scroll-mt-[74px] bg-[#fffdf7] py-20 sm:py-24 lg:py-28"
      aria-label="About our care"
    >
      <div className="mx-auto grid w-[min(1180px,calc(100%-48px))] items-center gap-12 lg:grid-cols-2 lg:gap-20 max-[780px]:w-[calc(100%-32px)]">
        <div className="relative">
          <div className="aspect-[5/6] overflow-hidden bg-[#dfe4d7]">
            <img
              src={clinicalOrthotics}
              alt="Orthotics specialist assessing a patient's knee and leg brace"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -right-5 -bottom-5 h-28 w-28 border border-[#17372f]/20 bg-[#cbd1bd] max-[780px]:right-3 max-[780px]:bottom-3 max-[780px]:h-20 max-[780px]:w-20 max-[480px]:h-14 max-[480px]:w-14" />
        </div>

        <div className="lg:pr-10">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#71806a]">
            Care for every step
          </span>
          <h2 className="mt-5 font-serif text-[clamp(32px,5vw,62px)] leading-[1.04] tracking-[-0.035em] text-[#17372f]">
            Thoughtful care.
            <span className="block italic text-[#728168]">Built around you.</span>
          </h2>
          <p className="mt-6 max-w-[540px] text-[16px] leading-[1.8] text-[#526158]">
            No two bodies move the same way. We listen first, assess carefully,
            and create a practical mobility plan that fits your body and your life.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 border-t border-[#17372f]/12 pt-7 sm:grid-cols-3">
            {[
              ['01', 'Listen', 'Understand your goals'],
              ['02', 'Measure', 'Plan with precision'],
              ['03', 'Support', 'Adjust and follow up'],
            ].map(([number, title, copy]) => (
              <div key={number}>
                <span className="text-[11px] font-bold text-[#9a8660]">{number}</span>
                <h3 className="mt-2 font-serif text-[21px] text-[#17372f]">{title}</h3>
                <p className="mt-1 text-[13px] leading-[1.55] text-[#68766e]">{copy}</p>
              </div>
            ))}
          </div>

          <a
            href="/about"
            onClick={(event) => onNavigate?.(event, { href: '/about', isAbout: true })}
            className="mt-9 inline-flex items-center gap-3 border-b border-[#17372f] pb-2 text-[13px] font-bold text-[#17372f]"
          >
            Learn about our clinic
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
