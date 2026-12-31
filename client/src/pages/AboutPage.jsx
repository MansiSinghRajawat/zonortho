import { useState } from 'react'
import aboutMainImg from '../assets/about-main-4k.jpg'
import aboutMissionImg from '../assets/about-mission-4k.jpg'
import aboutVisionImg from '../assets/about-vision-4k.jpg'
import CareJourney from '../components/about/CareJourney'

const SHELL =
  'mx-auto w-[min(1180px,calc(100%-48px))] max-[780px]:w-[calc(100%-32px)]'

export default function AboutPage({ onNavigate }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    message: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const text = [
      'Hello Zonortho Healthcare,',
      '',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Enquiry for: ${form.service}`,
      `Message: ${form.message || 'I would like to discuss a consultation.'}`,
    ].join('\n')

    window.open(
      `https://wa.me/919424526821?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <main className="overflow-hidden bg-[#fffdf7] pt-[82px] text-[#526158] max-[780px]:pt-[72px]">
      <section className="bg-[#f3efe4] py-16 sm:py-20 lg:py-24" aria-labelledby="about-title">
        <div className={`${SHELL} grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16`}>
          <div>
            <div className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#71806a]" aria-label="Breadcrumb">
              <a href="/" onClick={(event) => onNavigate?.(event, { isHome: true, scrollToTop: true })} className="hover:text-[#17372f]">
                Home
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#17372f]">About</span>
            </div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#71806a]">
              About Zonortho
            </span>
            <h1
              id="about-title"
              className="mt-5 max-w-[620px] font-serif text-[clamp(36px,6vw,78px)] leading-[0.98] tracking-[-0.045em] text-[#17372f]"
            >
              Mobility,
              <span className="block italic text-[#728168]">made personal.</span>
            </h1>
            <p className="mt-7 max-w-[540px] text-[16px] leading-[1.75]">
              We create prosthetic, orthotic and footcare solutions that help
              people move freely, feel comfortable and regain independence.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/products"
                onClick={(event) => onNavigate?.(event, { href: '/products', isRoute: true })}
                className="inline-flex items-center gap-3 bg-[#17372f] px-6 py-4 text-[13px] font-bold text-[#fffdf7]"
              >
                Explore services
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="tel:+919424526821"
                className="inline-flex items-center border-b border-[#17372f] px-2 py-4 text-[13px] font-bold text-[#17372f]"
              >
                Call the clinic
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[5/4] overflow-hidden bg-[#dfe4d7]">
              <img
                src={aboutMainImg}
                alt="A specialist fitting a patient with prosthetic mobility equipment"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute right-5 bottom-5 max-w-[230px] bg-[#fffdf7]/95 px-5 py-4 shadow-[0_16px_40px_rgba(23,55,47,0.12)] backdrop-blur-sm max-[780px]:right-3 max-[780px]:bottom-3 max-[480px]:left-3 max-[480px]:max-w-none max-[480px]:px-4 max-[480px]:py-3">
              <p className="m-0 text-[10px] font-bold uppercase tracking-[0.16em] text-[#71806a]">
                Zonortho care
              </p>
              <p className="mt-2 m-0 font-serif text-[20px] leading-[1.25] text-[#17372f]">
                Built for real life.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#17372f]/10 bg-[#fffdf7]" aria-label="Zonortho principles">
        <div className={`${SHELL} grid md:grid-cols-3`}>
          {[
            ['01', 'Personal care', 'Every solution starts with your needs.'],
            ['02', 'Precise fitting', 'Comfort and function, measured carefully.'],
            ['03', 'Long-term support', 'We stay with you beyond delivery.'],
          ].map(([number, title, copy], index) => (
            <div
              key={number}
              className={`grid grid-cols-[44px_1fr] gap-3 px-6 py-7 ${
                index > 0 ? 'border-t border-[#17372f]/10 md:border-t-0 md:border-l' : ''
              }`}
            >
              <span className="text-[11px] font-bold text-[#9a8660]">{number}</span>
              <div>
                <h2 className="m-0 font-serif text-[20px] text-[#17372f]">{title}</h2>
                <p className="mt-1 mb-0 text-[12.5px] leading-[1.55]">{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 sm:py-24 lg:py-28" aria-labelledby="story-title">
        <div className={`${SHELL} grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16`}>
          <div className="relative">
            <div className="aspect-[5/4] overflow-hidden bg-[#dfe4d7]">
              <img
                src={aboutMissionImg}
                alt="Prosthetic care supporting mobility and dignity"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute right-4 bottom-4 bg-[#17372f] px-5 py-4 text-[#fffdf7]">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#cbd5c5]">
                Care for life
              </span>
            </div>
          </div>

          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#71806a]">
              Who we are
            </span>
            <h2
              id="story-title"
              className="mt-5 max-w-[500px] font-serif text-[clamp(32px,4.5vw,58px)] leading-[1.04] tracking-[-0.035em] text-[#17372f]"
            >
              Care that helps you
              <span className="block italic text-[#728168]">get back to living.</span>
            </h2>
            <p className="mt-7 max-w-[520px] text-[16px] leading-[1.78]">
              Zonortho is a specialist prosthetics, orthotics and footcare clinic
              in Ratlam. We combine thoughtful assessment with modern technology
              and a personal approach that puts comfort first.
            </p>
            <p className="mt-5 border-l border-[#17372f]/25 pl-5 text-[15px] leading-[1.75]">
              From consultation to fitting and follow-up, every step is explained
              clearly and shaped around the life you want to live.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#17372f] py-20 text-[#dce4d7] max-[780px]:py-14" aria-label="Mission and vision">
        <div className={`${SHELL} grid gap-5 md:grid-cols-2`}>
          <article className="min-h-[260px] border border-white/12 p-6 sm:min-h-[330px] sm:p-10">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b9c5b2]">
              Our mission
            </span>
            <h2 className="mt-5 max-w-[420px] font-serif text-[clamp(28px,4vw,38px)] leading-[1.1] text-[#fffdf7]">
              Restore movement. Preserve dignity.
            </h2>
            <p className="mt-5 max-w-[460px] text-[15px] leading-[1.75]">
              To provide reliable, custom-fit mobility solutions that restore
              independence and make everyday movement more comfortable.
            </p>
          </article>

          <article className="relative min-h-[260px] overflow-hidden border border-white/12 sm:min-h-[330px]">
            <img
              src={aboutVisionImg}
              alt="Carbon-fiber prosthetic knee and precision components"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#17372f]/95 via-[#17372f]/75 to-[#17372f]/10" />
            <div className="relative z-10 max-w-[390px] p-6 sm:p-10">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#cbd5c5]">
                Our vision
              </span>
              <h2 className="mt-5 font-serif text-[clamp(28px,4vw,38px)] leading-[1.1] text-[#fffdf7]">
                A trusted standard for mobility care.
              </h2>
              <p className="mt-5 max-w-[360px] text-[15px] leading-[1.75]">
                Modern technology, honest guidance and dependable follow-up for
                every person and community we serve.
              </p>
            </div>
          </article>
        </div>
      </section>

      <CareJourney />

      <section className="py-20 max-[780px]:py-14" aria-labelledby="enquiry-title">
        <div className={`${SHELL}`}>
          <div className="grid overflow-hidden border border-[#17372f]/12 bg-[#f3efe4] lg:grid-cols-[0.72fr_1.28fr]">
            <div className="p-6 sm:p-10 lg:p-12">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#71806a]">
                Personal consultation
              </span>
              <h2
                id="enquiry-title"
                className="mt-5 max-w-[380px] font-serif text-[clamp(30px,4vw,52px)] leading-[1.04] text-[#17372f]"
              >
                Let&apos;s find the right solution for you.
              </h2>
              <p className="mt-5 max-w-[360px] text-[14.5px] leading-[1.75]">
                Share your requirement and our team will respond through WhatsApp.
              </p>
            </div>

            <form
              className="grid grid-cols-2 gap-4 bg-[#fffdf7] p-6 max-[780px]:grid-cols-1 sm:p-10"
              onSubmit={handleSubmit}
            >
              <label className="flex flex-col gap-2 text-[12px] font-bold text-[#526158]">
                Your name
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  placeholder="Enter your name"
                  className="h-12 border border-[#17372f]/15 bg-[#fffdf7] px-4 text-[14px] font-normal text-[#17372f] outline-none placeholder:text-[#526158]/55 focus:border-[#17372f] focus:ring-2 focus:ring-[#17372f]/10"
                />
              </label>
              <label className="flex flex-col gap-2 text-[12px] font-bold text-[#526158]">
                Phone number
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  pattern="[0-9+() -]{8,18}"
                  placeholder="+91 98765 43210"
                  className="h-12 border border-[#17372f]/15 bg-[#fffdf7] px-4 text-[14px] font-normal text-[#17372f] outline-none placeholder:text-[#526158]/55 focus:border-[#17372f] focus:ring-2 focus:ring-[#17372f]/10"
                />
              </label>
              <label className="col-span-2 flex flex-col gap-2 text-[12px] font-bold text-[#526158] max-[780px]:col-span-1">
                I am interested in
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                  className="h-12 border border-[#17372f]/15 bg-[#fffdf7] px-4 text-[14px] font-normal text-[#17372f] outline-none focus:border-[#17372f] focus:ring-2 focus:ring-[#17372f]/10"
                >
                  <option value="" disabled>Select a service</option>
                  <option value="Prosthetics">Prosthetics</option>
                  <option value="Orthotics">Orthotics</option>
                  <option value="Foot Care">Foot Care</option>
                  <option value="Silicone Cosmetic Restoration">Silicone Cosmetic Restoration</option>
                  <option value="Orthopedic Supports & Braces">Orthopedic Supports &amp; Braces</option>
                  <option value="Surgical & Orthopedic Products">Surgical &amp; Orthopedic Products</option>
                  <option value="Clinic or Home-Visit Consultation">Clinic or Home-Visit Consultation</option>
                  <option value="Other Enquiry">Other Enquiry</option>
                </select>
              </label>
              <label className="col-span-2 flex flex-col gap-2 text-[12px] font-bold text-[#526158] max-[780px]:col-span-1">
                Your message
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Tell us how we can help..."
                  className="resize-none border border-[#17372f]/15 bg-[#fffdf7] px-4 py-3 text-[14px] font-normal text-[#17372f] outline-none placeholder:text-[#526158]/55 focus:border-[#17372f] focus:ring-2 focus:ring-[#17372f]/10"
                />
              </label>
              <div className="col-span-2 flex items-center justify-between gap-4 max-[780px]:col-span-1 max-[480px]:items-stretch max-[480px]:flex-col">
                <p className="m-0 text-[11.5px]">Your details will open in WhatsApp.</p>
                <button
                  type="submit"
                  className="bg-[#17372f] px-7 py-4 text-[13px] font-bold text-white transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-[#2d5146]"
                >
                  Send on WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="pb-20 max-[780px]:pb-14" aria-labelledby="location-title">
        <div className={`${SHELL} grid overflow-hidden border border-[#17372f]/12 lg:grid-cols-[1.55fr_0.75fr]`}>
          <div className="relative min-h-[460px] max-[780px]:min-h-[340px]">
            <iframe
              title="Zonortho Healthcare location"
              src="https://www.google.com/maps?q=23.4558056,75.0656944&z=17&output=embed"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <aside className="flex flex-col justify-center bg-[#f3efe4] px-6 py-8 sm:px-8 sm:py-10">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#71806a]">
              Visit the clinic
            </span>
            <h2
              id="location-title"
              className="mt-4 font-serif text-[34px] leading-[1.1] text-[#17372f]"
            >
              Always here to welcome you.
            </h2>
            <a href="tel:+919424526821" className="mt-7 text-[17px] font-bold text-[#17372f]">
              +91 9424526821
            </a>
            <a
              href="https://maps.app.goo.gl/xhU9afQMtLZ6JBbQ9"
              target="_blank"
              rel="noreferrer"
              className="mt-6 border-t border-[#17372f]/12 pt-5 text-[13.5px] leading-[1.65]"
            >
              Station Road, Namli
              <br />
              Ratlam (M.P.) 457222
            </a>
            <a
              href="mailto:zonorthohealthcare@gmail.com"
              className="mt-5 break-all border-t border-[#17372f]/12 pt-5 text-[13px]"
            >
              zonorthohealthcare@gmail.com
            </a>
          </aside>
        </div>
      </section>
    </main>
  )
}
