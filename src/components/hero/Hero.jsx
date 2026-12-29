import EclipseArcCanvas from '../EclipseArcCanvas'
import { ZonoHeroLogo } from '../ZonoLogo'

const SHELL = 'mx-auto w-[min(1180px,calc(100%-48px))] max-[780px]:w-[calc(100%-32px)]'

export default function Hero({ replayKey, onReplayLogo, onReplayIntro }) {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_0%,#0d1c66_0%,#05081a_46%,#03040a_80%)] pt-[132px] pb-[80px] max-[780px]:pt-[104px] max-[780px]:pb-[72px]">
      <div
        className="pointer-events-none absolute -top-[78vh] left-1/2 z-0 h-[122vmax] w-[138vmax] rounded-full bg-[radial-gradient(circle_at_50%_82%,rgba(30,86,255,0.36)_0%,rgba(28,62,235,0.14)_24%,transparent_52%)] blur-[46px] [transform:translateX(-50%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-[86vh] left-1/2 z-0 h-[130vmax] w-[130vmax] rounded-full border-2 border-[rgba(185,212,255,0.9)] bg-[radial-gradient(circle_at_50%_96%,rgba(22,68,255,0.48)_0%,rgba(6,12,46,0.88)_18%,rgba(3,4,12,0.98)_42%)] [animation:arcBreathe_7s_ease-in-out_infinite] [box-shadow:0_0_28px_rgba(78,130,255,0.95),0_0_90px_rgba(34,85,255,0.85),inset_0_0_60px_rgba(78,130,255,0.55)] [transform:translateX(-50%)] motion-reduce:animate-none"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-[6vh] right-[22vw] z-[1] h-[220px] w-[340px] rounded-full bg-[radial-gradient(ellipse_at_50%_50%,rgba(165,206,255,0.28)_0%,rgba(48,102,255,0.16)_42%,transparent_72%)] blur-[28px] [animation:innerFlare_6s_ease-in-out_infinite] [transform:rotate(-16deg)] max-[780px]:right-[12vw] max-[780px]:h-[190px] max-[780px]:w-[120px] motion-reduce:animate-none"
        aria-hidden="true"
      />
      <EclipseArcCanvas />

      <div className={`${SHELL} relative z-[3] mt-[6vh] flex flex-col items-center text-center`}>
        <ZonoHeroLogo replayKey={replayKey} onReplay={onReplayLogo} />

        <div className="mt-5 flex w-full items-center gap-5 px-1 max-[780px]:mt-3.5 max-[780px]:gap-3">
          <span
            className="h-px flex-1 bg-gradient-to-r from-transparent via-[rgba(140,185,255,0.38)] to-[rgba(220,234,255,0.82)]"
            aria-hidden="true"
          />
          <span className="shrink-0 pl-[0.58em] font-wide text-[clamp(10.5px,1.45vw,19px)] font-normal uppercase leading-none tracking-[0.58em] text-white/95 [text-shadow:0_0_16px_rgba(108,160,255,0.72),0_0_34px_rgba(34,85,255,0.45)] max-[780px]:pl-[0.28em] max-[780px]:tracking-[0.28em]">
            HEALTHCARE
          </span>
          <span
            className="h-px flex-1 bg-gradient-to-l from-transparent via-[rgba(140,185,255,0.38)] to-[rgba(220,234,255,0.82)]"
            aria-hidden="true"
          />
        </div>

        <p className="mt-8 mb-[30px] text-[clamp(12px,1.25vw,15px)] font-medium uppercase tracking-[0.26em] text-[rgba(218,230,255,0.72)] max-[780px]:mt-6 max-[780px]:mb-6 max-[780px]:tracking-[0.18em]">
          MOBILITY THAT SIMPLY WORKS
        </p>

        <div className="flex flex-col items-center gap-[14px]">
          <a
            href="https://wa.me/919424526821?text=Hello%20Zonortho%20Healthcare%2C%20I%20would%20like%20to%20book%20a%20consultation."
            target="_blank"
            rel="noreferrer"
            className="inline-flex cursor-pointer items-center justify-center rounded-full border-0 bg-white px-[34px] py-[15px] text-[14px] font-bold text-[#070a18] [box-shadow:0_8px_28px_rgba(78,130,255,0.24)] [transition:transform_0.18s_ease,box-shadow_0.18s_ease,background_0.18s_ease] hover:-translate-y-0.5 hover:bg-[#eef3ff] hover:[box-shadow:0_12px_34px_rgba(78,130,255,0.4)]"
          >
            Book Consultation
          </a>
          <span className="text-[12px] tracking-[0.04em] text-[var(--subtle)]">
            From pain to relief · Clinic &amp; Home-Visit Care
          </span>
          <button
            type="button"
            className="mt-1 cursor-pointer rounded-full border border-[rgba(150,180,255,0.24)] bg-transparent px-3 py-[5px] font-mono text-[10px] uppercase tracking-[0.08em] text-[rgba(215,228,255,0.72)] [transition:border-color_0.18s_ease,color_0.18s_ease,background_0.18s_ease] hover:border-white hover:bg-white/[0.08] hover:text-white"
            onClick={onReplayIntro}
          >
            ↺ Replay Intro
          </button>
        </div>
      </div>
    </section>
  )
}
