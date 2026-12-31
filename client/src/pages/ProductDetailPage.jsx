import { buildWhatsAppUrl } from '../data/servicesData'

const SHELL =
  'mx-auto w-[min(1180px,calc(100%-48px))] max-[780px]:w-[calc(100%-32px)]'

function CategoryIcon({ code = '' }) {
  if (code.startsWith('OR-')) {
    return (
      <svg viewBox="0 0 24 24" width="54" height="54" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="6.5" y="3.5" width="11" height="4.5" rx="1.5" />
        <rect x="6.5" y="16" width="11" height="4.5" rx="1.5" />
        <path d="M8.5 8v8M15.5 8v8" />
      </svg>
    )
  }
  if (code.startsWith('FC-')) {
    return (
      <svg viewBox="0 0 24 24" width="54" height="54" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 16.5c1.5 2 4.3 2.5 7 1.8 2.8-.7 5.2-1.2 7.5-.2 1.2.5 2.1-.3 1.9-1.4-.4-2.1-2.5-3.2-5-3.2-2.2 0-4 .7-6.2.7-1.6 0-3-.6-4-1.5Z" />
        <path d="M7.5 11.2c0-2.5 2-4.7 4.5-4.7s4.5 2.2 4.5 4.7" />
      </svg>
    )
  }
  if (code.startsWith('SR-')) {
    return (
      <svg viewBox="0 0 24 24" width="54" height="54" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 11V6a2 2 0 0 0-4 0v5" />
        <path d="M14 10V4a2 2 0 0 0-4 0v6" />
        <path d="M10 10.5V6a2 2 0 0 0-4 0v8a6 6 0 0 0 6 6h2a6 6 0 0 0 6-6v-3a2 2 0 0 0-4 0" />
      </svg>
    )
  }
  if (code.startsWith('OS-')) {
    return (
      <svg viewBox="0 0 24 24" width="54" height="54" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3 5 6v6c0 4.5 3 8.2 7 9 4-.8 7-4.5 7-9V6l-7-3Z" />
        <path d="M12 8.5v7M8.5 12h7" />
      </svg>
    )
  }
  if (code.startsWith('SO-')) {
    return (
      <svg viewBox="0 0 24 24" width="54" height="54" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="7" width="16" height="12" rx="2" />
        <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
        <path d="M12 10.5v5M9.5 13h5" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" width="54" height="54" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 3h6l-1 6a2 2 0 0 1-2 1.7h0A2 2 0 0 1 10 9Z" />
      <path d="M12 10.7v6.3" />
      <circle cx="12" cy="14" r="1.4" />
      <path d="M10.5 17h4.5c1.8 0 3.2 1 3.8 2.4.2.4-.1.6-.5.6H9.2c-.7 0-1.2-.5-1.2-1.2Z" />
    </svg>
  )
}

export default function ProductDetailPage({ product, relatedProducts = [], onNavigate }) {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello Zonortho Healthcare, I would like detailed guidance and availability for ${product.name} (${product.code}).`,
  )

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffdf7] pt-[82px] text-[#526158] max-[780px]:pt-[72px]">
      <section className="bg-[#f3efe4] py-10 sm:py-14 lg:py-16" aria-labelledby="product-detail-title">
        <div className={`${SHELL}`}>
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#71806a]">
            <a href="/" onClick={(event) => onNavigate?.(event, { isHome: true, scrollToTop: true })} className="hover:text-[#17372f]">Home</a>
            <span aria-hidden="true">/</span>
            <a href="/products" onClick={(event) => onNavigate?.(event, { href: '/products', isRoute: true })} className="hover:text-[#17372f]">Products</a>
            <span aria-hidden="true">/</span>
            <span className="text-[#17372f]">{product.code}</span>
          </nav>

          <div className="grid items-stretch gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
            <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#e9eddf] sm:min-h-[340px]">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className={`h-full w-full ${product.imageFit === 'contain' ? 'object-contain p-8' : 'object-cover'}`}
                />
              ) : (
                <div className="flex flex-col items-center text-[#71806a]">
                  <span className="grid h-28 w-28 place-items-center border border-[#17372f]/10 bg-[#fffdf7]">
                    <CategoryIcon code={product.code} />
                  </span>
                  <span className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em]">
                    {product.serviceTitle}
                  </span>
                </div>
              )}
              <span className="absolute top-5 left-5 bg-[#17372f] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#fffdf7]">
                {product.serviceTitle}
              </span>
              <span className="absolute right-5 bottom-5 bg-[#fffdf7]/95 px-3 py-2 text-[11px] font-bold tracking-[0.12em] text-[#17372f]">
                {product.code}
              </span>
            </div>

            <div className="flex flex-col justify-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#71806a]">
                Zonortho product guide
              </span>
              <h1
                id="product-detail-title"
                className="mt-4 max-w-[680px] font-serif text-[clamp(32px,5vw,66px)] leading-[1.0] tracking-[-0.04em] text-[#17372f]"
              >
                {product.name}
              </h1>
              <p className="mt-6 max-w-[620px] text-[16px] leading-[1.78]">
                {product.shortDesc}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 bg-[#17372f] px-6 py-4 text-[13px] font-bold text-[#fffdf7]"
                >
                  Check availability
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href="tel:+919424526821"
                  className="inline-flex items-center border-b border-[#17372f] px-2 py-4 text-[13px] font-bold text-[#17372f]"
                >
                  Call the clinic
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className={`${SHELL} grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-14`}>
          <div className="min-w-0">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#71806a]">
              Product overview
            </span>
            <h2 className="mt-4 font-serif text-[clamp(28px,3.8vw,46px)] leading-[1.08] text-[#17372f]">
              Designed around your comfort and mobility.
            </h2>
            <p className="mt-6 max-w-[720px] text-[15.5px] leading-[1.82]">
              {product.clinicalNote ||
                'Selection, component choice and final fitting are confirmed after a clinical assessment so the solution matches your anatomy, activity level and daily routine.'}
            </p>

            <div className="mt-10 grid gap-px overflow-hidden border border-[#17372f]/10 bg-[#17372f]/10 sm:grid-cols-2 lg:grid-cols-3">
              {product.features.map((feature, index) => (
                <div key={feature} className="bg-[#fffdf7] p-6">
                  <span className="text-[10.5px] font-bold text-[#9a8660]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 font-serif text-[21px] leading-snug text-[#17372f]">
                    {feature}
                  </h3>
                </div>
              ))}
            </div>

            <p className="mt-6 border-l-2 border-[#9a8660] pl-4 text-[13px] leading-[1.7] text-[#526158]">
              <strong className="text-[#17372f]">Clinical note:</strong> Information on this page is for general guidance only. Device type, sizing, and suitability are confirmed during an individual assessment and do not replace advice from your physician or orthopaedic surgeon.
            </p>
          </div>

          <aside className="h-fit border border-[#17372f]/12 bg-[#f3efe4] p-6 sm:p-7">
            <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#71806a]">
              Ideal for
            </span>
            <p className="mt-3 font-serif text-[24px] leading-[1.35] text-[#17372f]">
              {product.bestFor}
            </p>
            <div className="mt-6 border-t border-[#17372f]/12 pt-5">
              <p className="m-0 text-[12.5px] leading-[1.65]">
                Final specifications and availability are confirmed during consultation.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 flex items-center justify-center bg-[#17372f] px-5 py-3.5 text-[12.5px] font-bold text-[#fffdf7]"
              >
                Enquire on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="border-t border-[#17372f]/10 bg-[#e9eddf] py-16" aria-labelledby="related-products-title">
          <div className={`${SHELL}`}>
            <h2 id="related-products-title" className="font-serif text-[38px] text-[#17372f]">
              Related products
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={(event) => onNavigate?.(event, {
                    href: `/products/${item.code.toLowerCase()}`,
                    isRoute: true,
                  })}
                  className="border border-[#17372f]/12 bg-[#fffdf7] p-6 text-left transition-colors hover:border-[#17372f]/30"
                >
                  <span className="text-[10.5px] font-bold text-[#9a8660]">{item.code}</span>
                  <h3 className="mt-3 font-serif text-[23px] leading-tight text-[#17372f]">{item.name}</h3>
                  <span className="mt-5 inline-flex border-b border-[#17372f] pb-1 text-[12px] font-bold text-[#17372f]">
                    View details →
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
