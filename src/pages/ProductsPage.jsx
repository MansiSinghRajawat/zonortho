import { useMemo, useState } from 'react'
import {
  ALL_PRODUCTS,
  SERVICES,
  buildWhatsAppUrl,
} from '../data/servicesData'
import ProductCard from '../components/products/ProductCard'

const SHELL = 'mx-auto w-[min(1220px,calc(100%-48px))] max-[780px]:w-[calc(100%-32px)]'

export default function ProductsPage({ onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [query, setQuery] = useState('')

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ALL_PRODUCTS.filter((product) => {
      const matchesCat =
        selectedCategory === 'all' || product.serviceId === selectedCategory
      if (!matchesCat) return false
      if (!q) return true
      return (
        product.name.toLowerCase().includes(q) ||
        product.shortDesc.toLowerCase().includes(q) ||
        product.bestFor.toLowerCase().includes(q) ||
        product.serviceTitle.toLowerCase().includes(q) ||
        product.code.toLowerCase().includes(q) ||
        product.features.some((f) => f.toLowerCase().includes(q))
      )
    })
  }, [selectedCategory, query])

  const resetFilters = () => {
    setSelectedCategory('all')
    setQuery('')
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8fafc] pt-[84px] text-slate-700 max-[780px]:pt-[66px]">
      {/* Clean Editorial Header */}
      <section className="relative border-b border-slate-200/80 bg-[linear-gradient(180deg,#f3f7ff_0%,#ffffff_100%)] py-12 sm:py-16">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(29,95,214,0.09)_0%,transparent_70%)] blur-3xl"
          aria-hidden="true"
        />

        <div className={`${SHELL} relative z-10`}>
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-[12.5px] font-medium text-slate-500">
            <a
              href="/"
              onClick={(e) => onNavigate(e, { isHome: true, scrollToTop: true })}
              className="transition-colors hover:text-[#1d5fd6]"
            >
              Home
            </a>
            <span className="text-slate-300" aria-hidden="true">/</span>
            <span className="font-semibold text-[#1d5fd6]">Products</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1d5fd6]/15 bg-[#eef4ff] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#1d5fd6]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Complete Catalogue · {ALL_PRODUCTS.length} Solutions
            </span>
            <h1 className="mt-4 text-[clamp(30px,4.4vw,50px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0f172a]">
              All prosthetic, orthotic &amp;{' '}
              <span className="text-[#1d5fd6]">footcare products</span>
            </h1>
            <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.72] text-slate-600">
              Browse every clinical solution across all four Zonortho
              specialties. Filter by category or search by product name, then
              enquire directly on WhatsApp for fitting and availability.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="py-8 sm:py-10">
        <div className={SHELL}>
          <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)] lg:flex-row lg:items-center lg:justify-between lg:p-5">
            {/* Category Pills */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter products by service"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`cursor-pointer rounded-full border px-4 py-2 text-[12.5px] font-semibold transition-colors ${
                  selectedCategory === 'all'
                    ? 'border-[#0f172a] bg-[#0f172a] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:text-[#0f172a]'
                }`}
              >
                All ({ALL_PRODUCTS.length})
              </button>

              {SERVICES.map((s) => {
                const isActive = selectedCategory === s.id
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(s.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-[12.5px] font-semibold transition-colors ${
                      isActive
                        ? 'border-[#1d5fd6] bg-[#1d5fd6] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:text-[#0f172a]'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${isActive ? 'bg-white' : s.dotClass}`}
                      aria-hidden="true"
                    />
                    <span>
                      {s.shortTitle} ({s.products.length})
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-[290px]">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search AFO, silicone, insoles..."
                aria-label="Search products"
                className="h-11 w-full rounded-full border border-slate-200 bg-slate-50 pr-4 pl-10 text-[13.5px] text-[#0f172a] outline-none transition-[border-color,background-color,box-shadow] placeholder:text-slate-400 focus:border-[#1d5fd6] focus:bg-white focus:[box-shadow:0_0_0_3px_rgba(29,95,214,0.1)]"
              />
            </div>
          </div>

          {/* Result Summary */}
          <div className="mt-6 mb-6 flex flex-wrap items-center justify-between gap-2 text-[13px] text-slate-500">
            <span>
              Showing <strong className="text-[#0f172a]">{filteredProducts.length}</strong>{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
            </span>
            {(selectedCategory !== 'all' || query.trim() !== '') && (
              <button
                type="button"
                onClick={resetFilters}
                className="cursor-pointer font-semibold text-[#1d5fd6] hover:text-[#0f172a]"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Product Cards Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.code}
                  product={product}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center">
              <p className="text-[18px] font-bold text-[#0f172a]">
                No matching products found
              </p>
              <p className="mt-2 text-[14px] text-slate-600">
                Try another search term, or message us directly on WhatsApp for custom requirements.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="cursor-pointer rounded-full border border-slate-300 bg-white px-5 py-2.5 text-[13px] font-semibold text-[#0f172a] hover:border-[#1d5fd6] hover:text-[#1d5fd6]"
                >
                  Show all products
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Zonortho Healthcare, I am looking for: ${query || 'a custom orthopedic product'}.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1d5fd6] px-5 py-2.5 text-[13px] font-bold text-white hover:bg-[#0f172a]"
                >
                  <span>Ask on WhatsApp</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          )}

          {/* Bottom Custom Enquiry Band */}
          <div className="mt-14 flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#0f172a] px-7 py-8 text-white sm:flex-row sm:items-center sm:px-10">
            <div>
              <h2 className="m-0 text-[20px] font-bold sm:text-[22px]">
                Looking for a custom size or specific component?
              </h2>
              <p className="mt-1 mb-0 text-[14px] text-white/70">
                Share a photo or prescription on WhatsApp and our team will guide you promptly.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                'Hello Zonortho Healthcare, I would like to enquire about a custom prosthetic or orthotic product.',
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-[13.5px] font-bold text-[#0f172a] transition-colors hover:bg-[#eef4ff]"
            >
              <span>Message on WhatsApp</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
