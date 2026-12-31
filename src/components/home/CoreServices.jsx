const SERVICES = [
  {
    number: '01',
    title: 'Prosthetics',
    copy: 'Custom lower-limb, upper-limb and cosmetic solutions for natural movement and everyday comfort.',
    items: ['Below & above knee', 'Artificial hands', 'Sports & cosmetic'],
  },
  {
    number: '02',
    title: 'Orthotics',
    copy: 'Custom braces and supports that improve alignment, stability and confidence while walking.',
    items: ['AFO & KAFO braces', 'Knee & spinal braces', 'Custom splints'],
  },
  {
    number: '03',
    title: 'Foot & diabetic care',
    copy: 'Pressure-relieving insoles and footcare support for comfort, protection and healthier movement.',
    items: ['Custom insoles', 'Diabetic footcare', 'Plantar fasciitis'],
  },
]

export default function CoreServices() {
  return (
    <section
      id="services"
      className="scroll-mt-[74px] bg-[#e9eddf] py-20 sm:py-24 lg:py-28"
      aria-label="Our core services"
    >
      <div className="mx-auto w-[min(1180px,calc(100%-48px))] max-[780px]:w-[calc(100%-32px)]">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_420px]">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#71806a]">
              Ways we can help
            </span>
            <h2 className="mt-4 font-serif text-[clamp(38px,5vw,58px)] leading-[1.05] tracking-[-0.035em] text-[#17372f]">
              Our clinical services
            </h2>
          </div>
          <p className="m-0 pb-1 text-[15px] leading-[1.75] text-[#526158]">
            Assessment, fitting and ongoing support for prosthetic, orthotic and
            mobility needs — in clinic or at home.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden border border-[#17372f]/10 bg-[#17372f]/10 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.number}
              className="group min-h-[390px] bg-[#fffdf7] p-8 transition-colors duration-300 hover:bg-[#17372f] sm:p-9"
            >
              <span className="text-[11px] font-bold text-[#9a8660] transition-colors group-hover:text-[#cbbd9d]">
                {service.number}
              </span>
              <h3 className="mt-8 font-serif text-[32px] leading-none text-[#17372f] transition-colors group-hover:text-[#fffdf7]">
                {service.title}
              </h3>
              <p className="mt-5 text-[14.5px] leading-[1.72] text-[#526158] transition-colors group-hover:text-[#d9e1d5]">
                {service.copy}
              </p>
              <ul className="mt-8 list-none border-t border-[#17372f]/10 p-0 pt-5 transition-colors group-hover:border-white/15">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="mt-2 flex items-center gap-2 text-[13px] font-semibold text-[#526158] transition-colors group-hover:text-[#fffdf7]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#9a8660]" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-5 border-b border-[#17372f]/15 pb-7 sm:flex-row sm:items-center">
          <p className="m-0 font-serif text-[22px] text-[#17372f]">
            Not sure where to begin?
          </p>
          <a
            href="https://wa.me/919424526821?text=Hello%20Zonortho%20Healthcare%2C%20I%20need%20guidance%20on%20choosing%20a%20prosthetic%20or%20orthotic%20solution."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-[#17372f] px-5 py-3.5 text-[12.5px] font-bold text-white"
          >
            Talk with our team
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
