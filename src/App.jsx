import { useEffect, useState } from 'react'
import BootPreloader from './components/BootPreloader'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/hero/Hero'
import slide1Img from './assets/slide-1.jpg'
import slide2Img from './assets/slide-2.jpg'
import slide3Img from './assets/slide-3.jpg'
import aboutMainImg from './assets/about-main.jpg'
import aboutMissionImg from './assets/about-mission.jpg'
import aboutVisionImg from './assets/about-vision.jpg'

const SHELL = 'mx-auto w-[min(1180px,calc(100%-48px))] max-[780px]:w-[calc(100%-32px)]'

const SERVICE_ACCENT_VARS = {
  blue: '[--card-accent:#1d5fd6] [--card-accent-soft:rgba(29,95,214,0.09)] [--card-accent-border:rgba(29,95,214,0.28)]',
  teal: '[--card-accent:#0d9488] [--card-accent-soft:rgba(13,148,136,0.09)] [--card-accent-border:rgba(13,148,136,0.28)]',
  orange: '[--card-accent:#d97706] [--card-accent-soft:rgba(217,119,6,0.1)] [--card-accent-border:rgba(217,119,6,0.28)]',
  violet: '[--card-accent:#7c3aed] [--card-accent-soft:rgba(124,58,237,0.09)] [--card-accent-border:rgba(124,58,237,0.28)]',
}

const CORE_SERVICES = [
  {
    id: 'prosthetics',
    title: 'PROSTHETICS',
    accent: 'blue',
    items: [
      'Prosthetic Leg',
      'Below Knee Prosthesis (BK)',
      'Above Knee Prosthesis (AK)',
      'Prosthetic Foot',
      'Prosthetic Knee',
      'Artificial Hand',
      'Sports Prosthetics',
      'Cosmetic Prosthetics',
    ],
  },
  {
    id: 'orthotics',
    title: 'ORTHOTICS',
    accent: 'teal',
    items: [
      'Ankle Foot Orthosis (AFO)',
      'Knee Ankle Foot Orthosis (KAFO)',
      'Hip KAFO (HKAFO)',
      'Knee Brace',
      'Spinal Braces (LSO / TLSO)',
      'Cervical Collar',
      'Wrist & Hand Splints',
      'Lumbar Support Belt',
    ],
  },
  {
    id: 'foot-care',
    title: 'FOOT CARE',
    accent: 'orange',
    items: [
      'Custom Foot Orthotics',
      'Custom Orthotic Insoles',
      'Diabetic Foot Orthotics',
      'Plantar Fasciitis Orthotics',
      'Sports Orthotics',
      'Foot Care & Diabetic Solutions',
    ],
  },
  {
    id: 'products',
    title: 'SURGICAL & ORTHOPEDIC PRODUCTS',
    accent: 'violet',
    items: [
      'Orthopedic Supports & Braces',
      'Mobility Aids & Walking Frames',
      'Prosthetic Liners',
      'Stump Socks',
      'Prosthetic Components',
      'All Products & Enquiries',
    ],
  },
]

function ServiceBadgeIcon({ accent }) {
  if (accent === 'blue') {
    return (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v10M7 12h10" />
      </svg>
    )
  }
  if (accent === 'teal') {
    return (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="7" y="4" width="10" height="5" rx="1.5" />
        <path d="M8 9v10M16 9v10" />
        <circle cx="12" cy="14" r="2" />
      </svg>
    )
  }
  if (accent === 'orange') {
    return (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m7 6 9 6-9 6" />
        <path d="m11 6 6 6-6 6" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v18M3 12h18" />
      <rect x="5" y="5" width="14" height="14" rx="3" />
    </svg>
  )
}

function AboutUsSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-[74px] border-t border-slate-200/80 bg-[linear-gradient(180deg,#f8fafc_0%,#f1f5f9_100%)] pt-[96px] pb-[104px] max-[780px]:pt-[68px] max-[780px]:pb-[76px]"
      aria-label="About Zonortho"
    >
      <div className={SHELL}>
        <div className="grid grid-cols-[1.04fr_0.96fr] items-center gap-[54px] max-[1120px]:grid-cols-1 max-[1120px]:gap-8">
          <div className="overflow-hidden rounded-[16px] border border-slate-200 bg-white [box-shadow:0_22px_54px_rgba(15,23,42,0.1)]">
            <img
              src={aboutMainImg}
              alt="Patient seated with bilateral prosthetic legs during rehabilitation"
              className="block h-auto w-full object-cover"
            />
          </div>

          <div>
            <h2 className="m-0 text-[clamp(26px,3vw,35px)] font-bold leading-[1.24] tracking-[-0.02em] text-[#0f172a]">
              About Zonortho — Prosthetics &amp;
              <br />
              Orthotics Specialists in Ratlam
            </h2>
            <span
              className="mt-[18px] mb-[26px] block h-[2.5px] w-[68px] rounded-full bg-[linear-gradient(90deg,#1d5fd6,#10b981)]"
              aria-hidden="true"
            />
            <h3 className="mb-[14px] text-[18px] font-bold text-slate-800">
              One of the finest &amp; most advanced therapy
            </h3>
            <p className="mb-[30px] text-[15px] leading-[1.76] text-slate-600">
              At Zonortho, we&apos;re dedicated to pioneering cutting-edge
              solutions in prosthetic technology. With a focus on innovation
              and individualized care, we strive to empower our clients to
              reclaim their mobility and independence.
            </p>
            <div className="flex items-center gap-5">
              <a
                href="https://wa.me/919424526821?text=Hello%20Zonortho%20Healthcare%2C%20I%20would%20like%20to%20get%20in%20touch."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-[6px] bg-[#1b8fe5] px-7 py-[13px] text-[12.5px] font-bold uppercase tracking-[0.08em] text-white [box-shadow:0_10px_24px_rgba(27,143,229,0.28)] [transition:background_0.18s_ease,transform_0.18s_ease,box-shadow_0.18s_ease] hover:-translate-y-0.5 hover:bg-[#1474bd] hover:[box-shadow:0_14px_30px_rgba(27,143,229,0.38)]"
              >
                CONTACT US
              </a>
            </div>
          </div>
        </div>

        <hr className="mt-[62px] mb-[54px] border-0 border-t border-slate-200 max-[780px]:mt-[44px] max-[780px]:mb-[38px]" />

        <div className="grid grid-cols-2 gap-9 max-[1120px]:grid-cols-1 max-[1120px]:gap-8">
          <article className="grid grid-cols-[0.95fr_1.05fr] items-start gap-6 max-[780px]:grid-cols-1 max-[780px]:gap-4">
            <div className="aspect-[3/2] overflow-hidden rounded-[12px] border border-slate-200 bg-white [box-shadow:0_14px_34px_rgba(15,23,42,0.08)]">
              <img
                src={aboutMissionImg}
                alt="Custom prosthetic limbs built for mobility and dignity"
                className="block h-full w-full object-cover"
              />
            </div>
            <div>
              <h3 className="mb-[10px] text-[18px] font-bold text-[#0f172a]">Our Mission</h3>
              <p className="mb-4 text-[14px] leading-[1.72] text-slate-600">
                Our mission is to restore mobility, dignity, and independence
                for every patient through world-class prosthetic and orthotic
                care — from Jaipur Foot and artificial limbs to custom AFO,
                KAFO, and diabetic foot solutions.
              </p>
              <a
                href="#services"
                className="inline-flex items-center gap-1.5 text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#1d5fd6] [transition:color_0.18s_ease,transform_0.18s_ease] hover:translate-x-[3px] hover:text-[#0f172a]"
              >
                READ MORE <span aria-hidden="true">▸</span>
              </a>
            </div>
          </article>

          <article className="grid grid-cols-[0.95fr_1.05fr] items-start gap-6 max-[780px]:grid-cols-1 max-[780px]:gap-4">
            <div className="aspect-[3/2] overflow-hidden rounded-[12px] border border-slate-200 bg-white [box-shadow:0_14px_34px_rgba(15,23,42,0.08)]">
              <img
                src={aboutVisionImg}
                alt="Patient practicing confident walking with a prosthetic limb"
                className="block h-full w-full object-cover"
              />
            </div>
            <div>
              <h3 className="mb-[10px] text-[18px] font-bold text-[#0f172a]">Our Vision</h3>
              <p className="mb-4 text-[14px] leading-[1.72] text-slate-600">
                Our vision is to be India&apos;s most trusted prosthetics and
                orthotics centre — advancing rehabilitation with modern
                technology, custom-fitted limbs and braces, and lifelong
                support so everyone can walk with confidence.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#1d5fd6] [transition:color_0.18s_ease,transform_0.18s_ease] hover:translate-x-[3px] hover:text-[#0f172a]"
              >
                READ MORE <span aria-hidden="true">▸</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

function CoreServicesSection() {
  return (
    <section
      id="services"
      className="relative scroll-mt-[74px] border-t border-slate-200/80 bg-white pt-[96px] pb-[108px] max-[780px]:pt-[68px] max-[780px]:pb-[76px]"
      aria-label="Our core services"
    >
      <div className={SHELL}>
        <div className="mx-auto mb-12 flex max-w-[760px] flex-col items-center text-center">
          <span className="mb-3 font-sans text-[12px] font-bold uppercase tracking-[0.2em] text-[#059669]">
            OUR CORE SERVICES
          </span>
          <h2 className="m-0 text-[clamp(24px,3vw,34px)] font-bold leading-[1.28] tracking-[-0.02em] text-[#0f172a]">
            Welcome to Zonortho —
            <br />
            <span className="text-[#1d5fd6]">Prosthetics &amp; Orthotics</span>{' '}
            Specialists in Ratlam
          </h2>
          <span
            className="mt-4 block h-[3px] w-[44px] rounded-full bg-[linear-gradient(90deg,#1d5fd6,#10b981)]"
            aria-hidden="true"
          />
        </div>

        <div className="grid grid-cols-4 items-stretch gap-[22px] max-[1120px]:grid-cols-2 max-[780px]:grid-cols-1 max-[780px]:gap-[18px]">
          {CORE_SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className={`relative flex scroll-mt-[92px] flex-col items-center overflow-hidden rounded-[16px] border border-slate-200/90 bg-white px-[22px] pt-8 pb-[26px] [box-shadow:0_14px_36px_rgba(15,23,42,0.06)] [transition:transform_0.22s_ease,border-color_0.22s_ease,box-shadow_0.22s_ease] hover:-translate-y-1 hover:border-[var(--card-accent-border)] hover:[box-shadow:0_22px_48px_rgba(15,23,42,0.11)] ${SERVICE_ACCENT_VARS[service.accent]}`}
            >
              <div
                className="absolute top-0 right-0 left-0 h-1 bg-[var(--card-accent)]"
                aria-hidden="true"
              />
              <div className="mb-[18px] grid h-[60px] w-[60px] place-items-center rounded-[16px] border border-[var(--card-accent-border)] bg-[var(--card-accent-soft)] text-[var(--card-accent)]">
                <ServiceBadgeIcon accent={service.accent} />
              </div>
              <h3 className="m-0 w-full border-b border-dashed border-slate-200 pb-[14px] text-center text-[14.5px] font-extrabold leading-[1.35] tracking-[0.05em] text-[var(--card-accent)]">
                {service.title}
              </h3>
              <ul className="m-0 flex w-full list-none flex-col pt-1.5">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-[10px] border-b border-slate-100 px-0.5 py-3 text-[13.5px] leading-[1.48] text-slate-700 last:border-b-0 last:pb-0.5"
                  >
                    <span
                      className="shrink-0 text-[11px] leading-[1.8] text-[var(--card-accent)]"
                      aria-hidden="true"
                    >
                      ▸
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const HOME_SLIDES = [
  {
    id: 'slide-1',
    kicker: 'CUSTOMIZED MOBILITY SOLUTIONS',
    title: 'Precision & Comfort',
    copy: 'Individually fitted prosthetics, orthotics, and mobility care built around your body. Walk, move, and live comfortably with expert clinical support from Zonortho.',
    image: slide1Img,
    alt: 'Person wearing a prosthetic leg standing on a road at sunset',
  },
  {
    id: 'slide-2',
    kicker: 'WORLD CLASS TREATMENTS WITH',
    title: 'Quality & Affordable',
    copy: 'Experience world-class orthopedic care at affordable prices. Our expert treatments ensure quality results — contact us today for personalized solutions to your orthopedic needs.',
    image: slide2Img,
    alt: 'Athlete adjusting a carbon-fiber running blade prosthesis outdoors',
  },
  {
    id: 'slide-3',
    kicker: 'REGAIN YOUR CONFIDENCE WITH',
    title: 'Zonortho',
    copy: 'Regain confidence in your movement. Our orthopedic expertise restores mobility and comfort, empowering you to live life to the fullest. Contact us for personalized care.',
    image: slide3Img,
    alt: 'Athlete stretching on a running track wearing a prosthetic running blade',
  },
]

function HomeCarousel({ slideIndex, onPrev, onNext, onSelect }) {
  const slide = HOME_SLIDES[slideIndex]

  return (
    <div
      className="relative z-[3] flex w-full flex-col items-center justify-center px-[68px] max-[780px]:px-5"
      aria-label="Featured highlights"
    >
      <button
        type="button"
        className="absolute top-1/2 left-5 z-[4] grid h-[44px] w-[44px] cursor-pointer place-items-center rounded-full border border-slate-200 bg-white/95 text-[20px] font-semibold leading-none text-slate-800 backdrop-blur-[12px] [box-shadow:0_10px_26px_rgba(15,23,42,0.12)] [transform:translateY(-50%)] [transition:background_0.18s_ease,color_0.18s_ease,border-color_0.18s_ease,transform_0.18s_ease] hover:border-[#1d5fd6] hover:bg-[#1d5fd6] hover:text-white hover:[transform:translateY(-50%)_scale(1.06)] max-[780px]:top-[174px] max-[780px]:left-[10px] max-[780px]:h-9 max-[780px]:w-9 max-[780px]:text-[16px] max-[780px]:[transform:none] max-[780px]:hover:[transform:scale(1.06)]"
        aria-label="Previous slide"
        onClick={onPrev}
      >
        &lt;
      </button>

      <div
        key={slide.id}
        className="mx-auto grid w-[min(1040px,100%)] grid-cols-[1.08fr_0.92fr] items-center gap-[38px] [animation:slideReveal_0.45s_cubic-bezier(0.22,1,0.36,1)_forwards] max-[780px]:grid-cols-1 max-[780px]:gap-5 motion-reduce:animate-none"
      >
        <article className="rounded-[18px] border border-slate-200/90 bg-white px-[42px] py-[44px] text-left [box-shadow:0_24px_60px_rgba(15,23,42,0.08)] max-[780px]:order-2 max-[780px]:px-[22px] max-[780px]:py-[26px]">
          <span className="block font-sans text-[12px] font-bold uppercase tracking-[0.16em] text-[#1d5fd6]">
            {slide.kicker}
          </span>
          <h2 className="mt-3 mb-[18px] text-[clamp(28px,3.2vw,38px)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0f172a]">
            {slide.title}
          </h2>
          <p className="mb-[28px] text-[15px] leading-[1.72] text-slate-600">
            {slide.copy}
          </p>
          <a
            href="https://wa.me/919424526821?text=Hello%20Zonortho%20Healthcare%2C%20I%20would%20like%20to%20get%20in%20touch."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-[#1d5fd6] bg-[#1d5fd6] px-[22px] py-[11px] text-[12px] font-bold uppercase tracking-[0.1em] text-white [box-shadow:0_8px_22px_rgba(29,95,214,0.28)] [transition:background_0.18s_ease,color_0.18s_ease,transform_0.18s_ease,border-color_0.18s_ease] hover:-translate-y-px hover:border-[#0f172a] hover:bg-[#0f172a] hover:text-white"
          >
            CONTACT US
          </a>
        </article>

        <div className="relative aspect-[4/5] max-h-[clamp(320px,calc(100svh-290px),440px)] w-full justify-self-center overflow-hidden rounded-[16px] border border-slate-200 bg-white [box-shadow:0_24px_60px_rgba(15,23,42,0.12)] max-[780px]:order-1 max-[780px]:max-h-[320px]">
          <img
            src={slide.image}
            alt={slide.alt}
            className="block h-full w-full object-cover object-top"
          />
        </div>
      </div>

      <button
        type="button"
        className="absolute top-1/2 right-5 z-[4] grid h-[44px] w-[44px] cursor-pointer place-items-center rounded-full border border-slate-200 bg-white/95 text-[20px] font-semibold leading-none text-slate-800 backdrop-blur-[12px] [box-shadow:0_10px_26px_rgba(15,23,42,0.12)] [transform:translateY(-50%)] [transition:background_0.18s_ease,color_0.18s_ease,border-color_0.18s_ease,transform_0.18s_ease] hover:border-[#1d5fd6] hover:bg-[#1d5fd6] hover:text-white hover:[transform:translateY(-50%)_scale(1.06)] max-[780px]:top-[174px] max-[780px]:right-[10px] max-[780px]:h-9 max-[780px]:w-9 max-[780px]:text-[16px] max-[780px]:[transform:none] max-[780px]:hover:[transform:scale(1.06)]"
        aria-label="Next slide"
        onClick={onNext}
      >
        &gt;
      </button>

      <div className="mt-[26px] inline-flex items-center gap-[10px]" role="tablist" aria-label="Slides">
        {HOME_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={idx === slideIndex}
            aria-label={`Show slide ${idx + 1}: ${s.title}`}
            className={`h-[10px] w-[10px] cursor-pointer rounded-full border-[1.5px] p-0 [transition:background_0.2s_ease,border-color_0.2s_ease,transform_0.2s_ease] ${
              idx === slideIndex
                ? 'scale-[1.18] border-[#1d5fd6] bg-[#1d5fd6] [box-shadow:0_0_10px_rgba(29,95,214,0.45)]'
                : 'border-slate-400 bg-transparent'
            }`}
            onClick={() => onSelect(idx)}
          />
        ))}
      </div>
    </div>
  )
}

function App() {
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [replayKey, setReplayKey] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const [overLight, setOverLight] = useState(false)
  const [homeInView, setHomeInView] = useState(false)
  const [slideIndex, setSlideIndex] = useState(0)

  const handleIntroComplete = () => {
    setShowIntro(false)
    setReplayKey((k) => k + 1)
  }

  const showPrevSlide = () => {
    setSlideIndex((i) => (i - 1 + HOME_SLIDES.length) % HOME_SLIDES.length)
  }

  const showNextSlide = () => {
    setSlideIndex((i) => (i + 1) % HOME_SLIDES.length)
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

  useEffect(() => {
    if (!homeInView) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        setSlideIndex((i) => (i - 1 + HOME_SLIDES.length) % HOME_SLIDES.length)
      } else if (e.key === 'ArrowRight') {
        setSlideIndex((i) => (i + 1) % HOME_SLIDES.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [homeInView])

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

        {/* Home 3-Slide Showcase Band (reached by scrolling down or clicking HOME) */}
        <section
          id="home"
          className="relative flex min-h-[100svh] scroll-mt-0 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_0%,#eef4ff_0%,#f8fafc_55%,#f1f5f9_100%)] pt-[118px] pb-[56px] max-[780px]:pt-[96px] max-[780px]:pb-[48px]"
        >
          <HomeCarousel
            slideIndex={slideIndex}
            onPrev={showPrevSlide}
            onNext={showNextSlide}
            onSelect={setSlideIndex}
          />
        </section>

        {/* Core Services 4-Card Section (below Home, same cosmic background) */}
        <CoreServicesSection />

        {/* About Us Section (Mission & Vision, same cosmic background) */}
        <AboutUsSection />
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
