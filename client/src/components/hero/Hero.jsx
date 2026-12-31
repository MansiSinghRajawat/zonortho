import clinicalProsthetics from '../../assets/clinical-prosthetics.jpg'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#f3efe4] pt-[106px] min-[781px]:pt-[118px]"
    >
      <div className="mx-auto grid min-h-[650px] w-[min(1180px,calc(100%-48px))] items-stretch min-[781px]:grid-cols-[0.92fr_1.08fr] max-[780px]:w-[calc(100%-32px)] max-[780px]:min-h-0 max-[780px]:grid-cols-1 max-[780px]:gap-8 max-[780px]:pb-10">
        <div className="flex flex-col justify-center pr-12 max-[980px]:pr-6 max-[780px]:pr-0">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#71806a]">
            Prosthetics · Orthotics · Mobility care
          </span>

          <h1 className="mt-5 max-w-[620px] font-serif text-[clamp(38px,6vw,82px)] leading-[0.98] tracking-[-0.045em] text-[#17372f]">
            A little more
            <span className="block italic text-[#728168]">ease.</span>
            A lot more life.
          </h1>

          <p className="mt-6 max-w-[520px] text-[16px] leading-[1.75] text-[#526158] max-[780px]:text-[15px]">
            Personalised prosthetic and orthotic care in Ratlam, designed around
            your comfort, confidence and everyday movement.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="https://wa.me/919424526821?text=Hello%20Zonortho%20Healthcare%2C%20I%20would%20like%20to%20book%20a%20consultation."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-[#17372f] px-6 py-4 text-[13px] font-bold text-[#fffdf7] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#2d5146]"
            >
              Book your first visit
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="#services"
              className="inline-flex items-center px-5 py-4 text-[13px] font-bold text-[#17372f] underline decoration-[#9aa18d] underline-offset-8 transition-colors hover:text-[#71806a]"
            >
              Explore our care
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#17372f]/12 pt-5 text-[12px] font-semibold text-[#526158]">
            <span>Clinic appointments</span>
            <span>Home-visit care</span>
            <span>Follow-up support</span>
          </div>
        </div>

        <div className="relative min-h-[650px] max-[780px]:min-h-[380px] max-[480px]:min-h-[320px]">
          <img
            src={clinicalProsthetics}
            alt="Specialist fitting a prosthetic limb for a patient"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#17372f]/10 via-transparent to-[#17372f]/5" />
          <div className="absolute bottom-6 left-6 max-w-[260px] bg-[#fffdf7]/95 px-5 py-4 shadow-[0_16px_40px_rgba(23,55,47,0.12)] backdrop-blur-sm max-[780px]:right-4 max-[780px]:bottom-4 max-[780px]:left-4 max-[780px]:max-w-none max-[480px]:px-4 max-[480px]:py-3">
            <p className="m-0 text-[10px] font-bold uppercase tracking-[0.16em] text-[#71806a]">
              One-to-one care
            </p>
            <p className="mt-2 m-0 font-serif text-[20px] leading-[1.25] text-[#17372f]">
              Your movement goals guide every fitting.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
