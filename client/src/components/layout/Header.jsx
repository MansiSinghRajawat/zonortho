import { useEffect, useRef, useState } from 'react'
import zonorthoMarkDark from '../../assets/zonortho-mark-dark.png'
import { ALL_PRODUCTS, ALL_SERVICES, buildWhatsAppUrl } from '../../data/servicesData'

function ServiceIcon({ id }) {
  if (id === 'orthotics') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="6.5" y="3.5" width="11" height="4.5" rx="1.5" />
        <rect x="6.5" y="16" width="11" height="4.5" rx="1.5" />
        <path d="M8.5 8v8M15.5 8v8" />
      </svg>
    )
  }
  if (id === 'foot-care') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 16.5c1.5 2 4.3 2.5 7 1.8 2.8-.7 5.2-1.2 7.5-.2 1.2.5 2.1-.3 1.9-1.4-.4-2.1-2.5-3.2-5-3.2-2.2 0-4 .7-6.2.7-1.6 0-3-.6-4-1.5Z" />
        <path d="M7.5 11.2c0-2.5 2-4.7 4.5-4.7s4.5 2.2 4.5 4.7" />
      </svg>
    )
  }
  if (id === 'silicone-restoration') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 11V6a2 2 0 0 0-4 0v5" />
        <path d="M14 10V4a2 2 0 0 0-4 0v6" />
        <path d="M10 10.5V6a2 2 0 0 0-4 0v8a6 6 0 0 0 6 6h2a6 6 0 0 0 6-6v-3a2 2 0 0 0-4 0" />
      </svg>
    )
  }
  if (id === 'orthopedic-supports') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3 5 6v6c0 4.5 3 8.2 7 9 4-.8 7-4.5 7-9V6l-7-3Z" />
        <path d="M12 8.5v7M8.5 12h7" />
      </svg>
    )
  }
  if (id === 'surgical-orthopedic-products') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="7" width="16" height="12" rx="2" />
        <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
        <path d="M12 10.5v5M9.5 13h5" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 3h6l-1 6a2 2 0 0 1-2 1.7h0A2 2 0 0 1 10 9Z" />
      <path d="M12 10.7v6.3" />
      <circle cx="12" cy="14" r="1.4" />
      <path d="M10.5 17h4.5c1.8 0 3.2 1 3.8 2.4.2.4-.1.6-.5.6H9.2c-.7 0-1.2-.5-1.2-1.2Z" />
    </svg>
  )
}

const SERVICE_DESC_FALLBACK = {
  prosthetics: 'Artificial limbs, BK/AK, feet & running blades',
  orthotics: 'AFO, KAFO, knee, spinal & upper-limb braces',
  'foot-care': 'Diabetic offloading & custom-moulded insoles',
  'silicone-restoration': 'Lifelike fingers, hands, toes & partial feet',
  'orthopedic-supports': 'Knee, spine, neck, limb braces & mobility aids',
  'surgical-orthopedic-products': 'Liners, stump socks, rehab & surgical enquiries',
}

export default function Header({ scrolled, pathname = '/', onNavClick }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true)
  const dropdownRef = useRef(null)

  const isServiceRoute = pathname.startsWith('/services/')

  useEffect(() => {
    if (!menuOpen) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen && !servicesOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setServicesOpen(false)
      }
    }
    const closeOnOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesOpen(false)
      }
    }
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('mousedown', closeOnOutsideClick)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('mousedown', closeOnOutsideClick)
    }
  }, [menuOpen, servicesOpen])

  const handleClick = (event, item) => {
    setMenuOpen(false)
    setServicesOpen(false)
    onNavClick?.(event, item)
  }

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-[60] border-b transition-[background-color,box-shadow] duration-300 ${
        scrolled
          ? 'border-[#17372f]/10 bg-[#fffdf7]/95 shadow-[0_8px_30px_rgba(23,55,47,0.07)] backdrop-blur-xl'
          : 'border-[#17372f]/8 bg-[#f3efe4]/95 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[82px] w-[min(1180px,calc(100%-48px))] items-center justify-between max-[780px]:h-[72px] max-[780px]:w-[calc(100%-32px)]">
        <a
          href="#top"
          aria-label="Zonortho Healthcare"
          className="flex shrink-0 items-center"
          onClick={(event) => handleClick(event, { isHome: true, scrollToTop: true })}
        >
          <img
            src={zonorthoMarkDark}
            alt=""
            className="h-[46px] w-auto max-[780px]:h-[40px]"
            aria-hidden="true"
          />
          <span className="ml-1 flex flex-col">
            <span className="text-[17px] font-extrabold tracking-[0.02em] text-[#17372f] max-[780px]:text-[15.5px]">
              ZONORTHO
            </span>
            <span className="mt-1 h-px w-full bg-[#17372f]" />
            <span className="mt-1 text-[6.5px] font-bold uppercase tracking-[0.18em] text-[#71806a]">
              From pain to relief
            </span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          <a
            href="#home"
            onClick={(event) => handleClick(event, { isHome: true })}
            className={`relative py-2 text-[13px] font-semibold transition-colors hover:text-[#17372f] ${
              pathname === '/' ? 'text-[#17372f]' : 'text-[#526158]'
            }`}
          >
            Home
          </a>

          <a
            href="/about"
            onClick={(event) => handleClick(event, { isAbout: true })}
            className={`relative py-2 text-[13px] font-semibold transition-colors hover:text-[#17372f] ${
              pathname === '/about' ? 'text-[#17372f]' : 'text-[#526158]'
            }`}
          >
            About
          </a>

          {/* Services Dropdown (all 6 categories) */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              onClick={() => setServicesOpen((open) => !open)}
              className={`inline-flex cursor-pointer items-center gap-1.5 py-2 text-[13px] font-semibold transition-colors hover:text-[#17372f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17372f]/30 ${
                servicesOpen || isServiceRoute ? 'text-[#17372f]' : 'text-[#526158]'
              }`}
            >
              <span>Services</span>
              <svg
                viewBox="0 0 24 24"
                width="13"
                height="13"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            <div
              role="menu"
              aria-label="Clinical services and categories"
              className={`absolute top-full left-1/2 w-[min(620px,calc(100vw-32px))] -translate-x-1/2 pt-3 transition-[opacity,visibility,transform] duration-200 ${
                servicesOpen
                  ? 'visible translate-y-0 opacity-100'
                  : 'pointer-events-none invisible -translate-y-1.5 opacity-0'
              }`}
            >
              <div className="border border-[#17372f]/12 bg-[#fffdf7] shadow-[0_24px_60px_rgba(23,55,47,0.12)]">
                <div className="flex items-center justify-between border-b border-[#17372f]/10 bg-[#f3efe4]/75 px-5 py-3">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#71806a]">
                    Services &amp; Categories
                  </span>
                  <span className="text-[11px] font-semibold text-[#526158]">
                    Clinic &amp; Home Visits
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-px bg-[#17372f]/8">
                  {ALL_SERVICES.map((service) => {
                    const active = pathname === service.path
                    return (
                      <a
                        key={service.id}
                        role="menuitem"
                        href={service.path}
                        onClick={(event) =>
                          handleClick(event, { href: service.path, isRoute: true })
                        }
                        className={`group flex items-start gap-3.5 px-5 py-4 transition-colors ${
                          active
                            ? 'bg-[#e9eddf]'
                            : 'bg-[#fffdf7] hover:bg-[#f3efe4]/75'
                        }`}
                      >
                        <span
                          className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center border transition-colors ${
                            active
                              ? 'border-[#17372f] bg-[#17372f] text-[#fffdf7]'
                              : 'border-[#17372f]/12 bg-[#f3efe4] text-[#17372f] group-hover:border-[#17372f] group-hover:bg-[#17372f] group-hover:text-[#fffdf7]'
                          }`}
                        >
                          <ServiceIcon id={service.id} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-baseline justify-between gap-2">
                            <span className="text-[13.5px] font-bold text-[#17372f]">
                              {service.shortTitle}
                            </span>
                            <span className="shrink-0 text-[10px] font-bold text-[#9a8660]">
                              {service.products.length}
                            </span>
                          </span>
                          <span className="mt-1 block text-[11.5px] leading-snug text-[#526158]">
                            {service.dropdownDesc || SERVICE_DESC_FALLBACK[service.id]}
                          </span>
                        </span>
                      </a>
                    )
                  })}
                </div>

                <div className="flex items-center justify-between border-t border-[#17372f]/10 bg-[#f3efe4]/55 px-5 py-3">
                  <a
                    href="/products"
                    onClick={(event) =>
                      handleClick(event, { href: '/products', isRoute: true })
                    }
                    className="inline-flex items-center gap-2 text-[12px] font-bold text-[#17372f] hover:underline underline-offset-4"
                  >
                    <span>View all {ALL_PRODUCTS.length} products</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Zonortho Healthcare, I would like to book a consultation.',
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[12px] font-semibold text-[#71806a] hover:text-[#17372f]"
                  >
                    Book consultation
                  </a>
                </div>
              </div>
            </div>
          </div>

          <a
            href="/products"
            onClick={(event) => handleClick(event, { href: '/products', isRoute: true })}
            className={`relative py-2 text-[13px] font-semibold transition-colors hover:text-[#17372f] ${
              pathname === '/products' || pathname.startsWith('/products/')
                ? 'text-[#17372f]'
                : 'text-[#526158]'
            }`}
          >
            Products
          </a>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href="tel:+919424526821"
            className="text-[12.5px] font-bold text-[#526158] hover:text-[#17372f]"
          >
            +91 9424526821
          </a>
          <a
            href={buildWhatsAppUrl(
              'Hello Zonortho Healthcare, I would like to book a consultation.',
            )}
            target="_blank"
            rel="noreferrer"
            className="bg-[#17372f] px-5 py-3 text-[12.5px] font-bold text-white transition-colors hover:bg-[#2d5146]"
          >
            Book a visit
          </a>
        </div>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
          className="grid h-10 w-10 place-items-center border border-[#17372f]/15 text-[#17372f] lg:hidden"
        >
          <span className="text-[20px] leading-none">{menuOpen ? '×' : '☰'}</span>
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`absolute top-full right-0 left-0 max-h-[calc(100svh-72px)] overflow-y-auto border-t border-[#17372f]/10 bg-[#fffdf7] px-4 py-5 shadow-xl transition-[opacity,visibility,transform] duration-200 lg:hidden ${
          menuOpen
            ? 'visible translate-y-0 opacity-100'
            : 'pointer-events-none invisible -translate-y-2 opacity-0'
        }`}
      >
        <nav
          className="mx-auto flex w-[min(1180px,calc(100%-32px))] flex-col"
          aria-label="Mobile navigation"
        >
          <a
            href="#home"
            onClick={(event) => handleClick(event, { isHome: true })}
            className="border-b border-[#17372f]/10 py-3.5 text-[15px] font-bold text-[#17372f]"
          >
            Home
          </a>

          <a
            href="/about"
            onClick={(event) => handleClick(event, { isAbout: true })}
            className="border-b border-[#17372f]/10 py-3.5 text-[15px] font-bold text-[#17372f]"
          >
            About
          </a>

          {/* Expandable Services list with all 6 categories */}
          <div className="border-b border-[#17372f]/10">
            <button
              type="button"
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((open) => !open)}
              className="flex w-full cursor-pointer items-center justify-between py-3.5 text-left text-[15px] font-bold text-[#17372f]"
            >
              <span>Services</span>
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {mobileServicesOpen && (
              <div className="mb-3 grid gap-1.5 pb-1">
                {ALL_SERVICES.map((service) => {
                  const active = pathname === service.path
                  return (
                    <a
                      key={service.id}
                      href={service.path}
                      onClick={(event) =>
                        handleClick(event, { href: service.path, isRoute: true })
                      }
                      className={`flex items-center gap-3 border px-3 py-2.5 transition-colors ${
                        active
                          ? 'border-[#17372f] bg-[#e9eddf] text-[#17372f]'
                          : 'border-[#17372f]/10 bg-[#f3efe4]/55 text-[#17372f]'
                      }`}
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center bg-[#fffdf7] text-[#17372f]">
                        <ServiceIcon id={service.id} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13.5px] font-bold leading-tight">
                          {service.shortTitle}
                        </span>
                        <span className="block truncate text-[11px] text-[#526158]">
                          {service.products.length} items
                        </span>
                      </span>
                    </a>
                  )
                })}
              </div>
            )}
          </div>

          <a
            href="/products"
            onClick={(event) => handleClick(event, { href: '/products', isRoute: true })}
            className="border-b border-[#17372f]/10 py-3.5 text-[15px] font-bold text-[#17372f]"
          >
            Products
          </a>

          <a
            href="tel:+919424526821"
            className="mt-4 py-2 text-[13px] font-bold text-[#526158]"
          >
            +91 9424526821
          </a>
          <a
            href={buildWhatsAppUrl(
              'Hello Zonortho Healthcare, I would like to book a consultation.',
            )}
            target="_blank"
            rel="noreferrer"
            className="mt-2 bg-[#17372f] px-5 py-4 text-center text-[13px] font-bold text-white"
          >
            Book a visit
          </a>
        </nav>
      </div>
    </header>
  )
}
