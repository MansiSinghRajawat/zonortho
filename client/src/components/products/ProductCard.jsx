import { buildWhatsAppUrl } from '../../data/servicesData'

function CategoryIcon({ code = '' }) {
  if (code.startsWith('OR-')) {
    return (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="6.5" y="3.5" width="11" height="4.5" rx="1.5" />
        <rect x="6.5" y="16" width="11" height="4.5" rx="1.5" />
        <path d="M8.5 8v8M15.5 8v8" />
      </svg>
    )
  }
  if (code.startsWith('FC-')) {
    return (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 16.5c1.5 2 4.3 2.5 7 1.8 2.8-.7 5.2-1.2 7.5-.2 1.2.5 2.1-.3 1.9-1.4-.4-2.1-2.5-3.2-5-3.2-2.2 0-4 .7-6.2.7-1.6 0-3-.6-4-1.5Z" />
        <path d="M7.5 11.2c0-2.5 2-4.7 4.5-4.7s4.5 2.2 4.5 4.7" />
      </svg>
    )
  }
  if (code.startsWith('SR-')) {
    return (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 11V6a2 2 0 0 0-4 0v5" />
        <path d="M14 10V4a2 2 0 0 0-4 0v6" />
        <path d="M10 10.5V6a2 2 0 0 0-4 0v8a6 6 0 0 0 6 6h2a6 6 0 0 0 6-6v-3a2 2 0 0 0-4 0" />
      </svg>
    )
  }
  if (code.startsWith('OS-')) {
    return (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3 5 6v6c0 4.5 3 8.2 7 9 4-.8 7-4.5 7-9V6l-7-3Z" />
        <path d="M12 8.5v7M8.5 12h7" />
      </svg>
    )
  }
  if (code.startsWith('SO-')) {
    return (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="7" width="16" height="12" rx="2" />
        <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
        <path d="M12 10.5v5M9.5 13h5" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 3h6l-1 6a2 2 0 0 1-2 1.7h0A2 2 0 0 1 10 9Z" />
      <path d="M12 10.7v6.3" />
      <circle cx="12" cy="14" r="1.4" />
      <path d="M10.5 17h4.5c1.8 0 3.2 1 3.8 2.4.2.4-.1.6-.5.6H9.2c-.7 0-1.2-.5-1.2-1.2Z" />
    </svg>
  )
}

export default function ProductCard({ product, onNavigate }) {
  const waUrl = buildWhatsAppUrl(
    `Hello Zonortho Healthcare, I would like to enquire about ${product.name} (${product.code}).`,
  )

  return (
    <article
      role="link"
      tabIndex={0}
      onClick={(event) => {
        if (event.target.closest('a, button')) return
        onNavigate?.(event, {
          href: `/products/${product.code.toLowerCase()}`,
          isRoute: true,
        })
      }}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onNavigate?.(event, {
            href: `/products/${product.code.toLowerCase()}`,
            isRoute: true,
          })
        }
      }}
      className="group flex h-full cursor-pointer flex-col border border-[#17372f]/12 bg-[#fffdf7] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-[#17372f]/25 hover:shadow-[0_18px_44px_rgba(23,55,47,0.08)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#e9eddf]">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={`h-full w-full ${product.imageFit === 'contain' ? 'object-contain p-5' : 'object-cover'}`}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center text-[#71806a]">
            <span className="grid h-16 w-16 place-items-center border border-[#17372f]/10 bg-[#fffdf7]">
              <CategoryIcon code={product.code} />
            </span>
            <span className="mt-3 text-[10.5px] font-bold uppercase tracking-[0.12em]">
              {product.serviceTitle}
            </span>
          </div>
        )}

        <span className="absolute top-3 right-3 bg-[#fffdf7]/95 px-2.5 py-1 text-[10.5px] font-bold tracking-[0.08em] text-[#17372f]">
          {product.code}
        </span>
        {product.servicePath && onNavigate ? (
          <button
            type="button"
            onClick={(event) =>
              onNavigate(event, { href: product.servicePath, isRoute: true })
            }
            className="absolute top-3 left-3 bg-[#17372f] px-2.5 py-1.5 text-[10.5px] font-bold text-[#fffdf7]"
          >
            {product.serviceTitle}
          </button>
        ) : (
          <span className="absolute top-3 left-3 bg-[#17372f] px-2.5 py-1.5 text-[10.5px] font-bold text-[#fffdf7]">
            {product.group || product.serviceTitle}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="font-serif text-[22px] leading-[1.15] text-[#17372f] sm:text-[24px]">
          {product.name}
        </h2>
        <p className="mt-3 line-clamp-2 text-[13.5px] leading-[1.68]">
          {product.shortDesc}
        </p>

        <div className="mt-5 flex flex-wrap gap-x-3 gap-y-2 border-t border-[#17372f]/10 pt-4 text-[11.5px] font-semibold">
          {product.features.slice(0, 3).map((feature) => (
            <span key={feature} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9a8660]" />
              {feature}
            </span>
          ))}
        </div>

        <p className="mt-5 mb-0 text-[12px] leading-[1.6]">
          <strong className="text-[#17372f]">Ideal for:</strong> {product.bestFor}
        </p>

        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={(event) => onNavigate?.(event, {
              href: `/products/${product.code.toLowerCase()}`,
              isRoute: true,
            })}
            className="flex items-center justify-center gap-2 border border-[#17372f]/15 px-4 py-3 text-[12.5px] font-bold text-[#17372f]"
          >
            View details
            <span aria-hidden="true">→</span>
          </button>
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 border border-[#17372f]/15 bg-[#17372f] px-4 py-3 text-[12.5px] font-bold text-white"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  )
}
