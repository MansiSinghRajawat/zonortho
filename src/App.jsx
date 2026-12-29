import { useEffect, useState } from 'react'
import './App.css'
import EclipseArcCanvas from './components/EclipseArcCanvas'
import BootPreloader from './components/BootPreloader'
import { ZonoHeroLogo } from './components/ZonoLogo'
import zonorthoMark from './assets/zonortho-mark.png'
import slide1Img from './assets/slide-1.jpg'
import slide2Img from './assets/slide-2.jpg'
import slide3Img from './assets/slide-3.jpg'
import workHandImg from './assets/work-hand.jpg'
import workFootImg from './assets/work-foot.jpg'
import workLegsImg from './assets/work-legs.jpg'
import aboutMainImg from './assets/about-main.jpg'
import aboutMissionImg from './assets/about-mission.jpg'
import aboutVisionImg from './assets/about-vision.jpg'

const LATEST_WORKS = [
  { src: workHandImg, alt: 'Bionic prosthetic hand craftsmanship' },
  { src: slide3Img, alt: 'Track athlete with running blade prosthesis' },
  { src: workFootImg, alt: 'Custom silicone partial foot restoration' },
  { src: slide2Img, alt: 'Carbon-fiber below-knee running blade fitting' },
  { src: workLegsImg, alt: 'Pair of custom lower-limb prosthetic legs' },
  { src: slide1Img, alt: 'Prosthetic leg walking outdoors at sunset' },
]

const FOOTER_PRODUCTS = [
  { label: 'All Products', href: '#products' },
  { label: 'Orthopedic Supports & Braces', href: '#orthotics' },
  { label: 'Silicone Prosthesis', href: '#prosthetics' },
  { label: 'Body Massagers', href: '#products' },
  { label: 'Surgical & Orthopedic Products', href: '#products' },
  { label: 'Operation & Surgical Items', href: '#products' },
]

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
    <section id="about" className="about-section" aria-label="About Zonortho">
      <div className="shell">
        <div className="about-top-grid">
          <div className="about-main-media">
            <img
              src={aboutMainImg}
              alt="Patient seated with bilateral prosthetic legs during rehabilitation"
            />
          </div>

          <div className="about-copy">
            <h2>
              About Zonortho — Prosthetics &amp;
              <br />
              Orthotics Specialists in Ratlam
            </h2>
            <span className="about-accent-bar" aria-hidden="true" />
            <h3>One of the finest &amp; most advanced therapy</h3>
            <p>
              At Zonortho, we&apos;re dedicated to pioneering cutting-edge
              solutions in prosthetic technology. With a focus on innovation
              and individualized care, we strive to empower our clients to
              reclaim their mobility and independence.
            </p>
            <div className="about-cta-row">
              <a href="mailto:care@zonoortho.com" className="about-cta-btn">
                CONTACT US
              </a>
            </div>
          </div>
        </div>

        <hr className="about-divider" />

        <div className="about-pillars-grid">
          <article className="about-pillar-card">
            <div className="about-pillar-media">
              <img
                src={aboutMissionImg}
                alt="Custom prosthetic limbs built for mobility and dignity"
              />
            </div>
            <div className="about-pillar-body">
              <h3>Our Mission</h3>
              <p>
                Our mission is to restore mobility, dignity, and independence
                for every patient through world-class prosthetic and orthotic
                care — from Jaipur Foot and artificial limbs to custom AFO,
                KAFO, and diabetic foot solutions.
              </p>
              <a href="#services" className="about-read-more">
                READ MORE <span aria-hidden="true">▸</span>
              </a>
            </div>
          </article>

          <article className="about-pillar-card">
            <div className="about-pillar-media">
              <img
                src={aboutVisionImg}
                alt="Patient practicing confident walking with a prosthetic limb"
              />
            </div>
            <div className="about-pillar-body">
              <h3>Our Vision</h3>
              <p>
                Our vision is to be India&apos;s most trusted prosthetics and
                orthotics centre — advancing rehabilitation with modern
                technology, custom-fitted limbs and braces, and lifelong
                support so everyone can walk with confidence.
              </p>
              <a href="#contact" className="about-read-more">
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
    <section id="services" className="services-section" aria-label="Our core services">
      <div className="shell">
        <div className="services-header">
          <span className="services-kicker">OUR CORE SERVICES</span>
          <h2>
            Welcome to Zonortho —
            <br />
            <span className="services-highlight">Prosthetics &amp; Orthotics</span>{' '}
            Specialists in Ratlam
          </h2>
          <span className="services-underline" aria-hidden="true" />
        </div>

        <div className="services-grid">
          {CORE_SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className={`service-card accent-${service.accent}`}
            >
              <div className="service-card-top" aria-hidden="true" />
              <div className="service-badge">
                <ServiceBadgeIcon accent={service.accent} />
              </div>
              <h3 className="service-title">{service.title}</h3>
              <ul className="service-list">
                {service.items.map((item) => (
                  <li key={item}>
                    <span className="service-arrow" aria-hidden="true">▸</span>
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

const NAV_LINKS = [
  { label: 'HOME', href: '#home', isHome: true },
  { label: 'ABOUT US', href: '#about' },
  { label: 'PROSTHETICS', href: '#prosthetics' },
  { label: 'ORTHOTICS', href: '#orthotics' },
  { label: 'FOOT CARE', href: '#foot-care' },
  { label: 'PRODUCTS', href: '#products' },
  { label: 'WHOLESALE', href: '#wholesale' },
  { label: 'BLOG', href: '#blog' },
  { label: 'CAMPS', href: '#camps' },
  { label: 'CONTACT US', href: 'mailto:care@zonoortho.com' },
]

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

function SocialIcons() {
  return (
    <div className="nav-socials" aria-label="Social links">
      <a
        href="https://www.facebook.com/share/1A85ukrPQW/"
        target="_blank"
        rel="noreferrer"
        aria-label="Facebook"
        className="nav-social-link"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      </a>
      <a
        href="https://www.instagram.com/zonorthohealthcare?hvrq=MW94MzVjazhpOWR1bQ=="
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        className="nav-social-link"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <a
        href="https://google.com"
        target="_blank"
        rel="noreferrer"
        aria-label="Google"
        className="nav-social-link"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M21.35 11.1h-9.18v2.73h5.51c-.24 1.28-.95 2.36-2.02 3.09v2.56h3.27c1.92-1.76 3.02-4.36 3.02-7.44 0-.32-.03-.63-.08-.94h-.52z" />
          <path d="M12.17 22c2.73 0 5.02-.9 6.69-2.44l-3.27-2.56c-.9.61-2.06.97-3.42.97-2.63 0-4.86-1.78-5.66-4.17H3.14v2.64C4.8 19.74 8.21 22 12.17 22z" />
          <path d="M6.51 13.8a5.98 5.98 0 0 1 0-3.8V7.36H3.14a9.99 9.99 0 0 0 0 9.08l3.37-2.64z" />
          <path d="M12.17 5.83c1.49 0 2.82.51 3.87 1.52l2.9-2.9C17.18 2.82 14.9 2 12.17 2 8.21 2 4.8 4.26 3.14 7.36L6.51 10c.8-2.39 3.03-4.17 5.66-4.17z" />
        </svg>
      </a>
    </div>
  )
}

function HomeCarousel({ slideIndex, onPrev, onNext, onSelect }) {
  const slide = HOME_SLIDES[slideIndex]

  return (
    <div className="home-slider-section" aria-label="Featured highlights">
      <button
        type="button"
        className="slider-arrow slider-arrow-prev"
        aria-label="Previous slide"
        onClick={onPrev}
      >
        &lt;
      </button>

      <div key={slide.id} className="shell home-slider-grid">
        <article className="home-slider-card">
          <span className="home-slider-kicker">{slide.kicker}</span>
          <h2>{slide.title}</h2>
          <p>{slide.copy}</p>
          <a href="mailto:care@zonoortho.com" className="home-slider-cta">
            CONTACT US
          </a>
        </article>

        <div className="home-slider-media">
          <img src={slide.image} alt={slide.alt} className="home-slider-img" />
        </div>
      </div>

      <button
        type="button"
        className="slider-arrow slider-arrow-next"
        aria-label="Next slide"
        onClick={onNext}
      >
        &gt;
      </button>

      <div className="slider-dots" role="tablist" aria-label="Slides">
        {HOME_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={idx === slideIndex}
            aria-label={`Show slide ${idx + 1}: ${s.title}`}
            className={`slider-dot ${idx === slideIndex ? 'active' : ''}`}
            onClick={() => onSelect(idx)}
          />
        ))}
      </div>
    </div>
  )
}

function SiteFooter({ onHomeClick }) {
  return (
    <footer className="site-footer" id="contact">
      <div className="shell footer-grid">
        {/* Column 1: About Us */}
        <div className="footer-col">
          <h3 className="footer-heading">About Us</h3>
          <p className="footer-about-copy">
            Orthopedic specialists diagnose and treat musculoskeletal
            conditions, employing therapies ranging from non-invasive
            interventions like physical therapy to custom prosthetics and
            orthotics, aiming for pain relief and improved mobility.
          </p>
          <hr className="footer-divider" />
          <div className="footer-socials">
            <SocialIcons />
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-col">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            <li>
              <a href="#home" onClick={onHomeClick}>
                <span className="footer-plus" aria-hidden="true">+</span>
                Home
              </a>
            </li>
            <li>
              <a href="#about">
                <span className="footer-plus" aria-hidden="true">+</span>
                About us
              </a>
            </li>
            <li>
              <a href="#prosthetics">
                <span className="footer-plus" aria-hidden="true">+</span>
                Services
              </a>
            </li>
            <li>
              <a href="#products">
                <span className="footer-plus" aria-hidden="true">+</span>
                Products
              </a>
              <ul className="footer-sublinks">
                {FOOTER_PRODUCTS.map((prod) => (
                  <li key={prod.label}>
                    <a href={prod.href}>
                      <span className="footer-plus" aria-hidden="true">+</span>
                      {prod.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <a href="#gallery">
                <span className="footer-plus" aria-hidden="true">+</span>
                Gallery
              </a>
            </li>
            <li>
              <a href="#patients">
                <span className="footer-plus" aria-hidden="true">+</span>
                Patients Across India
              </a>
            </li>
            <li>
              <a href="mailto:care@zonoortho.com">
                <span className="footer-plus" aria-hidden="true">+</span>
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Us */}
        <div className="footer-col">
          <h3 className="footer-heading">Contact Us</h3>
          <ul className="footer-contact-list">
            <li className="footer-contact-item">
              <span className="footer-contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <span>
                Rajawat bhawan Makan no. 9 ward no. 14 .
                <br />
                Opp. Mangaldas ji maharaj aashram.
                <br />
                Station Road - Namli - Ratlam (m.p.) 457222
              </span>
            </li>
            <li className="footer-contact-item">
              <span className="footer-contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <a href="tel:+919424526821">+91 9424526821</a>
            </li>
            <li className="footer-contact-item">
              <span className="footer-contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <a href="mailto:care@zonoortho.com">care@zonoortho.com</a>
            </li>
          </ul>
        </div>

        {/* Column 4: Latest Works */}
        <div className="footer-col" id="gallery">
          <h3 className="footer-heading">Latest Works</h3>
          <div className="footer-works-grid">
            {LATEST_WORKS.map((work) => (
              <a
                key={work.alt}
                href="#home"
                className="footer-work-thumb"
                aria-label={work.alt}
                onClick={onHomeClick}
              >
                <img src={work.src} alt={work.alt} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="shell footer-bottom-inner">
          Copyrights © 2026 All Rights Reserved by{' '}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            Zonortho
          </a>{' '}
          .
        </div>
      </div>
    </footer>
  )
}

function App() {
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [replayKey, setReplayKey] = useState(0)
  const [scrolled, setScrolled] = useState(false)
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
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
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
    <div id="top" className="cosmos">
      {showIntro && <BootPreloader onComplete={handleIntroComplete} />}

      <header className={`site-navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="shell site-navbar-inner">
          <a href="tel:+919424526821" className="nav-call">
            <strong>Call Us:</strong> +91 9424526821
          </a>

          <a
            href="#top"
            className="nav-brand-lockup"
            aria-label="Zonortho Healthcare"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            <img
              src={zonorthoMark}
              alt=""
              className="nav-brand-mark"
              aria-hidden="true"
            />
            <span className="nav-brand-text">
              <span className="nav-brand-word-row">
                <span className="nav-brand-word">ZONORTHO</span>
                <sup className="nav-brand-tm">TM</sup>
              </span>
              <span className="nav-brand-bar" aria-hidden="true" />
              <span className="nav-brand-sub">FROM PAIN TO RELIEF</span>
            </span>
          </a>

          <div className="nav-right-slot">
            <SocialIcons />
          </div>
        </div>

        <nav className="site-subnav" aria-label="Primary navigation">
          <ul className="shell site-subnav-list">
            {NAV_LINKS.map((item) => (
              <li key={item.label} className="site-subnav-item">
                <a
                  href={item.href}
                  className={item.isHome && homeInView ? 'is-active' : ''}
                  aria-current={item.isHome && homeInView ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, item)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        {/* Monumental Cosmic Arc Hero Stage */}
        <section className="hero">
          <div className="hero-arc-glow" aria-hidden="true" />
          <div className="hero-arc-ring" aria-hidden="true" />
          <div className="hero-inner-flare" aria-hidden="true" />
          <EclipseArcCanvas />

          <div className="shell hero-content">
            <ZonoHeroLogo
              replayKey={replayKey}
              onReplay={() => setReplayKey((k) => k + 1)}
            />

            <p className="hero-tagline">MOBILITY THAT SIMPLY WORKS</p>

            <div className="hero-cta-stack">
              <a
                href="mailto:care@zonoortho.com"
                className="pill-white hero-main-btn"
              >
                Book Consultation
              </a>
              <span className="hero-micro">
                From pain to relief · Clinic &amp; Home-Visit Care
              </span>
              <button
                type="button"
                className="replay-intro-btn"
                onClick={() => setShowIntro(true)}
              >
                ↺ Replay Intro
              </button>
            </div>
          </div>
        </section>

        {/* Home 3-Slide Showcase Band (reached by scrolling down or clicking HOME) */}
        <section id="home" className="home-band">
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

      <SiteFooter
        onHomeClick={(e) => {
          e.preventDefault()
          document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
        }}
      />

      <a
        href="https://wa.me/919424526821"
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.97-1.53A9.94 9.94 0 1 0 12.04 2zm5.8 14.07c-.24.68-1.4 1.3-1.93 1.37-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.59-.36.79-.36.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.82 2.02.89 2.17.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
        </svg>
      </a>

      <button
        type="button"
        className={`floating-top ${scrolled ? '' : 'is-hidden'}`}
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
