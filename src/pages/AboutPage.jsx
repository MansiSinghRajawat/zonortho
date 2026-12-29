import { useState } from 'react'
import aboutMainImg from '../assets/about-main-4k.jpg'
import aboutMissionImg from '../assets/about-mission-4k.jpg'
import aboutVisionImg from '../assets/about-vision-4k.jpg'

const SHELL = 'mx-auto w-[min(1180px,calc(100%-48px))] max-[780px]:w-[calc(100%-32px)]'

const CARE_STEPS = [
  {
    number: '01',
    title: 'Assessment',
    copy: 'We listen, measure, and understand your movement, lifestyle, and goals.',
  },
  {
    number: '02',
    title: 'Design',
    copy: 'Your solution is planned around comfort, function, anatomy, and confidence.',
  },
  {
    number: '03',
    title: 'Fitting',
    copy: 'We refine every detail until the fit feels secure and movement feels natural.',
  },
  {
    number: '04',
    title: 'Follow-up',
    copy: 'Long-term support, adjustment, and guidance keep you moving comfortably.',
  },
]

export default function AboutPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    message: '',
  })

  const handleFormChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleEnquirySubmit = (event) => {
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
    <main className="overflow-hidden bg-[#f7f8fa] pt-[84px] text-slate-700 max-[780px]:pt-[66px]">
      {/* Hero */}
      <section className="relative pb-0" aria-labelledby="about-title">
        <div className="pointer-events-none absolute top-0 right-0 h-[420px] w-[42%] bg-[linear-gradient(135deg,transparent,#edf3ff)]" aria-hidden="true" />
        <div className={`${SHELL} relative grid grid-cols-[0.92fr_1.08fr] items-center gap-12 py-[72px] max-[980px]:grid-cols-1 max-[780px]:gap-8 max-[780px]:py-12`}>
          <div className="relative z-10">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[#1d5fd6]" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#1d5fd6]">
                About Zonortho
              </span>
            </div>
            <h1
              id="about-title"
              className="m-0 max-w-[620px] text-[clamp(48px,6vw,78px)] font-bold leading-[0.98] tracking-[-0.055em] text-[#111827]"
            >
              Mobility,
              <br />
              <span className="text-[#1d5fd6]">made personal.</span>
            </h1>
            <p className="mt-7 max-w-[560px] text-[17px] leading-[1.75] text-slate-600">
              We design prosthetic, orthotic, and footcare solutions that help
              people move freely, feel comfortable, and regain independence.
            </p>
            <div className="mt-8 flex items-center gap-4 max-[480px]:items-stretch max-[480px]:flex-col">
              <a
                href="/#services"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#111827] px-7 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-[#1d5fd6]"
              >
                Explore services
              </a>
              <a
                href="tel:+919424526821"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-slate-300 px-6 text-[13px] font-semibold text-slate-700 transition-colors hover:border-[#1d5fd6] hover:text-[#1d5fd6]"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Call clinic
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[660px]">
            <div className="absolute -left-7 -top-7 h-[78%] w-[78%] rounded-[36px] border border-[#dbe5f7]" aria-hidden="true" />
            <div className="relative ml-auto aspect-[4/3.7] overflow-hidden rounded-[32px] bg-[#dce4ef] [box-shadow:0_28px_70px_rgba(15,23,42,0.16)] max-[780px]:aspect-[4/3.2]">
              <img
                src={aboutMainImg}
                alt="A specialist fitting a patient with prosthetic mobility equipment"
                className="h-full w-full object-cover object-[50%_55%]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(15,23,42,0.46))]" aria-hidden="true" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-white/70">Zonortho Care</span>
                  <strong className="mt-1 block text-[20px]">Built for real life</strong>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/50 bg-white/12 backdrop-blur-md">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values strip */}
      <section className="border-y border-slate-200 bg-white" aria-label="Zonortho principles">
        <div className={`${SHELL} grid grid-cols-3 divide-x divide-slate-200 max-[780px]:grid-cols-1 max-[780px]:divide-x-0 max-[780px]:divide-y`}>
          {[
            ['01', 'Personal care', 'Every solution starts with your needs.'],
            ['02', 'Precise fitting', 'Comfort and function, measured carefully.'],
            ['03', 'Long-term support', 'We stay with you beyond delivery.'],
          ].map(([number, title, copy]) => (
            <div key={number} className="grid grid-cols-[44px_1fr] gap-3 px-6 py-7 max-[980px]:px-4 max-[780px]:px-2">
              <span className="font-mono text-[11px] font-bold text-[#1d5fd6]">{number}</span>
              <div>
                <h2 className="m-0 text-[15px] font-bold text-[#111827]">{title}</h2>
                <p className="mt-1 mb-0 text-[12.5px] leading-[1.55] text-slate-500">{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="py-20 max-[780px]:py-14" aria-labelledby="story-title">
        <div className={`${SHELL} grid grid-cols-[1.05fr_0.95fr] items-center gap-16 max-[980px]:grid-cols-1 max-[980px]:gap-9`}>
          <div className="relative">
            <div className="aspect-[5/3.8] overflow-hidden rounded-[28px] bg-slate-200 [box-shadow:0_24px_60px_rgba(15,23,42,0.12)]">
              <img src={aboutMissionImg} alt="Prosthetic care supporting mobility and dignity" className="h-full w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 right-[-18px] grid h-[126px] w-[126px] place-items-center rounded-full border-[10px] border-[#f7f8fa] bg-[#111827] text-center text-white [box-shadow:0_16px_38px_rgba(15,23,42,0.18)] max-[780px]:right-[-4px] max-[780px]:h-[108px] max-[780px]:w-[108px]">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/62">
                Care
                <br />
                <strong className="mt-1 block text-[18px] tracking-normal text-white">for life</strong>
              </span>
            </div>
          </div>

          <div className="mx-auto max-w-[510px] max-[980px]:max-w-none">
            <span className="mb-5 block text-[11px] font-bold uppercase tracking-[0.22em] text-[#1d5fd6]">
              Who we are
            </span>
            <h2
              id="story-title"
              className="m-0 max-w-[480px] text-[clamp(38px,4vw,54px)] font-bold leading-[1.02] tracking-[-0.045em] text-[#111827]"
            >
              Care that helps you
              <br className="max-[620px]:hidden" /> get back to living.
            </h2>
            <div className="mt-7 border-l-2 border-[#dbe7fa] pl-5">
              <p className="m-0 max-w-[470px] text-[16px] leading-[1.78] text-slate-600">
                Zonortho is a specialist prosthetics, orthotics, and footcare
                clinic in Ratlam. We combine thoughtful assessment with modern
                technology and a personal approach that puts comfort first.
              </p>
            </div>
            <div className="mt-5 flex items-start gap-3">
              <span className="mt-[9px] h-[2px] w-7 shrink-0 bg-[#1d5fd6]" aria-hidden="true" />
              <p className="m-0 max-w-[430px] text-[15px] leading-[1.75] text-slate-500">
                From consultation to fitting and follow-up, every step is
                explained clearly and shaped around the life you want to live.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="bg-[#111827] py-20 text-white max-[780px]:py-14" aria-label="Mission and vision">
        <div className={`${SHELL} grid grid-cols-2 gap-5 max-[780px]:grid-cols-1`}>
          <article className="group relative min-h-[330px] overflow-hidden rounded-[24px] border border-white/10 bg-[#17233a] p-9 max-[780px]:min-h-[300px] max-[780px]:p-7">
            <div className="absolute top-0 right-0 h-28 w-28 rounded-bl-full bg-[#1d5fd6]/20 transition-transform duration-500 group-hover:scale-125" aria-hidden="true" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#71a7ff]">Our mission</span>
            <h2 className="mt-5 max-w-[420px] text-[32px] font-bold leading-[1.15] tracking-[-0.03em]">
              Restore movement. Preserve dignity.
            </h2>
            <p className="mt-5 max-w-[460px] text-[15px] leading-[1.75] text-white/68">
              To provide reliable, custom-fit mobility solutions that restore
              independence and make everyday movement more comfortable.
            </p>
          </article>

          <article className="group relative min-h-[330px] overflow-hidden rounded-[24px] border border-white/10 p-9 max-[780px]:min-h-[300px] max-[780px]:p-7">
            <img
              src={aboutVisionImg}
              alt="A patient gaining confidence through prosthetic mobility"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,13,28,0.94)_0%,rgba(8,13,28,0.68)_70%,rgba(8,13,28,0.28)_100%)]" aria-hidden="true" />
            <div className="relative z-10">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9bc2ff]">Our vision</span>
              <h2 className="mt-5 max-w-[420px] text-[32px] font-bold leading-[1.15] tracking-[-0.03em]">
                Become a trusted standard for mobility care.
              </h2>
              <p className="mt-5 max-w-[430px] text-[15px] leading-[1.75] text-white/72">
                To bring modern technology, honest guidance, and lasting support
                to every patient and community we serve.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Care process */}
      <section className="py-20 max-[780px]:py-14" aria-labelledby="process-title">
        <div className={SHELL}>
          <div className="mb-12 flex items-end justify-between gap-8 max-[780px]:mb-8 max-[780px]:items-start max-[780px]:flex-col">
            <div>
              <span className="mb-4 block text-[11px] font-bold uppercase tracking-[0.18em] text-[#1d5fd6]">
                Your journey
              </span>
              <h2 id="process-title" className="m-0 max-w-[700px] text-[clamp(34px,4vw,50px)] font-bold leading-[1.08] tracking-[-0.04em] text-[#111827]">
                Simple care. Carefully delivered.
              </h2>
            </div>
            <p className="mb-1 max-w-[330px] text-[14px] leading-[1.7] text-slate-500">
              One continuous process, from first conversation to confident movement.
            </p>
          </div>

          <ol className="grid grid-cols-4 border-t border-slate-300 max-[980px]:grid-cols-2 max-[780px]:grid-cols-1">
            {CARE_STEPS.map((step, index) => (
              <li
                key={step.number}
                className={`relative px-6 pt-8 pb-4 max-[980px]:pb-8 max-[780px]:px-1 ${
                  index < CARE_STEPS.length - 1 ? 'border-r border-slate-200 max-[980px]:even:border-r-0 max-[780px]:border-r-0' : ''
                }`}
              >
                <span className="absolute -top-[7px] left-6 h-[13px] w-[13px] rounded-full border-[3px] border-[#f7f8fa] bg-[#1d5fd6] ring-1 ring-[#1d5fd6] max-[780px]:left-1" aria-hidden="true" />
                <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#1d5fd6]">
                  {step.number}
                </span>
                <h3 className="mt-4 mb-3 text-[21px] font-bold text-[#111827]">{step.title}</h3>
                <p className="mb-0 max-w-[230px] text-[13.5px] leading-[1.72] text-slate-500">{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Enquiry form */}
      <section className="pb-20 max-[780px]:pb-14" aria-labelledby="enquiry-title">
        <div className={`${SHELL} overflow-hidden rounded-[28px] bg-[#111827] text-white [box-shadow:0_24px_60px_rgba(15,23,42,0.16)] max-[780px]:rounded-[20px]`}>
          <div className="grid grid-cols-[0.72fr_1.28fr] max-[980px]:grid-cols-1">
            <div className="relative overflow-hidden px-10 py-12 max-[780px]:px-6 max-[780px]:py-9">
              <div
                className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full border border-[#77a7ff]/20"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-12 -bottom-12 h-48 w-48 rounded-full border border-[#77a7ff]/25"
                aria-hidden="true"
              />
              <span className="mb-4 block text-[11px] font-bold uppercase tracking-[0.18em] text-[#77a7ff]">
                Personal consultation
              </span>
              <h2
                id="enquiry-title"
                className="m-0 max-w-[360px] text-[clamp(34px,4vw,48px)] font-bold leading-[1.05] tracking-[-0.04em]"
              >
                Let&apos;s find the right solution for you.
              </h2>
              <p className="mt-5 max-w-[360px] text-[14.5px] leading-[1.75] text-white/62">
                Share your requirement and our team will respond through WhatsApp.
              </p>
              <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-[#77a7ff]">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3.5 2" />
                  </svg>
                </span>
                <span className="text-[13px] text-white/68">Quick response during clinic hours</span>
              </div>
            </div>

            <form
              className="grid grid-cols-2 gap-4 rounded-tl-[28px] bg-white p-8 text-slate-700 max-[980px]:rounded-tl-none max-[780px]:grid-cols-1 max-[780px]:p-6"
              onSubmit={handleEnquirySubmit}
            >
              <label className="flex flex-col gap-2 text-[12px] font-bold uppercase tracking-[0.08em] text-slate-600">
                Your name
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleFormChange}
                  required
                  autoComplete="name"
                  placeholder="Enter your name"
                  className="h-12 rounded-[10px] border border-slate-200 bg-[#f8fafc] px-4 text-[14px] font-normal normal-case tracking-normal text-slate-800 outline-none transition-[border-color,box-shadow,background] placeholder:text-slate-400 focus:border-[#1d5fd6] focus:bg-white focus:[box-shadow:0_0_0_3px_rgba(29,95,214,0.10)]"
                />
              </label>

              <label className="flex flex-col gap-2 text-[12px] font-bold uppercase tracking-[0.08em] text-slate-600">
                Phone number
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleFormChange}
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  pattern="[0-9+() -]{8,18}"
                  placeholder="+91 98765 43210"
                  className="h-12 rounded-[10px] border border-slate-200 bg-[#f8fafc] px-4 text-[14px] font-normal normal-case tracking-normal text-slate-800 outline-none transition-[border-color,box-shadow,background] placeholder:text-slate-400 focus:border-[#1d5fd6] focus:bg-white focus:[box-shadow:0_0_0_3px_rgba(29,95,214,0.10)]"
                />
              </label>

              <label className="col-span-2 flex flex-col gap-2 text-[12px] font-bold uppercase tracking-[0.08em] text-slate-600 max-[780px]:col-span-1">
                I am interested in
                <select
                  name="service"
                  value={form.service}
                  onChange={handleFormChange}
                  required
                  className="h-12 rounded-[10px] border border-slate-200 bg-[#f8fafc] px-4 text-[14px] font-normal normal-case tracking-normal text-slate-800 outline-none transition-[border-color,box-shadow,background] focus:border-[#1d5fd6] focus:bg-white focus:[box-shadow:0_0_0_3px_rgba(29,95,214,0.10)]"
                >
                  <option value="" disabled>Select a service</option>
                  <option value="Prosthetics">Prosthetics</option>
                  <option value="Orthotics">Orthotics</option>
                  <option value="Foot Care">Foot Care</option>
                  <option value="Surgical & Orthopedic Products">Surgical &amp; Orthopedic Products</option>
                  <option value="Clinic or Home-Visit Consultation">Clinic or Home-Visit Consultation</option>
                  <option value="Other Enquiry">Other Enquiry</option>
                </select>
              </label>

              <label className="col-span-2 flex flex-col gap-2 text-[12px] font-bold uppercase tracking-[0.08em] text-slate-600 max-[780px]:col-span-1">
                Your message
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleFormChange}
                  rows="4"
                  placeholder="Tell us how we can help..."
                  className="resize-none rounded-[10px] border border-slate-200 bg-[#f8fafc] px-4 py-3 text-[14px] font-normal normal-case tracking-normal text-slate-800 outline-none transition-[border-color,box-shadow,background] placeholder:text-slate-400 focus:border-[#1d5fd6] focus:bg-white focus:[box-shadow:0_0_0_3px_rgba(29,95,214,0.10)]"
                />
              </label>

              <div className="col-span-2 flex items-center justify-between gap-4 max-[780px]:col-span-1 max-[480px]:items-stretch max-[480px]:flex-col">
                <p className="m-0 text-[11.5px] leading-[1.55] text-slate-400">
                  Your details will open in WhatsApp.
                </p>
                <button
                  type="submit"
                  className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#25d366] px-7 text-[13px] font-bold text-white [box-shadow:0_10px_24px_rgba(37,211,102,0.22)] transition-[transform,box-shadow,background] hover:-translate-y-0.5 hover:bg-[#20bd5a] hover:[box-shadow:0_14px_30px_rgba(37,211,102,0.32)]"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.97-1.53A9.94 9.94 0 1 0 12.04 2zm5.8 14.07c-.24.68-1.4 1.3-1.93 1.37-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.59-.36.79-.36.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.82 2.02.89 2.17.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
                  </svg>
                  Send on WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="pb-20 max-[780px]:pb-14" aria-labelledby="location-title">
        <div className={`${SHELL}`}>
          <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white [box-shadow:0_24px_60px_rgba(15,23,42,0.1)] max-[780px]:rounded-[20px]">
            <div className="grid grid-cols-[1.55fr_0.75fr] max-[980px]:grid-cols-1">
              <div className="relative min-h-[500px] overflow-hidden max-[780px]:min-h-[360px]">
                <iframe
                  title="Zonortho Healthcare location"
                  src="https://www.google.com/maps?q=23.4558056,75.0656944&z=17&output=embed"
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <aside className="flex flex-col justify-center px-10 py-12 max-[980px]:px-8 max-[780px]:px-6 max-[780px]:py-8">
                <span className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#1d5fd6]">
                  Visit the clinic
                </span>
                <h2 id="location-title" className="m-0 text-[34px] font-bold leading-[1.1] tracking-[-0.035em] text-[#111827] max-[780px]:text-[28px]">
                  Always here to welcome you.
                </h2>

                <a href="tel:+919424526821" className="mt-7 flex items-center gap-3 text-[17px] font-bold text-[#111827] transition-colors hover:text-[#1d5fd6]">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[#eef4ff] text-[#1d5fd6]">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  +91 9424526821
                </a>

                <div className="mt-6 border-t border-slate-200 pt-6">
                  <a
                    href="https://maps.app.goo.gl/xhU9afQMtLZ6JBbQ9"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start gap-3 text-[13.5px] leading-[1.65] text-slate-600 transition-colors hover:text-[#1d5fd6]"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#eef4ff] text-[#1d5fd6]">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                    </span>
                    <span>
                      Station Road, Namli<br />
                      Ratlam (M.P.) 457222
                      <strong className="mt-1 block text-[12px] text-[#1d5fd6]">Open in Google Maps →</strong>
                    </span>
                  </a>
                </div>

                <a
                  href="mailto:zonorthohealthcare@gmail.com"
                  className="mt-5 flex items-center gap-3 border-t border-slate-200 pt-5 text-[13px] text-slate-600 transition-colors hover:text-[#1d5fd6]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#eef4ff] text-[#1d5fd6]">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </span>
                  <span className="break-all">zonorthohealthcare@gmail.com</span>
                </a>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
