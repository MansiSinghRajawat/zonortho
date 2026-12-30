import { buildWhatsAppUrl } from '../../data/servicesData'

function CategoryPlaceholderIcon({ code = '' }) {
  if (code.startsWith('OR-')) {
    return (
      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="6.5" y="3.5" width="11" height="4.5" rx="1.5" />
        <rect x="6.5" y="16" width="11" height="4.5" rx="1.5" />
        <path d="M8.5 8v8M15.5 8v8" />
        <circle cx="8.5" cy="12" r="1.6" />
        <circle cx="15.5" cy="12" r="1.6" />
      </svg>
    )
  }
  if (code.startsWith('FC-')) {
    return (
      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 16.5c1.5 2 4.3 2.5 7 1.8 2.8-.7 5.2-1.2 7.5-.2 1.2.5 2.1-.3 1.9-1.4-.4-2.1-2.5-3.2-5-3.2-2.2 0-4 .7-6.2.7-1.6 0-3-.6-4-1.5-.8-.7-1.8-.3-1.8.8 0 1 .2 2.1.6 3Z" />
        <path d="M7.5 11.2c0-2.5 2-4.7 4.5-4.7s4.5 2.2 4.5 4.7" opacity="0.7" />
        <path d="M12 6.5V4" opacity="0.7" />
      </svg>
    )
  }
  if (code.startsWith('SR-')) {
    return (
      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 11V6a2 2 0 0 0-4 0v5" />
        <path d="M14 10V4a2 2 0 0 0-4 0v6" />
        <path d="M10 10.5V6a2 2 0 0 0-4 0v8a6 6 0 0 0 6 6h2a6 6 0 0 0 6-6v-3a2 2 0 0 0-4 0" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 3h6l-1 6a2 2 0 0 1-2 1.7h0A2 2 0 0 1 10 9Z" />
      <path d="M12 10.7v6.3" />
      <circle cx="12" cy="14" r="1.4" />
      <path d="M10.5 17h4.5c1.8 0 3.2 1 3.8 2.4.2.4-.1.6-.5.6H9.2c-.7 0-1.2-.5-1.2-1.2v-.3c0-.8.7-1.5 1.5-1.5Z" />
    </svg>
  )
}

export default function ProductCard({ product, onNavigate }) {
  const waUrl = buildWhatsAppUrl(
    `Hello Zonortho Healthcare, I would like to enquire about ${product.name} (${product.code}).`,
  )

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-slate-200/85 bg-white p-3 shadow-[0_8px_28px_rgba(15,23,42,0.04)] transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(15,23,42,0.09)] ${product.borderHoverClass}`}
    >
      {/* Dedicated Product Image Frame (always ready for photos) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[linear-gradient(145deg,#f3f7ff_0%,#eaf1fe_100%)]">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={`block h-full w-full ${product.imageFit === 'contain' ? 'object-contain p-4' : 'object-cover object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center gap-2.5 px-6 text-center">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(29,95,214,0.12)_1px,transparent_1px)] bg-[size:18px_18px] opacity-60"
              aria-hidden="true"
            />
            <span className="relative grid h-16 w-16 place-items-center rounded-2xl border border-[#1d5fd6]/15 bg-white/90 text-[#1d5fd6] shadow-[0_10px_24px_rgba(29,95,214,0.08)] transition-transform duration-300 group-hover:scale-105">
              <CategoryPlaceholderIcon code={product.code} />
            </span>
            <span className="relative text-[11px] font-semibold tracking-[0.04em] text-slate-400">
              Image slot · 4:3
            </span>
          </div>
        )}

        {/* Single clean floating code badge */}
        <span className="absolute top-3 right-3 rounded-full border border-slate-200/80 bg-white/90 px-2.5 py-1 font-mono text-[10.5px] font-bold tracking-[0.08em] text-[#0f172a] backdrop-blur-sm">
          {product.code}
        </span>

        {/* Optional clickable category chip on unified /products page */}
        {product.servicePath && onNavigate && (
          <button
            type="button"
            onClick={(e) => onNavigate(e, { href: product.servicePath, isRoute: true })}
            className="absolute top-3 left-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/92 px-2.5 py-1 text-[10.5px] font-bold text-[#1d5fd6] backdrop-blur-sm transition-colors hover:bg-[#1d5fd6] hover:text-white"
          >
            {product.serviceTitle}
          </button>
        )}
      </div>

      {/* Airy, uncluttered content area */}
      <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
        <h3 className="m-0 text-[18.5px] font-bold leading-[1.3] tracking-[-0.02em] text-[#0f172a] transition-colors group-hover:text-[#1d5fd6]">
          {product.name}
        </h3>

        <p className="mt-2.5 line-clamp-2 text-[13.5px] leading-[1.68] text-slate-500">
          {product.shortDesc}
        </p>

        {/* Subtle single-line key attributes (no boxed clutter) */}
        <p className="mt-4 mb-0 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-medium text-slate-600">
          {product.features.slice(0, 3).map((feat, idx) => (
            <span key={feat} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <span className="h-1 w-1 rounded-full bg-[#1d5fd6]/45" aria-hidden="true" />
              )}
              <span>{feat}</span>
            </span>
          ))}
        </p>

        {/* Bottom-aligned action bar */}
        <div className="mt-auto pt-5">
          <p className="mb-3.5 border-t border-slate-100 pt-3.5 text-[12px] leading-relaxed text-slate-500">
            <span className="font-semibold text-[#0f172a]">Ideal for: </span>
            {product.bestFor}
          </p>

          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200/90 bg-[#f8fafc] px-4 py-2.5 text-[13px] font-bold text-[#0f172a] transition-[background-color,color,border-color,box-shadow] duration-200 hover:border-[#1d5fd6] hover:bg-[#1d5fd6] hover:text-white hover:shadow-[0_10px_22px_rgba(29,95,214,0.22)]"
          >
            <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" className="text-[#1d5fd6] transition-colors group-hover/btn:text-white" aria-hidden="true">
              <path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.97-1.53A9.94 9.94 0 1 0 12.04 2zm5.8 14.07c-.24.68-1.4 1.3-1.93 1.37-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.59-.36.79-.36.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.82 2.02.89 2.17.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
            </svg>
            <span>Enquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  )
}
