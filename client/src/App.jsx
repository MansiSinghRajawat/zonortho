import { useEffect, useState } from 'react'
import BootPreloader from './components/BootPreloader'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/hero/Hero'
import ClinicalShowcase from './components/home/ClinicalShowcase'
import CoreServices from './components/home/CoreServices'
import FaqSection from './components/home/FaqSection'
import ReviewSection from './components/home/ReviewSection'
import AboutPage from './pages/AboutPage'
import ServiceDetailPage from './pages/ServiceDetailPage'
import ProductsPage from './pages/ProductsPage'
import ProductDetailPage from './pages/ProductDetailPage'
import { ALL_PRODUCTS, getProductByPath, getServiceByPath } from './data/servicesData'

function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window === 'undefined' ? '/' : window.location.pathname,
  )
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined' || window.location.pathname !== '/') return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [scrolled, setScrolled] = useState(false)
  const [overLight, setOverLight] = useState(false)
  const [homeInView, setHomeInView] = useState(false)

  const handleIntroComplete = () => {
    setShowIntro(false)
  }

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const activeService = getServiceByPath(pathname)
  const activeProduct = getProductByPath(pathname)
  const relatedProducts = activeProduct
    ? ALL_PRODUCTS.filter(
        (product) =>
          product.serviceId === activeProduct.serviceId &&
          product.code !== activeProduct.code,
      ).slice(0, 3)
    : []

  useEffect(() => {
    // Keep browser history from restoring the previous page's scroll position.
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    if (pathname === '/about') {
      document.title = 'About Zonortho Healthcare — Mobility that simply works'
    } else if (pathname === '/products') {
      document.title = 'All Products — Zonortho Healthcare'
    } else if (activeService) {
      document.title = `${activeService.title} — Zonortho Healthcare`
    } else if (activeProduct) {
      document.title = `${activeProduct.name} — Zonortho Healthcare`
    } else {
      document.title = 'Zonortho Healthcare — Mobility that simply works'
    }
    // Wait until the new page has been committed before resetting scroll.
    // Otherwise navigation from a deep section can leave Home on its second section.
    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [pathname, activeService, activeProduct])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const footer = document.getElementById('contact')
      const navBottom = window.innerWidth >= 768 ? 82 : 72
      const beforeFooter = !footer || footer.getBoundingClientRect().top > navBottom
      setOverLight(pathname !== '/' ? beforeFooter : beforeFooter)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

  useEffect(() => {
    const target = document.getElementById('home')
    if (!target || typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(
      ([entry]) => setHomeInView(entry.isIntersecting),
      { threshold: 0.35 },
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [pathname])

  const handleNavClick = (event, item) => {
    if (item.isRoute && typeof item.href === 'string') {
      event.preventDefault()
      if (window.location.pathname !== item.href) {
        window.history.pushState({}, '', item.href)
        setPathname(item.href)
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }
    if (item.isAbout) {
      event.preventDefault()
      window.history.pushState({}, '', '/about')
      setPathname('/about')
      return
    }
    if (item.isHome) {
      event.preventDefault()
      window.history.pushState({}, '', '/')
      setPathname('/')
      if (item.scrollToTop) {
        // The pathname effect performs the final reset after Home is rendered.
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      } else {
        window.setTimeout(() => {
          document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
        }, 0)
      }
      return
    }
    if (typeof item.href === 'string' && item.href.startsWith('#')) {
      event.preventDefault()
      if (pathname !== '/') {
        window.history.pushState({}, '', '/')
        setPathname('/')
      }
      window.setTimeout(() => {
        document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' })
      }, 0)
    }
  }

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-[#fffdf7] text-[#17372f]">
      {pathname === '/' && showIntro && <BootPreloader onComplete={handleIntroComplete} />}

      <Header
        scrolled={scrolled}
        overLight={overLight}
        homeInView={homeInView}
        pathname={pathname}
        onNavClick={handleNavClick}
      />

      {pathname === '/about' ? (
        <AboutPage onNavigate={handleNavClick} />
      ) : pathname === '/products' ? (
        <ProductsPage onNavigate={handleNavClick} />
      ) : activeProduct ? (
        <ProductDetailPage
          product={activeProduct}
          relatedProducts={relatedProducts}
          onNavigate={handleNavClick}
        />
      ) : activeService ? (
        <ServiceDetailPage
          key={activeService.id}
          service={activeService}
          onNavigate={handleNavClick}
        />
      ) : (
        <main>
          <Hero />
          <ClinicalShowcase onNavigate={handleNavClick} />
          <CoreServices onNavigate={handleNavClick} />
          <ReviewSection />
          <FaqSection />
        </main>
      )}

      <Footer
        onHomeClick={(event) => {
          event.preventDefault()
          handleNavClick(event, { isHome: true })
        }}
        onAboutClick={(event) => handleNavClick(event, { isAbout: true })}
        onNavigate={handleNavClick}
      />

      <a
        href="https://wa.me/919424526821"
        target="_blank"
        rel="noreferrer"
        className="fixed right-5 bottom-20 z-[55] grid h-[50px] w-[50px] place-items-center rounded-full bg-[#17372f] text-white shadow-[0_10px_28px_rgba(23,55,47,0.28)] transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-[#2d5146] max-[780px]:right-4 max-[780px]:bottom-16 max-[780px]:h-[46px] max-[780px]:w-[46px]"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.97-1.53A9.94 9.94 0 1 0 12.04 2zm5.8 14.07c-.24.68-1.4 1.3-1.93 1.37-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.59-.36.79-.36.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.82 2.02.89 2.17.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
        </svg>
      </a>

      <button
        type="button"
        className={`fixed right-5 bottom-5 z-[55] grid h-[44px] w-[44px] place-items-center bg-[#17372f] text-white shadow-[0_8px_22px_rgba(23,55,47,0.24)] transition-[background-color,transform,opacity,visibility] hover:-translate-y-0.5 hover:bg-[#2d5146] max-[780px]:right-4 max-[780px]:bottom-4 max-[780px]:h-10 max-[780px]:w-10 ${
          scrolled ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
        }`}
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m18 15-6-6-6 6" />
        </svg>
      </button>
    </div>
  )
}

export default App
