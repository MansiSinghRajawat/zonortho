import { useState } from 'react'
import {
  DISPLAY_PHONE,
  SERVICES,
  buildWhatsAppUrl,
} from '../data/servicesData'
import ProductCard from '../components/products/ProductCard'

const SHELL = 'mx-auto w-[min(1220px,calc(100%-48px))] max-[780px]:w-[calc(100%-32px)]'

const MINI_STEPS = [
  { num: '01', title: 'Assessment', desc: 'Clinical evaluation of anatomy, comfort, and daily mobility goals.' },
  { num: '02', title: 'Measurement', desc: 'Accurate casting, tracing, and component selection tailored to you.' },
  { num: '03', title: 'Trial Fitting', desc: 'Hands-on alignment check for stability, balance, and natural stride.' },
  { num: '04', title: 'Follow-Up', desc: 'Ongoing comfort tuning, liners, maintenance, and clinic/home support.' },
]

export default function ServiceDetailPage({ service, onNavigate }) {
  const [openFaq, setOpenFaq] = useState(0)

  const waAssessUrl = buildWhatsAppUrl(
    `Hello Zonortho Healthcare, I would like to book an assessment for ${service.title}.`,
  )

  const otherServices = SERVICES.filter((s) => s.id !== service.id)

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8fafc] pt-[84px] text-slate-700 max-[780px]:pt-[66px]">
      {/* Split Editorial Hero */}
      <section className="relative border-b border-slate-200/80 bg-[linear-gradient(180deg,#f3f7ff_0%,#ffffff_100%)] py-12 sm:py-16 lg:py-20">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-[380px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(29,95,214,0.08)_0%,transparent_70%)] blur-3xl"
          aria-hidden="true"
        />

        <div className={`${SHELL} relative z-10`}>
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-[12.5px] font-medium text-slate-500">
            <a
              href="/"
              onClick={(e) => onNavigate(e, { isHome: true, scrollToTop: true })}
              className="transition-colors hover:text-[#1d5fd6]"
            >
              Home
            </a>
            <span className="text-slate-300" aria-hidden="true">/</span>
            <a
              href="/products"
              onClick={(e) => onNavigate(e, { href: '/products', isRoute: true })}
              className="transition-colors hover:text-[#1d5fd6]"
            >
              Services
            </a>
            <span className="text-slate-300" aria-hidden="true">/</span>
            <span className={`font-semibold ${service.textAccentClass}`}>
              {service.title}
            </span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left copy */}
            <div className="lg:col-span-7">
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] ${service.badgeClass}`}
              >
                <span className={`h-2 w-2 rounded-full ${service.dotClass}`} aria-hidden="true" />
                Specialty {service.index} · {service.eyebrow}
              </span>

              <h1 className="mt-5 text-[clamp(32px,4.6vw,54px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0f172a]">
                {service.headline}
              </h1>

              <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.75] text-slate-600 sm:text-[16.5px]">
                {service.description}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={waAssessUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[13.5px] font-bold text-white transition-[transform,background-color] duration-150 hover:-translate-y-0.5 ${service.buttonClass}`}
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.97-1.53A9.94 9.94 0 1 0 12.04 2zm5.8 14.07c-.24.68-1.4 1.3-1.93 1.37-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.59-.36.79-.36.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.82 2.02.89 2.17.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
                  </svg>
                  <span>Book Assessment</span>
                </a>

                <a
                  href={`tel:+919424526821`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-[13.5px] font-semibold text-[#0f172a] transition-colors hover:border-[#1d5fd6] hover:text-[#1d5fd6]"
                >
                  <span>Call {DISPLAY_PHONE}</span>
                </a>

                <a
                  href="/products"
                  onClick={(e) => onNavigate(e, { href: '/products', isRoute: true })}
                  className="inline-flex items-center justify-center gap-1.5 px-2 py-2 text-[13.5px] font-semibold text-slate-600 transition-colors hover:text-[#1d5fd6]"
                >
                  <span>All products</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            {/* Right visual card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-[440px] overflow-hidden rounded-[26px] border-4 border-white bg-slate-900 shadow-[0_26px_64px_rgba(15,23,42,0.14)] lg:mr-0 lg:ml-auto">
                <div className={`${service.heroAspect} w-full overflow-hidden`}>
                  <img
                    src={service.heroImage}
                    alt={service.heroAlt}
                    className="block h-full w-full object-cover object-center"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 bg-white px-5 py-3.5">
                  <div>
                    <span className={`block text-[10px] font-bold uppercase tracking-[0.14em] ${service.textAccentClass}`}>
                      Zonortho Healthcare
                    </span>
                    <span className="block text-[14px] font-bold text-[#0f172a]">
                      {service.products.length} Specialised Solutions
                    </span>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                    Clinic &amp; Home Care
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Strip */}
      <section className="border-b border-slate-200/80 bg-white py-12">
        <div className={`${SHELL} grid grid-cols-1 gap-5 md:grid-cols-3`}>
          {service.benefits.map((b, idx) => (
            <div
              key={b.title}
              className={`rounded-2xl border p-6 ${service.softCardClass}`}
            >
              <span className={`font-mono text-[11px] font-bold tracking-[0.12em] ${service.textAccentClass}`}>
                0{idx + 1}
              </span>
              <h2 className="mt-2.5 text-[18px] font-bold text-[#0f172a]">
                {b.title}
              </h2>
              <p className="mt-2 mb-0 text-[13.5px] leading-[1.65] text-slate-600">
                {b.copy}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6 Specific Products Grid */}
      <section className="py-16 sm:py-20" aria-labelledby="service-products-title">
        <div className={SHELL}>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className={`text-[11px] font-bold uppercase tracking-[0.18em] ${service.textAccentClass}`}>
                {service.shortTitle} Catalogue
              </span>
              <h2
                id="service-products-title"
                className="mt-2 text-[clamp(26px,3.4vw,38px)] font-bold leading-[1.14] tracking-[-0.025em] text-[#0f172a]"
              >
                {service.shortTitle} solutions &amp; products
              </h2>
            </div>

            <a
              href="/products"
              onClick={(e) => onNavigate(e, { href: '/products', isRoute: true })}
              className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-[13px] font-semibold text-[#0f172a] shadow-sm transition-colors hover:border-[#1d5fd6]/40 hover:text-[#1d5fd6]"
            >
              <span>Browse all products</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {service.products.map((product) => (
              <ProductCard
                key={product.code}
                product={{
                  ...product,
                  dotClass: service.dotClass,
                  badgeClass: service.badgeClass,
                  textAccentClass: service.textAccentClass,
                  barGradientClass: service.barGradientClass,
                  borderHoverClass: service.borderHoverClass,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Compact 4-Step Care Strip */}
      <section className="border-y border-slate-200/80 bg-white py-14 sm:py-16">
        <div className={SHELL}>
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1d5fd6]">
                Fitting Process
              </span>
              <h2 className="mt-1.5 text-[clamp(22px,2.8vw,32px)] font-bold tracking-[-0.025em] text-[#0f172a]">
                How your care journey works
              </h2>
            </div>
            <span className="text-[13px] text-slate-500">
              Guided step by step at our Namli, Ratlam clinic
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MINI_STEPS.map((st) => (
              <div
                key={st.num}
                className="rounded-2xl border border-slate-200/80 bg-[#f8fafc] p-5"
              >
                <span className={`font-mono text-[11px] font-bold ${service.textAccentClass}`}>
                  {st.num}
                </span>
                <h3 className="mt-2 text-[16px] font-bold text-[#0f172a]">
                  {st.title}
                </h3>
                <p className="mt-1.5 mb-0 text-[13px] leading-[1.6] text-slate-600">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service-Specific Mini FAQ */}
      <section className="py-16 sm:py-20">
        <div className={`${SHELL} grid grid-cols-1 items-start gap-10 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <span className={`text-[11px] font-bold uppercase tracking-[0.18em] ${service.textAccentClass}`}>
              Common Questions
            </span>
            <h2 className="mt-2 text-[clamp(24px,3vw,34px)] font-bold leading-[1.16] tracking-[-0.025em] text-[#0f172a]">
              Questions about {service.shortTitle.toLowerCase()}
            </h2>
            <p className="mt-3 text-[14px] leading-[1.7] text-slate-600">
              Have a specific medical query? Message our team on WhatsApp for
              personalised advice.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-8">
            {service.faqs.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={item.q}
                  className={`overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-200 ${isOpen ? 'border-[#1d5fd6]/30 shadow-sm' : 'border-slate-200/90'
                    }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-[15px] font-bold text-[#0f172a]">
                      {item.q}
                    </span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-transform duration-200 ${isOpen
                        ? 'rotate-45 border-[#1d5fd6] bg-[#1d5fd6] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-600'
                        }`}
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                  >
                    <div className="overflow-hidden">
                      <p className="m-0 border-t border-slate-100 px-5 pt-3 pb-4 text-[14px] leading-[1.7] text-slate-600">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Explore Other Services */}
      <section className="border-t border-slate-200/80 bg-white py-14 sm:py-16">
        <div className={SHELL}>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[18px] font-bold text-[#0f172a]">
              Explore other specialties
            </h2>
            <a
              href="/products"
              onClick={(e) => onNavigate(e, { href: '/products', isRoute: true })}
              className="text-[13px] font-semibold text-[#1d5fd6] hover:text-[#0f172a]"
            >
              View all products →
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {otherServices.map((other) => (
              <a
                key={other.id}
                href={other.path}
                onClick={(e) => onNavigate(e, { href: other.path, isRoute: true })}
                className={`group flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-[#f8fafc] p-5 transition-[transform,background-color,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-md ${other.borderHoverClass}`}
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                    <span className={`h-2 w-2 rounded-full ${other.dotClass}`} aria-hidden="true" />
                    Specialty {other.index}
                  </span>
                  <h3 className="mt-2 text-[17px] font-bold text-[#0f172a] transition-colors group-hover:text-[#1d5fd6]">
                    {other.title}
                  </h3>
                  <p className="mt-1 mb-0 text-[12.5px] text-slate-500">
                    {other.products.length} products available
                  </p>
                </div>
                <span className="mt-1 text-[16px] text-slate-400 transition-[transform,color] group-hover:translate-x-1 group-hover:text-[#1d5fd6]">
                  →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
