import { useEffect, useRef, useState } from 'react'
import zonorthoMark from '../../assets/zonortho-mark.png'
import zonorthoMarkDark from '../../assets/zonortho-mark-dark.png'
import SocialIcons from './SocialIcons'

const SERVICE_ITEMS = [
  {
    label: 'Prosthetics',
    href: '/services/prosthetics',
    isRoute: true,
    desc: 'Artificial limbs, BK/AK & running blades',
    iconBgDark: 'bg-[#4f9dff]/15 text-[#7eb6ff] border-[#4f9dff]/25 group-hover/item:bg-[#4f9dff] group-hover/item:text-[#060918]',
    iconBgLight: 'bg-[#eff6ff] text-[#1d5fd6] border-[#1d5fd6]/15 group-hover/item:bg-[#1d5fd6] group-hover/item:text-white',
    hoverTextLight: 'group-hover/item:text-[#1d5fd6]',
    hoverTextDark: 'group-hover/item:text-[#7eb6ff]',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 3h6l-1 6a2 2 0 0 1-2 1.7h0A2 2 0 0 1 10 9Z" />
        <path d="M12 10.7v6.3" />
        <circle cx="12" cy="14" r="1.4" />
        <path d="M10.5 17h4.5c1.8 0 3.2 1 3.8 2.4.2.4-.1.6-.5.6H9.2c-.7 0-1.2-.5-1.2-1.2v-.3c0-.8.7-1.5 1.5-1.5Z" />
      </svg>
    ),
  },
  {
    label: 'Orthotics',
    href: '/services/orthotics',
    isRoute: true,
    desc: 'AFO, KAFO, knee & spinal braces',
    iconBgDark: 'bg-[#4f9dff]/15 text-[#7eb6ff] border-[#4f9dff]/25 group-hover/item:bg-[#4f9dff] group-hover/item:text-[#060918]',
    iconBgLight: 'bg-[#eff6ff] text-[#1d5fd6] border-[#1d5fd6]/15 group-hover/item:bg-[#1d5fd6] group-hover/item:text-white',
    hoverTextLight: 'group-hover/item:text-[#1d5fd6]',
    hoverTextDark: 'group-hover/item:text-[#7eb6ff]',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="6.5" y="3.5" width="11" height="4.5" rx="1.5" />
        <rect x="6.5" y="16" width="11" height="4.5" rx="1.5" />
        <path d="M8.5 8v8M15.5 8v8" />
        <circle cx="8.5" cy="12" r="1.6" />
        <circle cx="15.5" cy="12" r="1.6" />
      </svg>
    ),
  },
  {
    label: 'Foot Care',
    href: '/services/foot-care',
    isRoute: true,
    desc: 'Custom insoles & diabetic footcare',
    iconBgDark: 'bg-[#4f9dff]/15 text-[#7eb6ff] border-[#4f9dff]/25 group-hover/item:bg-[#4f9dff] group-hover/item:text-[#060918]',
    iconBgLight: 'bg-[#eff6ff] text-[#1d5fd6] border-[#1d5fd6]/15 group-hover/item:bg-[#1d5fd6] group-hover/item:text-white',
    hoverTextLight: 'group-hover/item:text-[#1d5fd6]',
    hoverTextDark: 'group-hover/item:text-[#7eb6ff]',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 16.5c1.5 2 4.3 2.5 7 1.8 2.8-.7 5.2-1.2 7.5-.2 1.2.5 2.1-.3 1.9-1.4-.4-2.1-2.5-3.2-5-3.2-2.2 0-4 .7-6.2.7-1.6 0-3-.6-4-1.5-.8-.7-1.8-.3-1.8.8 0 1 .2 2.1.6 3Z" />
        <path d="M7.5 11.2c0-2.5 2-4.7 4.5-4.7s4.5 2.2 4.5 4.7" opacity="0.7" />
        <path d="M12 6.5V4" opacity="0.7" />
      </svg>
    ),
  },
  {
    label: 'Silicone Cosmetic Restoration',
    href: '/services/silicone-restoration',
    isRoute: true,
    desc: 'Lifelike silicone fingers, toes & feet',
    iconBgDark: 'bg-[#4f9dff]/15 text-[#7eb6ff] border-[#4f9dff]/25 group-hover/item:bg-[#4f9dff] group-hover/item:text-[#060918]',
    iconBgLight: 'bg-[#eff6ff] text-[#1d5fd6] border-[#1d5fd6]/15 group-hover/item:bg-[#1d5fd6] group-hover/item:text-white',
    hoverTextLight: 'group-hover/item:text-[#1d5fd6]',
    hoverTextDark: 'group-hover/item:text-[#7eb6ff]',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 11V6a2 2 0 0 0-4 0v5" />
        <path d="M14 10V4a2 2 0 0 0-4 0v6" />
        <path d="M10 10.5V6a2 2 0 0 0-4 0v8a6 6 0 0 0 6 6h2a6 6 0 0 0 6-6v-3a2 2 0 0 0-4 0" />
      </svg>
    ),
  },
]

const PRIMARY_LINKS = [
  { label: 'Home', href: '#home', isHome: true },
  { label: 'About Us', href: '/about', isAbout: true },
  { label: 'Services', isDropdown: true },
  { label: 'Products', href: '/products', isRoute: true },
]

export default function Header({ scrolled, overLight = false, homeInView, pathname = '/', onNavClick }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true)
  const dropdownRef = useRef(null)

  const isLight = Boolean(overLight)

  // Close desktop dropdown on outside click
  useEffect(() => {
    if (!servicesOpen) return undefined
    const handlePointerDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [servicesOpen])

  // Close menus on Escape key
  useEffect(() => {
    if (!menuOpen && !servicesOpen) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setServicesOpen(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen, servicesOpen])

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (!menuOpen) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [menuOpen])

  // Auto-close mobile drawer when resizing up to desktop
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = (e) => {
      if (e.matches) setMenuOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const handleLinkClick = (e, item) => {
    setServicesOpen(false)
    setMenuOpen(false)
    onNavClick?.(e, item)
  }

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-[60] transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 motion-reduce:transition-none ${
          isLight
            ? 'border-b border-slate-200/85 bg-white/90 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl'
            : scrolled
              ? 'border-b border-white/[0.08] bg-[rgba(3,5,16,0.68)] shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl'
              : 'border-b border-transparent bg-gradient-to-b from-[rgba(3,5,16,0.55)] via-[rgba(3,5,16,0.18)] to-transparent'
        }`}
      >
        <div
          className={`mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4 px-4 transition-[height] duration-300 sm:px-6 lg:px-10 ${
            scrolled || isLight ? 'h-[66px] md:h-[72px]' : 'h-[70px] md:h-[84px]'
          }`}
        >
          {/* Left: Brand Lockup */}
          <a
            href="#top"
            className="inline-flex shrink-0 items-center py-1 transition-opacity duration-150 hover:opacity-90"
            aria-label="Zonortho Healthcare"
            onClick={(e) => {
              e.preventDefault()
              setMenuOpen(false)
              setServicesOpen(false)
              onNavClick?.(e, { isHome: true })
            }}
          >
            <img
              src={isLight ? zonorthoMarkDark : zonorthoMark}
              alt=""
              className={`block h-[44px] w-auto shrink-0 transition-[filter,height] duration-300 sm:h-[48px] ${
                isLight
                  ? '[filter:drop-shadow(0_1px_4px_rgba(29,95,214,0.14))]'
                  : '[filter:drop-shadow(0_0_12px_rgba(30,116,255,0.35))]'
              }`}
              aria-hidden="true"
            />
            <span className="mt-1 -ml-[11px] flex flex-col items-start sm:-ml-[13px]">
              <span className="inline-flex items-start leading-none">
                <span
                  className={`font-sans text-[17px] font-extrabold leading-[0.96] tracking-[0.02em] transition-colors duration-300 sm:text-[18.5px] ${
                    isLight ? 'text-[#1d5fd6]' : 'text-[#287cff]'
                  }`}
                >
                  ZONORTHO
                </span>
                <sup
                  className={`-mt-px ml-px font-sans text-[6.5px] font-bold leading-none transition-colors duration-300 ${
                    isLight ? 'text-[#1d5fd6]' : 'text-[#287cff]'
                  }`}
                >
                  TM
                </sup>
              </span>
              <span
                className={`mt-[2.5px] block h-[1.5px] w-[calc(100%-12px)] transition-colors duration-300 ${
                  isLight ? 'bg-black' : 'bg-white/90'
                }`}
                aria-hidden="true"
              />
              <span
                className={`mt-[3px] mr-2 self-center whitespace-nowrap font-sans text-[6.5px] font-semibold uppercase leading-none tracking-[0.15em] transition-colors duration-300 sm:text-[7px] ${
                  isLight ? 'text-[#1d5fd6]' : 'text-[#63a3ff]'
                }`}
              >
                FROM PAIN TO RELIEF
              </span>
            </span>
          </a>

          {/* Center: Clean, borderless, airy desktop links */}
          <nav className="hidden items-center lg:flex" aria-label="Primary navigation">
            <ul className="m-0 flex list-none items-center gap-6 p-0 xl:gap-8">
              {PRIMARY_LINKS.map((item) => {
                if (item.isDropdown) {
                  const isServiceActive = pathname.startsWith('/services/')
                  return (
                    <li
                      key={item.label}
                      ref={dropdownRef}
                      className="relative"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      <button
                        type="button"
                        aria-expanded={servicesOpen}
                        aria-haspopup="menu"
                        onClick={() => setServicesOpen((o) => !o)}
                        className={`group relative inline-flex cursor-pointer items-center gap-1 rounded-md py-2 font-sans text-[13.5px] font-medium tracking-[0.01em] whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d5fd6]/45 ${
                          isLight
                            ? servicesOpen || isServiceActive
                              ? 'font-semibold text-[#1d5fd6]'
                              : 'text-slate-600 hover:text-[#0f172a]'
                            : servicesOpen || isServiceActive
                              ? 'font-semibold text-white'
                              : 'text-white/75 hover:text-white'
                        }`}
                      >
                        <span>{item.label}</span>
                        <svg
                          viewBox="0 0 24 24"
                          width="13"
                          height="13"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className={`transition-transform duration-200 motion-reduce:transition-none ${
                            servicesOpen
                              ? isLight
                                ? 'rotate-180 text-[#1d5fd6]'
                                : 'rotate-180 text-[#7eb0ff]'
                              : 'opacity-65 group-hover:opacity-100'
                          }`}
                          aria-hidden="true"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                        <span
                          className={`absolute right-0 bottom-0 left-0 h-[1.5px] origin-left rounded-full transition-transform duration-200 motion-reduce:transition-none ${
                            isLight ? 'bg-[#1d5fd6]' : 'bg-[#63a3ff]'
                          } ${servicesOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                          aria-hidden="true"
                        />
                      </button>

                      {/* Premium Medical Mega-Dropdown panel */}
                      <div
                        className={`absolute top-full left-1/2 w-[min(560px,calc(100vw-32px))] -translate-x-1/2 pt-4 transition-[opacity,transform,visibility] duration-200 motion-reduce:transition-none ${
                          servicesOpen
                            ? 'visible translate-y-0 opacity-100'
                            : 'pointer-events-none invisible -translate-y-1.5 opacity-0'
                        }`}
                      >
                        <div
                          role="menu"
                          className={`overflow-hidden rounded-2xl border backdrop-blur-2xl transition-colors duration-200 ${
                            isLight
                              ? 'border-slate-200/90 bg-white/[0.98] shadow-[0_26px_64px_rgba(15,23,42,0.14)]'
                              : 'border-white/[0.12] bg-[rgba(6,10,28,0.94)] shadow-[0_28px_70px_rgba(0,0,0,0.72)]'
                          }`}
                        >
                          {/* Subtle dropdown header */}
                          <div
                            className={`flex items-center justify-between border-b px-5 py-3 ${
                              isLight
                                ? 'border-slate-100 bg-slate-50/70'
                                : 'border-white/[0.08] bg-white/[0.02]'
                            }`}
                          >
                            <span className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-slate-400">
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]"
                                aria-hidden="true"
                              />
                              Clinical Specialties
                            </span>
                            <span
                              className={`text-[11px] font-medium ${
                                isLight ? 'text-slate-500' : 'text-white/45'
                              }`}
                            >
                              Clinic &amp; Home Visits
                            </span>
                          </div>

                          {/* 2x2 Specialty Tiles */}
                          <div className="grid grid-cols-2 gap-1.5 p-3">
                            {SERVICE_ITEMS.map((sub) => (
                              <a
                                key={sub.label}
                                href={sub.href}
                                role="menuitem"
                                onClick={(e) => handleLinkClick(e, sub)}
                                className={`group/item flex items-start gap-3.5 rounded-xl border border-transparent p-3.5 transition-[background-color,border-color,transform] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d5fd6]/45 ${
                                  isLight
                                    ? 'hover:border-slate-200/80 hover:bg-slate-50/90'
                                    : 'hover:border-white/[0.08] hover:bg-white/[0.06]'
                                }`}
                              >
                                <span
                                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border transition-[background-color,color,transform] duration-200 group-hover/item:scale-105 ${
                                    isLight ? sub.iconBgLight : sub.iconBgDark
                                  }`}
                                >
                                  {sub.icon}
                                </span>

                                <span className="min-w-0 flex-1 pt-0.5">
                                  <span className="flex items-start justify-between gap-1.5">
                                    <span
                                      className={`text-[13.5px] font-bold leading-snug transition-colors ${
                                        isLight
                                          ? `text-[#0f172a] ${sub.hoverTextLight}`
                                          : `text-white ${sub.hoverTextDark}`
                                      }`}
                                    >
                                      {sub.label}
                                    </span>
                                    <span
                                      className={`shrink-0 text-[12px] opacity-0 transition-[opacity,transform] duration-150 group-hover/item:translate-x-0.5 group-hover/item:opacity-100 ${
                                        isLight ? 'text-[#1d5fd6]' : 'text-[#7eb6ff]'
                                      }`}
                                      aria-hidden="true"
                                    >
                                      →
                                    </span>
                                  </span>
                                  <span
                                    className={`mt-1 block text-[11.5px] leading-snug ${
                                      isLight ? 'text-slate-500' : 'text-white/55'
                                    }`}
                                  >
                                    {sub.desc}
                                  </span>
                                </span>
                              </a>
                            ))}
                          </div>

                          {/* Footer action strip */}
                          <div
                            className={`flex items-center justify-between border-t px-5 py-3 text-[12px] ${
                              isLight
                                ? 'border-slate-100 bg-slate-50/70'
                                : 'border-white/[0.08] bg-white/[0.02]'
                            }`}
                          >
                            <a
                              href="/products"
                              onClick={(e) => handleLinkClick(e, { href: '/products', isRoute: true })}
                              className={`inline-flex items-center gap-1.5 font-bold transition-colors ${
                                isLight
                                  ? 'text-[#1d5fd6] hover:text-[#0f172a]'
                                  : 'text-[#6ea8ff] hover:text-white'
                              }`}
                            >
                              Explore all core services
                              <span aria-hidden="true">→</span>
                            </a>
                            <a
                              href="https://wa.me/919424526821?text=Hello%20Zonortho%20Healthcare%2C%20I%20would%20like%20to%20book%20a%20consultation."
                              target="_blank"
                              rel="noreferrer"
                              className={`inline-flex items-center gap-1 font-semibold transition-colors ${
                                isLight
                                  ? 'text-slate-600 hover:text-[#1d5fd6]'
                                  : 'text-white/65 hover:text-white'
                              }`}
                            >
                              <span>Book consultation</span>
                              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M7 17 17 7M7 7h10v10" />
                              </svg>
                            </a>
                          </div>
                        </div>
                      </div>
                    </li>
                  )
                }

                const isActive =
                  (item.isHome && pathname === '/' && homeInView) ||
                  (item.isAbout && pathname === '/about') ||
                  (item.isRoute && pathname === item.href)
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => handleLinkClick(e, item)}
                      className={`group relative inline-flex items-center rounded-md py-2 font-sans text-[13.5px] font-medium tracking-[0.01em] whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d5fd6]/45 ${
                        isLight
                          ? isActive
                            ? 'font-semibold text-[#1d5fd6]'
                            : 'text-slate-600 hover:text-[#0f172a]'
                          : isActive
                            ? 'font-semibold text-white'
                            : 'text-white/75 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`absolute right-0 bottom-0 left-0 h-[1.5px] origin-left rounded-full transition-transform duration-200 motion-reduce:transition-none ${
                          isLight ? 'bg-[#1d5fd6]' : 'bg-[#63a3ff]'
                        } ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Right: Minimal phone link + single focused CTA */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            {/* Clean desktop phone link (no competing pill border!) */}
            <a
              href="tel:+919424526821"
              className={`hidden items-center gap-1.5 text-[13px] font-medium tracking-[0.01em] whitespace-nowrap transition-colors duration-150 xl:inline-flex ${
                isLight
                  ? 'text-slate-600 hover:text-[#1d5fd6]'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={isLight ? 'text-[#1d5fd6]' : 'text-[#63a3ff]'} aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>+91 9424526821</span>
            </a>

            {/* Subtle hairline separator (xl+) */}
            <span
              className={`hidden h-4 w-px xl:block ${
                isLight ? 'bg-slate-200' : 'bg-white/15'
              }`}
              aria-hidden="true"
            />

            {/* Compact call icon button on small phones */}
            <a
              href="tel:+919424526821"
              aria-label="Call +91 9424526821"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors sm:hidden ${
                isLight
                  ? 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#1d5fd6]/40 hover:text-[#1d5fd6]'
                  : 'border-white/15 bg-white/[0.06] text-white/90 hover:bg-white/[0.12] hover:text-white'
              }`}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>

            {/* Single focused Contact Us pill CTA */}
            <a
              href="https://wa.me/919424526821?text=Hello%20Zonortho%20Healthcare%2C%20I%20would%20like%20to%20get%20in%20touch."
              target="_blank"
              rel="noreferrer"
              className={`hidden items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold whitespace-nowrap transition-[transform,background-color,color,box-shadow] duration-200 hover:-translate-y-px sm:inline-flex ${
                isLight
                  ? 'bg-[#1d5fd6] text-white shadow-[0_6px_18px_rgba(29,95,214,0.26)] hover:bg-[#0f172a]'
                  : 'bg-white text-[#060918] shadow-[0_0_24px_rgba(99,163,255,0.22)] hover:bg-[#eaf2ff] hover:shadow-[0_0_30px_rgba(99,163,255,0.4)]'
              }`}
            >
              <span>Contact Us</span>
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </a>

            {/* Minimal hamburger toggle (mobile & tablet < 1024px) */}
            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((o) => !o)}
              className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors lg:hidden ${
                isLight
                  ? 'border-slate-200 bg-slate-50 text-slate-800 hover:border-[#1d5fd6]/40 hover:text-[#1d5fd6]'
                  : 'border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.12]'
              }`}
            >
              <span className="relative block h-3.5 w-[18px]" aria-hidden="true">
                <span
                  className={`absolute left-0 block h-[1.75px] w-full rounded-full bg-current transition-[top,transform,opacity] duration-200 motion-reduce:transition-none ${
                    menuOpen ? 'top-[6px] rotate-45' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute top-[6px] left-0 block h-[1.75px] w-full rounded-full bg-current transition-opacity duration-200 motion-reduce:transition-none ${
                    menuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[1.75px] w-full rounded-full bg-current transition-[top,transform,opacity] duration-200 motion-reduce:transition-none ${
                    menuOpen ? 'top-[6px] -rotate-45' : 'top-[12px]'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Slide-Over Drawer (adaptive dark/light) */}
      <div
        className={`fixed inset-0 z-[70] lg:hidden ${
          menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          className={`absolute inset-0 backdrop-blur-sm transition-opacity duration-250 motion-reduce:transition-none ${
            isLight ? 'bg-slate-900/40' : 'bg-[rgba(2,4,12,0.72)]'
          } ${menuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setMenuOpen(false)}
        />

        <aside
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`absolute top-0 right-0 flex h-full w-[min(360px,100vw)] max-w-full flex-col border-l backdrop-blur-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isLight
              ? 'border-slate-200 bg-white/98 shadow-[-20px_0_50px_rgba(15,23,42,0.16)]'
              : 'border-white/[0.12] bg-[rgba(5,9,28,0.97)] shadow-[-24px_0_64px_rgba(0,0,0,0.68)]'
          } ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          {/* Drawer Header */}
          <div
            className={`flex h-[66px] shrink-0 items-center justify-between border-b px-5 ${
              isLight ? 'border-slate-200' : 'border-white/[0.08]'
            }`}
          >
            <a
              href="#top"
              className="inline-flex items-center"
              aria-label="Zonortho Healthcare"
              onClick={(e) => {
                e.preventDefault()
                setMenuOpen(false)
                onNavClick?.(e, { isHome: true })
              }}
            >
              <img
                src={isLight ? zonorthoMarkDark : zonorthoMark}
                alt=""
                className="block h-[40px] w-auto shrink-0"
                aria-hidden="true"
              />
              <span
                className={`mt-0.5 -ml-[10px] font-sans text-[15.5px] font-extrabold tracking-[0.02em] ${
                  isLight ? 'text-[#1d5fd6]' : 'text-[#287cff]'
                }`}
              >
                ZONORTHO
                <sup className="ml-0.5 text-[6px] font-bold">TM</sup>
              </span>
            </a>

            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
              className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                isLight
                  ? 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  : 'border-white/[0.12] bg-white/[0.06] text-white hover:bg-white/[0.12]'
              }`}
            >
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Drawer Scrollable Links */}
          <nav className="flex-1 overflow-y-auto px-4 py-5" aria-label="Mobile links">
            <ul className="m-0 flex list-none flex-col gap-1 p-0">
              {PRIMARY_LINKS.map((item) => {
                if (item.isDropdown) {
                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        aria-expanded={mobileServicesOpen}
                        onClick={() => setMobileServicesOpen((o) => !o)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-3 text-left text-[15px] font-semibold transition-colors ${
                          isLight
                            ? 'text-[#0f172a] hover:bg-slate-100'
                            : 'text-white/90 hover:bg-white/[0.06] hover:text-white'
                        }`}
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
                          className={`transition-transform duration-200 motion-reduce:transition-none ${
                            mobileServicesOpen
                              ? isLight
                                ? 'rotate-180 text-[#1d5fd6]'
                                : 'rotate-180 text-[#7eb0ff]'
                              : 'opacity-65'
                          }`}
                          aria-hidden="true"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>

                      {mobileServicesOpen && (
                        <ul
                          className={`m-0 mt-1 ml-3 flex list-none flex-col gap-1 border-l pl-3 ${
                            isLight ? 'border-slate-200' : 'border-white/[0.14]'
                          }`}
                        >
                          {SERVICE_ITEMS.map((sub) => (
                            <li key={sub.label}>
                              <a
                                href={sub.href}
                                onClick={(e) => handleLinkClick(e, sub)}
                                className={`group/item flex items-center gap-3 rounded-lg px-2.5 py-2 text-[14px] transition-colors ${
                                  isLight
                                    ? 'text-slate-700 hover:bg-slate-100 hover:text-[#1d5fd6]'
                                    : 'text-white/80 hover:bg-white/[0.06] hover:text-white'
                                }`}
                              >
                                <span
                                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border ${
                                    isLight ? sub.iconBgLight : sub.iconBgDark
                                  }`}
                                >
                                  {sub.icon}
                                </span>
                                <span className="flex flex-col">
                                  <span className="font-semibold leading-tight">{sub.label}</span>
                                  <span
                                    className={`text-[11px] ${
                                      isLight ? 'text-slate-500' : 'text-white/50'
                                    }`}
                                  >
                                    {sub.desc}
                                  </span>
                                </span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  )
                }

                const isActive =
                  (item.isHome && pathname === '/' && homeInView) ||
                  (item.isAbout && pathname === '/about') ||
                  (item.isRoute && pathname === item.href)
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => handleLinkClick(e, item)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-[15px] font-semibold transition-colors ${
                        isLight
                          ? isActive
                            ? 'bg-[#eef4ff] text-[#1d5fd6]'
                            : 'text-[#0f172a] hover:bg-slate-100'
                          : isActive
                            ? 'bg-white/[0.09] text-white'
                            : 'text-white/90 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isLight ? 'bg-[#1d5fd6]' : 'bg-[#63a3ff]'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Drawer Footer Actions */}
          <div
            className={`shrink-0 space-y-2.5 border-t p-5 ${
              isLight
                ? 'border-slate-200 bg-slate-50/90'
                : 'border-white/[0.08] bg-[rgba(3,6,20,0.65)]'
            }`}
          >
            <a
              href="https://wa.me/919424526821?text=Hello%20Zonortho%20Healthcare%2C%20I%20would%20like%20to%20get%20in%20touch."
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-semibold transition-colors ${
                isLight
                  ? 'bg-[#1d5fd6] text-white shadow-[0_6px_18px_rgba(29,95,214,0.26)] hover:bg-[#0f172a]'
                  : 'bg-white text-[#060918] hover:bg-[#eaf2ff]'
              }`}
            >
              <span>Contact Us</span>
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </a>

            <a
              href="tel:+919424526821"
              onClick={() => setMenuOpen(false)}
              className={`flex w-full items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-[13px] font-medium transition-colors ${
                isLight
                  ? 'border-slate-200 bg-white text-slate-800 hover:border-[#1d5fd6]/40 hover:text-[#1d5fd6]'
                  : 'border-white/15 bg-white/[0.05] text-white hover:bg-white/[0.1]'
              }`}
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={isLight ? 'text-[#1d5fd6]' : 'text-[#63a3ff]'} aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>+91 9424526821</span>
            </a>

            <div className="flex items-center justify-between pt-2">
              <span
                className={`truncate pr-3 text-[11px] ${
                  isLight ? 'text-slate-500' : 'text-white/55'
                }`}
              >
                zonorthohealthcare@gmail.com
              </span>
              <SocialIcons light={isLight} />
            </div>
          </div>
        </aside>
      </div>
    </>
  )
}
