export default function Footer({ onHomeClick, onAboutClick, onNavigate }) {
  return (
    <footer id="contact" className="bg-[#17372f] text-[#dce4d7]">
      <div className="mx-auto w-[min(1180px,calc(100%-48px))] py-16 max-[780px]:w-[calc(100%-32px)] max-[780px]:py-12">
        <div className="grid gap-10 border-b border-white/12 pb-12 lg:grid-cols-[1.25fr_0.75fr_0.75fr]">
          <div>
            <p className="m-0 text-[11px] font-bold uppercase tracking-[0.18em] text-[#b9c5b2]">
              Zonortho Healthcare
            </p>
            <h2 className="mt-5 max-w-[620px] font-serif text-[clamp(32px,5vw,60px)] leading-[1.04] tracking-[-0.035em] text-[#fffdf7]">
              Move with ease.
              <span className="block italic text-[#b9c5b2]">Live with confidence.</span>
            </h2>
            <a
              href="https://wa.me/919424526821?text=Hello%20Zonortho%20Healthcare%2C%20I%20would%20like%20to%20book%20a%20consultation."
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-3 bg-[#fffdf7] px-6 py-4 text-[12.5px] font-bold text-[#17372f]"
            >
              Book a consultation
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#b9c5b2]">
              Explore
            </h3>
            <ul className="mt-5 list-none space-y-3 p-0 text-[13.5px]">
              <li><a href="#home" onClick={onHomeClick} className="hover:text-white">Home</a></li>
              <li><a href="/about" onClick={onAboutClick} className="hover:text-white">About us</a></li>
              <li>
                <a
                  href="/products"
                  onClick={(event) => onNavigate?.(event, { href: '/products', isRoute: true })}
                  className="hover:text-white"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(event) => onNavigate?.(event, { href: '#faq' })}
                  className="hover:text-white"
                >
                  Questions
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#b9c5b2]">
              Visit
            </h3>
            <address className="mt-5 text-[13.5px] not-italic leading-[1.75] text-[#dce4d7]">
              Rajawat Bhawan, Station Road<br />
              Namli, Ratlam<br />
              Madhya Pradesh 457222
            </address>
            <a
              href="tel:+919424526821"
              className="mt-5 inline-block text-[13.5px] font-bold text-[#fffdf7]"
            >
              +91 9424526821
            </a>
            <a
              href="tel:+917240808250"
              className="mt-2 block text-[13.5px] font-bold text-[#fffdf7]"
            >
              +91 724 080 8250
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-6 text-[11.5px] text-[#aebdad] sm:flex-row">
          <span>© 2027 Zonortho Healthcare</span>
          <span>Prosthetics · Orthotics · Footcare · Silicone Restoration · Supports</span>
        </div>
      </div>
    </footer>
  )
}
