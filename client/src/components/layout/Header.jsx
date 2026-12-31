import { useEffect, useState } from 'react'
import zonorthoMarkDark from '../../assets/zonortho-mark-dark.png'

const LINKS = [
  { label: 'Home', href: '#home', isHome: true },
  { label: 'About', href: '/about', isAbout: true },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '/products', isRoute: true },
]

export default function Header({ scrolled, pathname = '/', onNavClick }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const handleClick = (event, item) => {
    setMenuOpen(false)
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
          className="flex items-center"
          onClick={(event) => handleClick(event, { isHome: true, scrollToTop: true })}
        >
          <img
            src={zonorthoMarkDark}
            alt=""
            className="h-[46px] w-auto"
            aria-hidden="true"
          />
          <span className="ml-1 flex flex-col">
            <span className="text-[17px] font-extrabold tracking-[0.02em] text-[#17372f]">
              ZONORTHO
            </span>
            <span className="mt-1 h-px w-full bg-[#17372f]" />
            <span className="mt-1 text-[6.5px] font-bold uppercase tracking-[0.18em] text-[#71806a]">
              From pain to relief
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(event) => handleClick(event, item)}
              className={`relative py-2 text-[13px] font-semibold text-[#526158] transition-colors hover:text-[#17372f] ${
                (item.isHome && pathname === '/') ||
                (item.isAbout && pathname === '/about') ||
                (item.isRoute && pathname === item.href)
                  ? 'text-[#17372f]'
                  : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href="tel:+919424526821"
            className="text-[12.5px] font-bold text-[#526158] hover:text-[#17372f]"
          >
            +91 9424526821
          </a>
          <a
            href="https://wa.me/919424526821?text=Hello%20Zonortho%20Healthcare%2C%20I%20would%20like%20to%20book%20a%20consultation."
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

      <div
        className={`absolute top-full right-0 left-0 border-t border-[#17372f]/10 bg-[#fffdf7] px-4 py-5 shadow-xl transition-[opacity,visibility,transform] duration-200 lg:hidden ${
          menuOpen
            ? 'visible translate-y-0 opacity-100'
            : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <nav className="mx-auto flex w-[min(1180px,calc(100%-32px))] flex-col" aria-label="Mobile navigation">
          {LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(event) => handleClick(event, item)}
              className="border-b border-[#17372f]/10 py-4 text-[15px] font-bold text-[#17372f]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="tel:+919424526821"
            className="mt-4 py-2 text-[13px] font-bold text-[#526158]"
          >
            +91 9424526821
          </a>
          <a
            href="https://wa.me/919424526821?text=Hello%20Zonortho%20Healthcare%2C%20I%20would%20like%20to%20book%20a%20consultation."
            target="_blank"
            rel="noreferrer"
            className="mt-3 bg-[#17372f] px-5 py-4 text-center text-[13px] font-bold text-white"
          >
            Book a visit
          </a>
        </nav>
      </div>
    </header>
  )
}
