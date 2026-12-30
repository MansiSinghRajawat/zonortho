import zonorthoMark from '../../assets/zonortho-mark.png'
import SocialIcons from './SocialIcons'

const WA_CONSULT_URL =
  'https://wa.me/919424526821?text=Hello%20Zonortho%20Healthcare%2C%20I%20would%20like%20to%20book%20a%20consultation.'
const WA_CONTACT_URL =
  'https://wa.me/919424526821?text=Hello%20Zonortho%20Healthcare%2C%20I%20would%20like%20to%20get%20in%20touch.'
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Rajawat+bhawan+Station+Road+Namli+Ratlam+Madhya+Pradesh+457222'

const COL_HEADING = 'mb-3.5 text-[12.5px] font-semibold tracking-[0.06em] text-white'
const COL_LINK =
  'inline-block text-[13.5px] leading-[1.6] text-[rgba(210,224,252,0.64)] transition-colors duration-150 hover:text-white'

export default function Footer({ onHomeClick, onAboutClick, onNavigate }) {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[rgba(120,165,255,0.22)] bg-[radial-gradient(circle_at_50%_0%,#0d1c66_0%,#05081a_52%,#03040a_92%)] text-[rgba(220,232,255,0.72)]"
    >
      {/* Subtle cosmic blue top horizon glow matching Hero */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[220px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,120,255,0.34)_0%,rgba(28,62,235,0.12)_42%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-px w-[min(680px,80%)] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(155,195,255,0.75),transparent)]"
        aria-hidden="true"
      />

      {/* Compact Editorial Headline & CTA */}
      <div className="relative z-10 mx-auto max-w-[1240px] px-5 pt-12 pb-2 text-center sm:px-6 sm:pt-14 lg:px-8">
        <h2 className="mx-auto max-w-2xl text-[clamp(22px,3vw,34px)] font-bold leading-[1.18] tracking-[-0.025em] text-white">
          Restoring mobility, dignity, and independence every day
        </h2>

        <p className="mx-auto mt-2.5 max-w-lg text-[14px] leading-relaxed text-[rgba(214,226,252,0.68)]">
          Personalised prosthetics, orthotics, diabetic footcare, and silicone
          restoration — clinic &amp; home-visit care from Ratlam.
        </p>

        <div className="mt-5 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
          <a
            href={WA_CONSULT_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-[13px] font-bold text-[#070a18] shadow-[0_8px_28px_rgba(78,130,255,0.28)] transition-[transform,background-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:bg-[#eef3ff] hover:shadow-[0_12px_34px_rgba(78,130,255,0.42)] sm:w-auto"
          >
            <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" className="text-[#16a34a]" aria-hidden="true">
              <path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.97-1.53A9.94 9.94 0 1 0 12.04 2zm5.8 14.07c-.24.68-1.4 1.3-1.93 1.37-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.59-.36.79-.36.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.82 2.02.89 2.17.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
            </svg>
            <span>Book Consultation</span>
          </a>
          <a
            href="tel:+919424526821"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[rgba(140,175,255,0.26)] bg-white/[0.04] px-5 py-2.5 text-[13px] font-semibold text-white/90 backdrop-blur-sm transition-colors duration-150 hover:border-[rgba(160,195,255,0.5)] hover:bg-white/[0.1] hover:text-white sm:w-auto"
          >
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#63a3ff]" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>+91 9424526821</span>
          </a>
        </div>
      </div>

      {/* Giant Cosmic Faded Watermark Wordmark */}
      <div
        className="pointer-events-none relative z-0 flex w-full select-none items-center justify-center overflow-hidden py-1 sm:py-2"
        aria-hidden="true"
      >
        <span className="whitespace-nowrap bg-[linear-gradient(180deg,rgba(220,234,255,0.16)_0%,rgba(99,163,255,0.06)_62%,rgba(34,85,255,0)_100%)] bg-clip-text font-sans text-[clamp(2.8rem,15vw,12rem)] font-extrabold leading-[0.88] tracking-[0.06em] text-transparent">
          ZONORTHO
        </span>
      </div>

      {/* Clean Balanced 4-Column Footer Grid */}
      <div className="relative z-10 mx-auto max-w-[1240px] px-5 pt-2 pb-9 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4 lg:pr-6">
            <a
              href="#top"
              className="inline-flex items-center transition-opacity hover:opacity-90"
              aria-label="Zonortho Healthcare"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              <img
                src={zonorthoMark}
                alt=""
                className="block h-[42px] w-auto shrink-0 [filter:drop-shadow(0_0_10px_rgba(30,116,255,0.3))]"
                aria-hidden="true"
              />
              <span className="mt-0.5 -ml-[11px] flex flex-col items-start">
                <span className="inline-flex items-start leading-none">
                  <span className="font-sans text-[17px] font-extrabold leading-[0.96] tracking-[0.02em] text-[#287cff]">
                    ZONORTHO
                  </span>
                  <sup className="-mt-px ml-px font-sans text-[6px] font-bold leading-none text-[#287cff]">
                    TM
                  </sup>
                </span>
                <span
                  className="mt-[2px] block h-[1.5px] w-[calc(100%-10px)] bg-white/90"
                  aria-hidden="true"
                />
                <span className="mt-[2.5px] mr-1.5 self-center whitespace-nowrap font-sans text-[6.5px] font-semibold uppercase leading-none tracking-[0.14em] text-[#63a3ff]">
                  FROM PAIN TO RELIEF
                </span>
              </span>
            </a>

            <p className="mt-3.5 max-w-xs text-[13.5px] leading-[1.68] text-[rgba(210,224,252,0.58)]">
              Custom prosthetics, orthotics, diabetic footcare, and silicone
              restoration built for lasting comfort.
            </p>

            <div className="mt-4">
              <SocialIcons inFooter />
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className={COL_HEADING}>Services</h3>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              <li>
                <a
                  href="/services/prosthetics"
                  onClick={(e) => onNavigate?.(e, { href: '/services/prosthetics', isRoute: true })}
                  className={COL_LINK}
                >
                  Prosthetics
                </a>
              </li>
              <li>
                <a
                  href="/services/orthotics"
                  onClick={(e) => onNavigate?.(e, { href: '/services/orthotics', isRoute: true })}
                  className={COL_LINK}
                >
                  Orthotics
                </a>
              </li>
              <li>
                <a
                  href="/services/foot-care"
                  onClick={(e) => onNavigate?.(e, { href: '/services/foot-care', isRoute: true })}
                  className={COL_LINK}
                >
                  Foot Care
                </a>
              </li>
              <li>
                <a
                  href="/services/silicone-restoration"
                  onClick={(e) => onNavigate?.(e, { href: '/services/silicone-restoration', isRoute: true })}
                  className={COL_LINK}
                >
                  Silicone Restoration
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className={COL_HEADING}>Company</h3>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              <li><a href="#home" onClick={onHomeClick} className={COL_LINK}>Home</a></li>
              <li><a href="/about" onClick={onAboutClick} className={COL_LINK}>About Us</a></li>
              <li>
                <a
                  href="/products"
                  onClick={(e) => onNavigate?.(e, { href: '/products', isRoute: true })}
                  className={COL_LINK}
                >
                  All Products
                </a>
              </li>
              <li>
                <a
                  href={WA_CONTACT_URL}
                  target="_blank"
                  rel="noreferrer"
                  className={COL_LINK}
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-4">
            <h3 className={COL_HEADING}>Contact</h3>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              <li>
                <a
                  href="tel:+919424526821"
                  className="inline-block text-[14px] font-semibold leading-[1.6] text-white transition-colors duration-150 hover:text-[#7eb6ff]"
                >
                  +91 9424526821
                </a>
              </li>
              <li>
                <a
                  href="mailto:zonorthohealthcare@gmail.com"
                  className={`${COL_LINK} break-all sm:whitespace-nowrap`}
                >
                  zonorthohealthcare@gmail.com
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex flex-col text-[13px] leading-[1.6] text-[rgba(200,216,248,0.56)] transition-colors hover:text-white"
                >
                  <span>Station Road, Namli, Ratlam (M.P.) 457222</span>
                  <span className="mt-1 inline-flex items-center gap-1 text-[12px] font-medium text-[#63a3ff] transition-colors group-hover:text-white">
                    Open in Google Maps
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Minimal Legal Row */}
        <div className="mt-9 flex flex-col items-start justify-between gap-3 border-t border-[rgba(130,168,255,0.14)] pt-5 text-[12.5px] text-[rgba(200,216,248,0.5)] sm:flex-row sm:items-center">
          <p className="m-0">
            © 2026{' '}
            <span className="font-semibold text-white">Zonortho Healthcare</span>
            {' · '}From pain to relief · All rights reserved
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex cursor-pointer items-center gap-1 font-medium text-[rgba(215,228,255,0.68)] transition-colors hover:text-white"
          >
            <span>Back to top</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
