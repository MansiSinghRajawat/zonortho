import { useEffect, useState } from 'react'
import BootPreloader from './components/BootPreloader'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/hero/Hero'
import ClinicalShowcase from './components/home/ClinicalShowcase'
import CoreServices from './components/services/CoreServices'
import FaqSection from './components/faq/FaqSection'
import aboutMainImg from './assets/about-main.jpg'
import aboutMissionImg from './assets/about-mission.jpg'
import aboutVisionImg from './assets/about-vision.jpg'

const SHELL = 'mx-auto w-[min(1180px,calc(100%-48px))] max-[780px]:w-[calc(100%-32px)]'



function App() {
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [replayKey, setReplayKey] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const [overLight, setOverLight] = useState(false)
  const [homeInView, setHomeInView] = useState(false)

  const handleIntroComplete = () => {
    setShowIntro(false)
    setReplayKey((k) => k + 1)
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const homeEl = document.getElementById('home')
      const footerEl = document.getElementById('contact')
      if (homeEl) {
        const navBottom = window.innerWidth >= 768 ? 74 : 66
        const passedHero = homeEl.getBoundingClientRect().top <= navBottom
        const beforeFooter = !footerEl || footerEl.getBoundingClientRect().top > navBottom
        setOverLight(passedHero && beforeFooter)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    const target = document.getElementById('home')
    if (!target || typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(
      ([entry]) => setHomeInView(entry.isIntersecting),
      { threshold: 0.35 },
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  const handleNavClick = (e, item) => {
    if (item.isHome) {
      e.preventDefault()
      document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-[var(--void)] text-[var(--text)]">
      {showIntro && <BootPreloader onComplete={handleIntroComplete} />}

      <Header
        scrolled={scrolled}
        overLight={overLight}
        homeInView={homeInView}
        onNavClick={handleNavClick}
      />

      <main>
        {/* Monumental Cosmic Arc Hero Stage */}
        <Hero
          replayKey={replayKey}
          onReplayLogo={() => setReplayKey((k) => k + 1)}
          onReplayIntro={() => setShowIntro(true)}
        />

        {/* Clinical Excellence Showcase (replaces old carousel) */}
        <ClinicalShowcase activeSection={homeInView} />

        {/* Core Services 2x2 Bento Grid */}
        <CoreServices />

        {/* Frequently Asked Questions Accordion */}
        <FaqSection />
      </main>

      <Footer
        onHomeClick={(e) => {
          e.preventDefault()
          document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
        }}
      />

      <a
        href="https://wa.me/919424526821"
        target="_blank"
        rel="noreferrer"
        className="fixed right-[22px] bottom-[84px] z-[55] grid h-[50px] w-[50px] place-items-center rounded-full bg-[#25d366] text-white [box-shadow:0_8px_24px_rgba(37,211,102,0.38)] [transition:transform_0.18s_ease,box-shadow_0.18s_ease] hover:-translate-y-0.5 hover:scale-105 hover:[box-shadow:0_12px_30px_rgba(37,211,102,0.55)] max-[780px]:right-4 max-[780px]:bottom-[72px] max-[780px]:h-[46px] max-[780px]:w-[46px]"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.97-1.53A9.94 9.94 0 1 0 12.04 2zm5.8 14.07c-.24.68-1.4 1.3-1.93 1.37-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.59-.36.79-.36.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.82 2.02.89 2.17.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
        </svg>
      </a>

      <button
        type="button"
        className={`fixed right-6 bottom-[22px] z-[55] grid h-[44px] w-[44px] cursor-pointer place-items-center rounded-[6px] border border-[rgba(130,175,255,0.36)] bg-[rgba(34,114,230,0.92)] text-white [box-shadow:0_8px_22px_rgba(16,60,180,0.45)] [transition:background_0.18s_ease,transform_0.18s_ease,opacity_0.2s_ease,visibility_0.2s_ease] hover:-translate-y-0.5 hover:bg-[#3d8bff] max-[780px]:right-[18px] max-[780px]:bottom-4 max-[780px]:h-10 max-[780px]:w-10 ${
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
