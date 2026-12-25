import { useEffect, useState } from 'react'
import './App.css'
import EclipseArcCanvas from './components/EclipseArcCanvas'
import DottedGlobe2D from './components/DottedGlobe2D'
import BootPreloader from './components/BootPreloader'
import { ZonoHeroLogo, ZonoNavLogo } from './components/ZonoLogo'
import {
  SOLUTIONS,
  ECLIPSE_PILLARS,
  FEATURE_CARDS,
  FAQS,
} from './data/content'

function PillarIcon({ type }) {
  if (type === 'limb') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3h6l-1 6-2 4v5" />
        <circle cx="12" cy="11" r="2" />
        <path d="M8 20h10" />
      </svg>
    )
  }
  if (type === 'brace') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="4" width="10" height="4" rx="1" />
        <path d="M8 8v10M16 8v10" />
        <circle cx="12" cy="14" r="2" />
        <path d="M6 19h12" />
      </svg>
    )
  }
  if (type === 'foot') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 4c2.8 0 4 2.4 3.5 6-.3 2.3-.5 4-.2 6.5.2 2-.8 3.5-2.6 3.5S7 18.6 7.4 16.5C7.9 14 7 11.2 6.8 8.8 6.5 6 7.2 4 9 4z" />
        <circle cx="16.5" cy="9" r="1.2" />
        <circle cx="16.5" cy="13.5" r="1.2" />
        <circle cx="16.5" cy="18" r="1.2" />
      </svg>
    )
  }
  if (type === 'hand') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 13V6a1 1 0 1 1 2 0v5M10 11V4.5a1 1 0 1 1 2 0V11M12 11V5.5a1 1 0 1 1 2 0V11M14 11V7.5a1 1 0 1 1 2 0V14a5 5 0 0 1-10 0v-2" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M6 10.5V20h12v-9.5" />
      <path d="M10 20v-5h4v5" />
    </svg>
  )
}

function App() {
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [replayKey, setReplayKey] = useState(0)
  const [activeSolutionId, setActiveSolutionId] = useState('prosthetics')
  const [activePillarId, setActivePillarId] = useState('prosthetics')
  const [openFaq, setOpenFaq] = useState(0)

  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    service: 'Prosthetics',
    visitType: 'clinic',
    note: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const activeSolution =
    SOLUTIONS.find((s) => s.id === activeSolutionId) || SOLUTIONS[0]
  const activePillar =
    ECLIPSE_PILLARS.find((p) => p.id === activePillarId) || ECLIPSE_PILLARS[0]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToBooking = (serviceLabel) => {
    if (serviceLabel) {
      setFormData((prev) => ({ ...prev, service: serviceLabel }))
      setSubmitted(false)
    }
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const mailtoHref = () => {
    const subject = encodeURIComponent(
      `Consultation Request — ${formData.service} (${formData.visitType === 'home' ? 'Home Visit' : 'Clinic'})`,
    )
    const body = encodeURIComponent(
      `Name: ${formData.name}\nPhone / Email: ${formData.contact}\nService: ${formData.service}\nPreference: ${formData.visitType === 'home' ? 'Home visit assessment' : 'In-clinic visit'}\n\nNotes:\n${formData.note || '-'}`,
    )
    return `mailto:care@zonoortho.com?subject=${subject}&body=${body}`
  }

  const handleIntroComplete = () => {
    setShowIntro(false)
    setReplayKey((k) => k + 1)
  }

  return (
    <div id="top" className="cosmos">
      {showIntro && <BootPreloader onComplete={handleIntroComplete} />}

      {/* Top Navbar (Floating Glowing Pill Bar like ARGUSVPN) */}
      <header className={`topbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="shell topbar-pill">
          <a href="#top" className="brand-word-link" aria-label="Zonortho Healthcare">
            <ZonoNavLogo />
          </a>

          <nav className={`nav-center ${menuOpen ? 'open' : ''}`} aria-label="Primary">
            <a href="#solutions" onClick={() => setMenuOpen(false)}>
              Why Zonortho?
            </a>
            <a href="#precision" onClick={() => setMenuOpen(false)}>
              Precision
            </a>
            <a href="#pillars" onClick={() => setMenuOpen(false)}>
              Care Pillars
            </a>
            <a href="#reach" onClick={() => setMenuOpen(false)}>
              Approach
            </a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>
              FAQ
            </a>
            <a
              href="#contact"
              className="mobile-only-cta"
              onClick={() => setMenuOpen(false)}
            >
              Book Visit
            </a>
          </nav>

          <div className="nav-right">
            <a href="mailto:care@zonoortho.com" className="nav-login">
              Email
            </a>
            <a href="#contact" className="pill-white nav-pill-btn">
              Book Visit
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((p) => !p)}
            >
              {menuOpen ? '×' : '≡'}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Section 1: Monumental Cosmic Arc Hero (Argus 00:00–00:04) */}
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
              <a href="#contact" className="pill-white hero-main-btn">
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

        {/* Section 2: Stacked Punchline + Live Glass Care Monitor (00:06–00:08) */}
        <section id="solutions" className="solutions-band">
          <div className="solutions-horizon" aria-hidden="true" />

          <div className="shell solutions-grid">
            <div className="solutions-left">
              <h2>
                Custom.
                <br />
                Balanced.
                <br />
                Natural.
              </h2>
              <p className="solutions-sub">
                Personalised prosthetics, orthotics, footcare insoles, and
                medical-grade silicone restoration crafted around your body.
              </p>

              <div className="solutions-cta-row">
                <button
                  type="button"
                  className="pill-white"
                  onClick={() => scrollToBooking(activeSolution.label)}
                >
                  Book {activeSolution.label}
                </button>
                <span className="side-note">
                  All ages · Custom mapped &amp; fitted
                </span>
              </div>
            </div>

            {/* Sleek Glass App-Style Fit Monitor (mirroring ARGUS screen frame) */}
            <div className="monitor-shell">
              <div className="monitor-screen">
                <div className="monitor-head">
                  <ZonoNavLogo compact />
                  <span className="monitor-badge">● {activeSolution.code}</span>
                </div>

                <div className="monitor-tabs" role="tablist" aria-label="Specialty monitor">
                  {SOLUTIONS.map((sol) => (
                    <button
                      key={sol.id}
                      type="button"
                      role="tab"
                      aria-selected={activeSolutionId === sol.id}
                      className={activeSolutionId === sol.id ? 'active' : ''}
                      onClick={() => setActiveSolutionId(sol.id)}
                    >
                      {sol.label}
                    </button>
                  ))}
                </div>

                <div className="monitor-readout">
                  <span className="readout-label">{activeSolution.status}</span>
                  <div className="readout-metric">{activeSolution.metric}</div>
                  <p className="readout-title">{activeSolution.headline}</p>
                </div>

                <div className="monitor-dial-wrap">
                  <div className="monitor-dial">
                    <div className="dial-ring" aria-hidden="true" />
                    <button
                      type="button"
                      className="dial-core"
                      onClick={() => scrollToBooking(activeSolution.label)}
                    >
                      <span>↗</span>
                      <small>Consult</small>
                    </button>
                  </div>
                </div>

                <ul className="monitor-bullets">
                  {activeSolution.bullets.slice(0, 3).map((b) => (
                    <li key={b}>
                      <i aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="monitor-foot">{activeSolution.flow}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Glowing Orb Feature Showcase (00:10) */}
        <section id="precision" className="orb-section">
          <div className="shell orb-inner">
            <div className="luminous-orb" aria-hidden="true">
              <div className="orb-core" />
              <div className="orb-halo" />
            </div>

            <div className="center-copy">
              <h2>Precision Fit</h2>
              <p>
                Zonortho combines careful clinical evaluation with modern
                anatomical mapping so every socket, brace, and insole moves
                comfortably with you—without unnecessary bulk or hotspots.
              </p>
            </div>

            <div className="feature-cards-grid">
              {FEATURE_CARDS.map((card) => (
                <article key={card.id} className="glass-feature-card">
                  <span className="card-kicker">{card.accent}</span>
                  <h3>{card.title}</h3>
                  <p>{card.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Violet-Magenta Eclipse Section (00:12–00:14) */}
        <section id="pillars" className="eclipse-section">
          <div className="eclipse-stage" aria-hidden="true">
            <div className="eclipse-corona" />
            <div className="eclipse-rim" />
            <div className="eclipse-body" />
          </div>

          <div className="shell eclipse-inner">
            <div className="center-copy">
              <h2>Built around your life</h2>
              <p>
                Our goal is comfort, confidence, and independence—across every
                step, recovery milestone, and everyday routine.
              </p>
            </div>

            <div className="pillar-strip" role="tablist" aria-label="Care pillars">
              {ECLIPSE_PILLARS.map((pillar) => {
                const active = activePillarId === pillar.id
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`pillar-item ${active ? 'active' : ''}`}
                    onClick={() => setActivePillarId(pillar.id)}
                  >
                    <span className="pillar-icon">
                      <PillarIcon type={pillar.icon} />
                    </span>
                    <strong>{pillar.label}</strong>
                  </button>
                )
              })}
            </div>

            <p className="pillar-active-note">
              <span>{activePillar.label}:</span> {activePillar.detail}
            </p>
          </div>
        </section>

        {/* Section 5: Dotted 2D Rotating Globe Section (00:16) */}
        <section id="reach" className="globe-section">
          <div className="shell globe-layout">
            <div className="globe-stat left">
              <strong>4</strong>
              <span>Core specialties</span>
            </div>

            <div className="globe-stage">
              <DottedGlobe2D />
            </div>

            <div className="globe-stat right">
              <strong>1:1</strong>
              <span>Custom anatomical mapping for every patient</span>
            </div>
          </div>

          <div className="shell center-copy globe-caption">
            <h2>Tailored care</h2>
            <p>
              From prosthetic limb builds and spinal bracing to custom insoles
              and doorstep home-visit evaluations—every detail adapts to you.
            </p>
          </div>
        </section>

        {/* Section 6: Minimal FAQ Band */}
        <section id="faq" className="faq-section">
          <div className="shell faq-inner">
            <div className="center-copy">
              <h2>Common questions</h2>
              <p>Clear guidance before your first evaluation.</p>
            </div>

            <div className="faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                    <button
                      type="button"
                      className="faq-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <i aria-hidden="true">{isOpen ? '−' : '+'}</i>
                    </button>
                    {isOpen && <p className="faq-body">{item.a}</p>}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Section 7: Closing CTA + Glass Consultation Card (00:18) */}
        <section id="contact" className="closing-section">
          <div className="closing-globe-bg" aria-hidden="true">
            <DottedGlobe2D compact />
          </div>

          <div className="shell closing-inner">
            <h2>
              Looking for trusted care
              <br />
              for confident mobility?
            </h2>

            <form className="closing-card" onSubmit={handleSubmit}>
              <div className="closing-card-head">
                <ZonoNavLogo compact />
                <span className="monitor-badge">● Appointment</span>
              </div>

              <div className="form-grid">
                <label>
                  <span>Full Name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleFormChange}
                  />
                </label>
                <label>
                  <span>Phone or Email</span>
                  <input
                    type="text"
                    name="contact"
                    required
                    placeholder="+91 ... or email"
                    value={formData.contact}
                    onChange={handleFormChange}
                  />
                </label>
              </div>

              <div className="form-grid">
                <label>
                  <span>Care Needed</span>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleFormChange}
                  >
                    {SOLUTIONS.map((s) => (
                      <option key={s.id} value={s.label}>
                        {s.label}
                      </option>
                    ))}
                    <option value="Home Visit Assessment">Home Visit Assessment</option>
                  </select>
                </label>

                <fieldset className="visit-toggle">
                  <legend>Preference</legend>
                  <div className="visit-row">
                    <button
                      type="button"
                      className={formData.visitType === 'clinic' ? 'active' : ''}
                      onClick={() =>
                        setFormData((p) => ({ ...p, visitType: 'clinic' }))
                      }
                    >
                      In-Clinic
                    </button>
                    <button
                      type="button"
                      className={formData.visitType === 'home' ? 'active' : ''}
                      onClick={() =>
                        setFormData((p) => ({ ...p, visitType: 'home' }))
                      }
                    >
                      Home Visit
                    </button>
                  </div>
                </fieldset>
              </div>

              <label>
                <span>Brief Note</span>
                <textarea
                  name="note"
                  rows={2}
                  placeholder="Optional: limb level, pain area, or mobility goal"
                  value={formData.note}
                  onChange={handleFormChange}
                />
              </label>

              <button type="submit" className="pill-white closing-submit">
                Prepare Consultation Request
              </button>

              {submitted && (
                <div className="closing-success" role="status">
                  Ready for <strong>{formData.name || 'you'}</strong>.{' '}
                  <a href={mailtoHref()}>Open email draft to care@zonoortho.com ↗</a>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer-inner">
          <ZonoNavLogo compact />
          <a href="mailto:care@zonoortho.com">care@zonoortho.com</a>
          <span>© 2026 Zonortho Healthcare · From pain to relief.</span>
        </div>
      </footer>
    </div>
  )
}

export default App
