import { useMemo, useState } from 'react'
import {
  ALL_PRODUCTS,
  ALL_SERVICES,
  DISPLAY_PHONE,
  buildWhatsAppUrl,
} from '../data/servicesData'
import ProductCard from '../components/products/ProductCard'

const SHELL =
  'mx-auto w-[min(1180px,calc(100%-48px))] max-[780px]:w-[calc(100%-32px)]'

const CARE_STEPS = [
  {
    num: '01',
    title: 'Assessment',
    desc: 'One-on-one clinical evaluation of anatomy, comfort, and daily mobility goals.',
  },
  {
    num: '02',
    title: 'Measurement',
    desc: 'Accurate sizing, casting, or tracing matched to the right device or component.',
  },
  {
    num: '03',
    title: 'Trial Fitting',
    desc: 'Hands-on alignment and height setup for balance, comfort, and safer movement.',
  },
  {
    num: '04',
    title: 'Follow-Up',
    desc: 'Ongoing tuning, consumables, care guidance, and clinic or home-visit support.',
  },
]

export default function ServiceDetailPage({ service, onNavigate }) {
  const [selectedGroup, setSelectedGroup] = useState('all')
  const [openFaq, setOpenFaq] = useState(0)

  const filteredProducts = useMemo(() => {
    if (!service.groups || selectedGroup === 'all') return service.products
    return service.products.filter((product) => product.group === selectedGroup)
  }, [service, selectedGroup])

  const otherServices = useMemo(
    () => ALL_SERVICES.filter((item) => item.id !== service.id),
    [service.id],
  )

  const waAssessUrl = buildWhatsAppUrl(
    `Hello Zonortho Healthcare, I would like guidance and assessment for ${service.title}.`,
  )

  const scrollToItems = (event) => {
    event.preventDefault()
    document.getElementById('service-products')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffdf7] pt-[82px] text-[#526158] max-[780px]:pt-[72px]">
      {/* Warm Editorial Hero */}
      <section
        className="bg-[#f3efe4] py-10 sm:py-14 lg:py-16"
        aria-labelledby="service-hero-title"
      >
        <div className={SHELL}>
          {/* Top Breadcrumb + 6-Category Switcher */}
          <div className="mb-8 flex flex-col gap-4 border-b border-[#17372f]/12 pb-5 lg:flex-row lg:items-center lg:justify-between">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#71806a]"
            >
              <a
                href="/"
                onClick={(event) =>
                  onNavigate?.(event, { isHome: true, scrollToTop: true })
                }
                className="hover:text-[#17372f]"
              >
                Home
              </a>
              <span aria-hidden="true">/</span>
              <a
                href="/products"
                onClick={(event) =>
                  onNavigate?.(event, { href: '/products', isRoute: true })
                }
                className="hover:text-[#17372f]"
              >
                Services
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#17372f]">{service.shortTitle}</span>
            </nav>

            <div
              role="navigation"
              aria-label="Browse all service categories"
              className="-mx-1 flex min-w-0 items-center gap-1.5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-wrap lg:justify-end"
            >
              {ALL_SERVICES.map((tab) => {
                const active = tab.id === service.id
                return (
                  <a
                    key={tab.id}
                    href={tab.path}
                    aria-current={active ? 'page' : undefined}
                    onClick={(event) =>
                      onNavigate?.(event, { href: tab.path, isRoute: true })
                    }
                    className={`shrink-0 px-3 py-1.5 text-[11.5px] font-bold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#17372f] text-[#fffdf7]'
                        : 'border border-[#17372f]/12 bg-[#fffdf7] text-[#526158] hover:border-[#17372f]/35 hover:text-[#17372f]'
                    }`}
                  >
                    {tab.shortTitle}
                  </a>
                )
              })}
            </div>
          </div>

          {/* Editorial Split Grid */}
          <div className="grid items-stretch gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            <div className="flex flex-col justify-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#71806a]">
                Category {service.index} · {service.eyebrow}
              </span>

              <h1
                id="service-hero-title"
                className="mt-5 max-w-[680px] font-serif text-[clamp(32px,5.2vw,62px)] leading-[1.02] tracking-[-0.04em] text-[#17372f]"
              >
                {service.headline}
              </h1>

              <p className="mt-6 max-w-[560px] text-[15.5px] leading-[1.78] sm:text-[16px]">
                {service.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={waAssessUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 bg-[#17372f] px-6 py-4 text-[13px] font-bold text-[#fffdf7] transition-colors hover:bg-[#2d5146]"
                >
                  <span>Book assessment</span>
                  <span aria-hidden="true">→</span>
                </a>

                <a
                  href="tel:+919424526821"
                  className="inline-flex items-center border border-[#17372f]/20 bg-[#fffdf7] px-5 py-4 text-[13px] font-bold text-[#17372f] transition-colors hover:border-[#17372f]"
                >
                  Call {DISPLAY_PHONE}
                </a>

                <a
                  href="#service-products"
                  onClick={scrollToItems}
                  className="inline-flex items-center border-b border-[#17372f] px-1 py-2 text-[13px] font-bold text-[#17372f]"
                >
                  View {service.products.length} items ↓
                </a>
              </div>
            </div>

            <div className="relative min-h-[340px] overflow-hidden bg-[#dfe4d7] max-[780px]:min-h-[280px] max-[480px]:min-h-[240px]">
              <img
                src={service.heroImage}
                alt={service.heroAlt}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#17372f]/72 via-[#17372f]/10 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4 border-t border-white/35 pt-4 text-[#fffdf7]">
                <div>
                  <p className="m-0 text-[10px] font-bold uppercase tracking-[0.16em] text-[#dfe5d8]">
                    Zonortho Healthcare
                  </p>
                  <p className="mt-1 m-0 font-serif text-[22px] leading-tight">
                    {service.title}
                  </p>
                </div>
                <span className="shrink-0 text-[11px] font-bold">
                  {service.products.length}{' '}
                  {service.products.length === 1 ? 'option' : 'options'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Clinical Benefits Strip */}
      <section className="border-b border-[#17372f]/10 bg-[#fffdf7] py-12 sm:py-14">
        <div
          className={`${SHELL} grid gap-px overflow-hidden border border-[#17372f]/10 bg-[#17372f]/10 md:grid-cols-3`}
        >
          {service.benefits.map((benefit, index) => (
            <div key={benefit.title} className="bg-[#fffdf7] p-7">
              <span className="text-[11px] font-bold tracking-[0.12em] text-[#9a8660]">
                0{index + 1}
              </span>
              <h2 className="mt-3 font-serif text-[24px] leading-snug text-[#17372f]">
                {benefit.title}
              </h2>
              <p className="mt-2.5 mb-0 text-[13.5px] leading-[1.7]">
                {benefit.copy}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Category Products Catalogue */}
      <section
        id="service-products"
        className="scroll-mt-[82px] py-14 sm:py-18 lg:py-20"
        aria-labelledby="service-products-title"
      >
        <div className={SHELL}>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#71806a]">
                {service.shortTitle} catalogue
              </span>
              <h2
                id="service-products-title"
                className="mt-2.5 font-serif text-[clamp(30px,3.8vw,46px)] leading-[1.06] tracking-[-0.03em] text-[#17372f]"
              >
                {service.title}
              </h2>
            </div>

            <a
              href="/products"
              onClick={(event) =>
                onNavigate?.(event, { href: '/products', isRoute: true })
              }
              className="inline-flex w-fit items-center gap-2 border-b border-[#17372f] pb-1.5 text-[13px] font-bold text-[#17372f]"
            >
              <span>Browse all {ALL_PRODUCTS.length} products</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Optional Sub-Group Filters (Supports & Braces / Surgical & Orthopedic) */}
          {service.groups && service.groups.length > 0 && (
            <div className="mb-6 flex flex-wrap gap-2" aria-label={`Filter ${service.shortTitle}`}>
              <button
                type="button"
                onClick={() => setSelectedGroup('all')}
                className={`cursor-pointer px-4 py-2 text-[12px] font-bold transition-colors ${
                  selectedGroup === 'all'
                    ? 'bg-[#17372f] text-[#fffdf7]'
                    : 'border border-[#17372f]/12 bg-[#f3efe4] text-[#526158] hover:border-[#17372f]/30'
                }`}
              >
                All ({service.products.length})
              </button>
              {service.groups.map((groupName) => {
                const active = selectedGroup === groupName
                const count = service.products.filter((p) => p.group === groupName).length
                return (
                  <button
                    key={groupName}
                    type="button"
                    onClick={() => setSelectedGroup(groupName)}
                    className={`cursor-pointer px-4 py-2 text-[12px] font-bold transition-colors ${
                      active
                        ? 'bg-[#17372f] text-[#fffdf7]'
                        : 'border border-[#17372f]/12 bg-[#f3efe4] text-[#526158] hover:border-[#17372f]/30'
                    }`}
                  >
                    {groupName} ({count})
                  </button>
                )
              })}
            </div>
          )}

          {/* Optional Clinical Guidance / Supply Policy Callout */}
          {service.clinicalBanner && (
            <div className="mb-8 border-l-2 border-[#9a8660] bg-[#f3efe4] px-5 py-4 text-[13.5px] leading-[1.7] text-[#526158]">
              <strong className="text-[#17372f]">{service.clinicalBanner.title}</strong>{' '}
              {service.clinicalBanner.copy}
              {service.clinicalBanner.links?.length > 0 && (
                <span className="ml-1 inline-flex flex-wrap gap-x-3 gap-y-1">
                  {service.clinicalBanner.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(event) =>
                        onNavigate?.(event, { href: link.href, isRoute: true })
                      }
                      className="font-bold text-[#17372f] underline underline-offset-4 hover:text-[#71806a]"
                    >
                      Explore {link.label} →
                    </a>
                  ))}
                </span>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.code}
                product={{
                  ...product,
                  serviceId: service.id,
                  serviceTitle: service.shortTitle,
                  servicePath: null,
                }}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Care Journey */}
      <section className="border-y border-[#17372f]/10 bg-[#e9eddf] py-14 sm:py-16">
        <div className={SHELL}>
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#71806a]">
                Fitting process
              </span>
              <h2 className="mt-2 font-serif text-[clamp(28px,3.2vw,40px)] leading-[1.1] text-[#17372f]">
                How your care journey works
              </h2>
            </div>
            <span className="text-[13px] text-[#526158]">
              Namli, Ratlam clinic &amp; home-visit guidance
            </span>
          </div>

          <div className="grid gap-px overflow-hidden border border-[#17372f]/10 bg-[#17372f]/10 sm:grid-cols-2 lg:grid-cols-4">
            {CARE_STEPS.map((step) => (
              <div key={step.num} className="bg-[#fffdf7] p-6">
                <span className="text-[11px] font-bold tracking-[0.12em] text-[#9a8660]">
                  {step.num}
                </span>
                <h3 className="mt-3 font-serif text-[23px] text-[#17372f]">
                  {step.title}
                </h3>
                <p className="mt-2 mb-0 text-[13.5px] leading-[1.68]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service-Specific FAQs */}
      <section className="bg-[#fffdf7] py-16 sm:py-20">
        <div className={`${SHELL} grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]`}>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#71806a]">
              Common questions
            </span>
            <h2 className="mt-3 font-serif text-[clamp(28px,3.4vw,42px)] leading-[1.08] text-[#17372f]">
              About {service.shortTitle.toLowerCase()}
            </h2>
            <p className="mt-4 max-w-[360px] text-[14px] leading-[1.72]">
              Have a specific prescription or clinical query? Message our team on
              WhatsApp for personalised guidance.
            </p>
            <a
              href={waAssessUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 border-b border-[#17372f] pb-1.5 text-[13px] font-bold text-[#17372f]"
            >
              Ask on WhatsApp <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="divide-y divide-[#17372f]/12 border-y border-[#17372f]/12">
            {service.faqs.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-serif text-[19px] leading-snug text-[#17372f] sm:text-[23px]">
                      {item.q}
                    </span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center border border-[#17372f]/20 text-[18px] leading-none text-[#17372f] transition-transform duration-200 ${
                        isOpen ? 'rotate-45 bg-[#17372f] text-[#fffdf7]' : 'bg-[#f3efe4]'
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-250 ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="m-0 pb-5 pr-0 text-[14px] leading-[1.76] sm:pr-8">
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

      {/* Explore All Other 5 Categories */}
      <section className="border-t border-[#17372f]/10 bg-[#f3efe4] py-14 sm:py-16">
        <div className={SHELL}>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#71806a]">
                Continue exploring
              </span>
              <h2 className="mt-2 font-serif text-[30px] text-[#17372f] sm:text-[36px]">
                Other services &amp; categories
              </h2>
            </div>
            <a
              href="/products"
              onClick={(event) =>
                onNavigate?.(event, { href: '/products', isRoute: true })
              }
              className="border-b border-[#17372f] pb-1 text-[13px] font-bold text-[#17372f]"
            >
              View full catalogue →
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((other) => (
              <a
                key={other.id}
                href={other.path}
                onClick={(event) =>
                  onNavigate?.(event, { href: other.path, isRoute: true })
                }
                className="group flex flex-col justify-between border border-[#17372f]/12 bg-[#fffdf7] p-6 transition-colors hover:border-[#17372f]/35"
              >
                <div>
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#9a8660]">
                    Category {other.index} · {other.products.length} items
                  </span>
                  <h3 className="mt-2.5 font-serif text-[24px] leading-snug text-[#17372f]">
                    {other.title}
                  </h3>
                  <p className="mt-2 mb-0 text-[13px] leading-[1.65] text-[#526158]">
                    {other.eyebrow}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold text-[#17372f] transition-transform group-hover:translate-x-1">
                  Open category <span aria-hidden="true">→</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
