import { useMemo, useState } from 'react'
import {
  ALL_PRODUCTS,
  PRODUCT_CATEGORIES,
  SUPPORT_GROUPS,
  SURGICAL_GROUPS,
  buildWhatsAppUrl,
} from '../data/servicesData'
import ProductCard from '../components/products/ProductCard'
import productsHeroStudio from '../assets/products-hero-studio.jpg'

const SHELL =
  'mx-auto w-[min(1180px,calc(100%-48px))] max-[780px]:w-[calc(100%-32px)]'

export default function ProductsPage({ onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedGroup, setSelectedGroup] = useState('all')
  const [query, setQuery] = useState('')

  const filteredProducts = useMemo(() => {
    const search = query.trim().toLowerCase()
    return ALL_PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.serviceId !== selectedCategory) {
        return false
      }
      if (
        (selectedCategory === 'orthopedic-supports' ||
          selectedCategory === 'surgical-orthopedic-products') &&
        selectedGroup !== 'all' &&
        product.group !== selectedGroup
      ) {
        return false
      }
      if (!search) return true
      return [
        product.name,
        product.shortDesc,
        product.bestFor,
        product.serviceTitle,
        product.group || '',
        product.code,
        ...product.features,
      ].some((value) => value.toLowerCase().includes(search))
    })
  }, [selectedCategory, selectedGroup, query])

  const selectCategory = (id) => {
    setSelectedCategory(id)
    setSelectedGroup('all')
  }

  const resetFilters = () => {
    setSelectedCategory('all')
    setSelectedGroup('all')
    setQuery('')
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffdf7] pt-[82px] text-[#526158] max-[780px]:pt-[72px]">
      <section className="bg-[#f3efe4] py-12 sm:py-16 lg:py-20" aria-labelledby="products-title">
        <div className={`${SHELL}`}>
          <nav aria-label="Breadcrumb" className="mb-7 flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#71806a]">
            <a
              href="/"
              onClick={(event) => onNavigate?.(event, { isHome: true, scrollToTop: true })}
              className="hover:text-[#17372f]"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#17372f]">Products</span>
          </nav>

          <div className="grid items-stretch gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#71806a]">
                Prosthetic &amp; orthotic supplies
              </span>
              <h1
                id="products-title"
                className="mt-5 max-w-[700px] font-serif text-[clamp(34px,6vw,72px)] leading-[0.98] tracking-[-0.045em] text-[#17372f]"
              >
                Products for
                <span className="block italic text-[#728168]">comfortable movement.</span>
              </h1>
              <p className="mt-6 max-w-[540px] text-[16px] leading-[1.75]">
                Explore clinical-grade prosthetic, orthotic and footcare solutions
                for your needs. Availability and fitting are confirmed individually.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    'Hello Zonortho Healthcare, I need help choosing a prosthetic or orthotic product.',
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 bg-[#17372f] px-6 py-4 text-[13px] font-bold text-[#fffdf7]"
                >
                  Ask for guidance
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href="#products-catalogue"
                  className="inline-flex items-center border-b border-[#17372f] px-2 py-4 text-[13px] font-bold text-[#17372f]"
                >
                  View catalogue
                </a>
              </div>
            </div>
            <div className="relative min-h-[390px] overflow-hidden bg-[#dfe4d7] max-[780px]:min-h-[320px]">
              <img
                src={productsHeroStudio}
                alt="Curated prosthetic foot, ankle-foot orthosis, custom orthopedic insoles, and hinged knee brace arranged on warm stone"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#17372f]/65 via-transparent to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4 border-t border-white/35 pt-4 text-[#fffdf7]">
                <div>
                  <p className="m-0 text-[10px] font-bold uppercase tracking-[0.16em] text-[#dfe5d8]">
                    Individual care
                  </p>
                  <p className="mt-1 m-0 font-serif text-[21px]">
                    Fitted around your life.
                  </p>
                </div>
                <span className="text-[11px] font-bold">{ALL_PRODUCTS.length} options</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="products-catalogue" className="scroll-mt-[82px] py-12 sm:py-16 lg:py-20">
        <div className={`${SHELL}`}>
          <div className="grid min-w-0 gap-4 border-y border-[#17372f]/12 py-5 lg:grid-cols-[1fr_320px] lg:items-center">
            <div
              className="flex min-w-0 flex-wrap gap-2"
              role="tablist"
              aria-label="Filter products by service"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => selectCategory('all')}
                className={`px-4 py-2.5 text-[12.5px] font-bold transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-[#17372f] text-[#fffdf7]'
                    : 'border border-[#17372f]/12 bg-[#fffdf7] text-[#526158] hover:border-[#17372f]/30'
                }`}
              >
                All ({ALL_PRODUCTS.length})
              </button>
              {PRODUCT_CATEGORIES.map((category) => {
                const active = selectedCategory === category.id
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => selectCategory(category.id)}
                    className={`px-4 py-2.5 text-[12.5px] font-bold transition-colors ${
                      active
                        ? 'bg-[#17372f] text-[#fffdf7]'
                        : 'border border-[#17372f]/12 bg-[#fffdf7] text-[#526158] hover:border-[#17372f]/30'
                    }`}
                  >
                    {category.shortTitle} ({category.products.length})
                  </button>
                )
              })}
            </div>

            <div className="relative">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[#71806a]"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products"
                aria-label="Search products"
                className="h-12 w-full border border-[#17372f]/15 bg-[#fffdf7] pr-4 pl-11 text-[13.5px] text-[#17372f] outline-none placeholder:text-[#526158]/55 focus:border-[#17372f] focus:ring-2 focus:ring-[#17372f]/10"
              />
            </div>
          </div>

          {/* Sub-section filter bar + clinical guidance when Supports & Braces is selected */}
          {selectedCategory === 'orthopedic-supports' && (
            <div className="mt-5 space-y-4">
              <div className="flex flex-wrap gap-2" aria-label="Filter supports by body region">
                <button
                  type="button"
                  onClick={() => setSelectedGroup('all')}
                  className={`px-3.5 py-2 text-[11.5px] font-bold transition-colors ${
                    selectedGroup === 'all'
                      ? 'bg-[#71806a] text-[#fffdf7]'
                      : 'border border-[#17372f]/12 bg-[#f3efe4] text-[#526158] hover:border-[#17372f]/30'
                  }`}
                >
                  All Sections (20)
                </button>
                {SUPPORT_GROUPS.map((groupName) => {
                  const active = selectedGroup === groupName
                  const count = ALL_PRODUCTS.filter((p) => p.group === groupName).length
                  return (
                    <button
                      key={groupName}
                      type="button"
                      onClick={() => setSelectedGroup(groupName)}
                      className={`px-3.5 py-2 text-[11.5px] font-bold transition-colors ${
                        active
                          ? 'bg-[#71806a] text-[#fffdf7]'
                          : 'border border-[#17372f]/12 bg-[#f3efe4] text-[#526158] hover:border-[#17372f]/30'
                      }`}
                    >
                      {groupName} ({count})
                    </button>
                  )
                })}
              </div>

              <div className="border-l-2 border-[#9a8660] bg-[#f3efe4] px-5 py-4 text-[13px] leading-[1.68] text-[#526158]">
                <strong className="text-[#17372f]">When ready-made is not enough:</strong>{' '}
                Structural spinal conditions (scoliosis, vertebral fractures, post-operative stabilisation), moderate-to-severe spasticity, or diabetic foot deformities require individually moulded{' '}
                <a
                  href="/services/orthotics"
                  onClick={(event) => onNavigate?.(event, { href: '/services/orthotics', isRoute: true })}
                  className="font-bold text-[#17372f] underline underline-offset-4 hover:text-[#71806a]"
                >
                  custom orthotics (LSO / TLSO / AFO)
                </a>{' '}
                or{' '}
                <a
                  href="/services/foot-care"
                  onClick={(event) => onNavigate?.(event, { href: '/services/foot-care', isRoute: true })}
                  className="font-bold text-[#17372f] underline underline-offset-4 hover:text-[#71806a]"
                >
                  diabetic offloading care
                </a>
                .
              </div>
            </div>
          )}

          {/* Sub-section filter bar + honest supply note when Surgical & Orthopedic is selected */}
          {selectedCategory === 'surgical-orthopedic-products' && (
            <div className="mt-5 space-y-4">
              <div className="flex flex-wrap gap-2" aria-label="Filter surgical and orthopedic supplies by availability">
                <button
                  type="button"
                  onClick={() => setSelectedGroup('all')}
                  className={`px-3.5 py-2 text-[11.5px] font-bold transition-colors ${
                    selectedGroup === 'all'
                      ? 'bg-[#71806a] text-[#fffdf7]'
                      : 'border border-[#17372f]/12 bg-[#f3efe4] text-[#526158] hover:border-[#17372f]/30'
                  }`}
                >
                  All Items (7)
                </button>
                {SURGICAL_GROUPS.map((groupName) => {
                  const active = selectedGroup === groupName
                  const count = ALL_PRODUCTS.filter(
                    (p) =>
                      p.serviceId === 'surgical-orthopedic-products' &&
                      p.group === groupName,
                  ).length
                  return (
                    <button
                      key={groupName}
                      type="button"
                      onClick={() => setSelectedGroup(groupName)}
                      className={`px-3.5 py-2 text-[11.5px] font-bold transition-colors ${
                        active
                          ? 'bg-[#71806a] text-[#fffdf7]'
                          : 'border border-[#17372f]/12 bg-[#f3efe4] text-[#526158] hover:border-[#17372f]/30'
                      }`}
                    >
                      {groupName} ({count})
                    </button>
                  )
                })}
              </div>

              <div className="border-l-2 border-[#9a8660] bg-[#f3efe4] px-5 py-4 text-[13px] leading-[1.68] text-[#526158]">
                <strong className="text-[#17372f]">Transparent supply policy:</strong>{' '}
                For items beyond our standard ready-made range (post-surgery, operation theatre, or general consumables), send us the exact item or prescription on WhatsApp. We confirm availability plainly before taking any order.
              </div>
            </div>
          )}

          <div className="mt-7 mb-6 flex items-center justify-between gap-4 text-[13px]">
            <span>
              Showing <strong className="text-[#17372f]">{filteredProducts.length}</strong>{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
            </span>
            {(selectedCategory !== 'all' || query.trim()) && (
              <button
                type="button"
                onClick={resetFilters}
                className="border-b border-[#17372f] pb-1 font-bold text-[#17372f]"
              >
                Reset filters
              </button>
            )}
          </div>

          {filteredProducts.length ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.code}
                  product={product}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          ) : (
            <div className="border border-[#17372f]/12 bg-[#f3efe4] px-6 py-16 text-center">
              <h2 className="font-serif text-[32px] text-[#17372f]">
                No matching products found
              </h2>
              <p className="mt-2 text-[14px]">
                Try another search term or ask our team about a custom requirement.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="border border-[#17372f]/20 bg-[#fffdf7] px-5 py-3 text-[13px] font-bold text-[#17372f]"
                >
                  Show all products
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Zonortho Healthcare, I am looking for: ${query || 'a custom orthopedic product'}.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#17372f] px-5 py-3 text-[13px] font-bold text-[#fffdf7]"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          )}

          <div className="mt-14 grid items-center gap-6 bg-[#17372f] p-6 text-[#dce4d7] sm:p-10 lg:grid-cols-[1fr_auto]">
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#b9c5b2]">
                Custom requirements
              </span>
              <h2 className="mt-3 font-serif text-[clamp(26px,3.2vw,32px)] leading-[1.12] text-[#fffdf7]">
                Looking for a specific size or component?
              </h2>
              <p className="mt-2 text-[14px]">
                Share a photo or prescription and our team will guide you promptly.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                'Hello Zonortho Healthcare, I would like to enquire about a custom prosthetic or orthotic product.',
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#fffdf7] px-6 py-4 text-[13px] font-bold text-[#17372f]"
            >
              Message on WhatsApp
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
