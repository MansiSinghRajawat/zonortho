import { useEffect, useState } from 'react'
import Earth4KWebGL from './Earth4KWebGL'

const TOTAL_ROWS = 28

const BOOT_TASKS = [
  { row: 1, label: 'ZONORTHO:', start: 0, dur: 620 },
  { row: 4, label: 'ZONORTHO HEALTHCARE:', start: 160, dur: 720 },
  { row: 11, label: 'ZONORTHO — PROSTHETICS:', start: 320, dur: 760 },
  { row: 12, label: 'ZONORTHO — ORTHOTICS:', start: 460, dur: 760 },
  { row: 13, label: 'ZONORTHO — FOOTCARE:', start: 600, dur: 760 },
  { row: 17, label: 'ZONORTHO — SILICONE:', start: 780, dur: 700 },
  { row: 18, label: 'ZONORTHO — SYSTEM ACTIVE:', start: 940, dur: 640 },
  { row: 26, label: 'ZONORTHO — FROM PAIN TO RELIEF', start: 1200, dur: 440, final: true },
]

// Exact synchronized timeline (ms)
const PHASE_EARTH_START = 1750
const PHASE_EXIT_START = 9950
const TOTAL_END = 10600

const STATEMENT = '[ZONORTHO — FROM PAIN TO RELIEF]'

// Progressive geographic zoom stages matching Earth4KWebGL dive (et = seconds inside Earth act)
const ZOOM_STAGES = [
  {
    id: 'earth',
    title: 'EARTH',
    sub: 'ORBITAL VIEW',
    coords: '23.46° N · 75.06° E',
    from: 1.8,
    to: 3.15,
  },
  {
    id: 'india',
    title: 'INDIA',
    sub: 'TARGETING REGION',
    coords: '20.5937° N · 78.9629° E',
    from: 3.15,
    to: 4.35,
  },
  {
    id: 'mp',
    title: 'MADHYA PRADESH',
    sub: 'STATE LOCKED',
    coords: '22.9734° N · 78.6569° E',
    from: 4.35,
    to: 5.45,
  },
  {
    id: 'ratlam',
    title: 'RATLAM',
    sub: 'DISTRICT LOCKED',
    coords: '23.3315° N · 75.0367° E',
    from: 5.45,
    to: 6.45,
  },
  {
    id: 'namli',
    title: 'NAMLI',
    sub: 'ZONORTHO · RATLAM, M.P.',
    coords: '23.4612° N · 75.0604° E',
    from: 6.45,
    to: 9.0,
  },
]

const TRAIL_NAMES = ['EARTH', 'INDIA', 'MADHYA PRADESH', 'RATLAM', 'NAMLI']

export default function BootPreloader({ onComplete }) {
  const [elapsed, setElapsed] = useState(0)
  const [phase, setPhase] = useState('telemetry')

  const finish = () => {
    onComplete?.()
  }

  useEffect(() => {
    const start = performance.now()
    let rafId = 0

    const tick = (now) => {
      const t = now - start
      setElapsed(t)
      if (t >= TOTAL_END) {
        onComplete?.()
        return
      }
      if (t >= PHASE_EXIT_START) {
        setPhase('exiting')
      } else if (t >= PHASE_EARTH_START) {
        setPhase('earth')
      } else {
        setPhase('telemetry')
      }
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const et = Math.max(0, (elapsed - PHASE_EARTH_START) / 1000)

  // Typing & erasing bracketed intro text before Earth dives into India
  let statementShown = ''
  if (phase !== 'telemetry' && et < 2.25) {
    if (et < 0.65) {
      statementShown = STATEMENT.slice(0, Math.ceil((et / 0.65) * STATEMENT.length))
    } else if (et > 1.4) {
      const erase = Math.min(1, (et - 1.4) / 0.72)
      statementShown = STATEMENT.slice(0, Math.max(0, Math.floor((1 - erase) * STATEMENT.length)))
    } else {
      statementShown = STATEMENT
    }
  }

  const stageIndex = ZOOM_STAGES.findIndex((s) => et >= s.from && et < s.to)
  const activeStage = stageIndex >= 0 ? ZOOM_STAGES[stageIndex] : null
  const showReticle = phase !== 'telemetry' && et >= 2.85
  const isNamli = activeStage?.id === 'namli'

  return (
    <div
      className={`fixed inset-0 z-[200] overflow-hidden bg-[#020307] text-[#f4f6fb] [transition:opacity_0.55s_cubic-bezier(0.22,1,0.36,1),visibility_0.55s_ease] ${
        phase === 'exiting' ? 'pointer-events-none invisible opacity-0' : 'visible opacity-100'
      }`}
      role="status"
      aria-label="Loading Zonortho Healthcare"
    >
      {/* Keep 4K WebGL Earth mounted from frame 0 for instant GPU decode */}
      <Earth4KWebGL active={phase !== 'telemetry'} />

      {phase === 'telemetry' && (
        <div className="relative z-[2] flex h-full w-full items-stretch bg-[#020307] px-4 py-3 max-[780px]:p-2">
          <div className="grid flex-1 grid-rows-[repeat(28,1fr)] overflow-hidden border border-white/[0.16]">
            {Array.from({ length: TOTAL_ROWS }, (_, i) => {
              const rowNum = i + 1
              const task = BOOT_TASKS.find((b) => b.row === rowNum)
              let visibleLabel = ''
              let pct = null
              let status = null

              if (task && elapsed >= task.start) {
                const p = Math.min(1, (elapsed - task.start) / task.dur)
                const chars = Math.floor(p * task.label.length)
                visibleLabel = task.label.slice(0, Math.max(1, chars))
                if (!task.final) {
                  pct = Math.min(100, Math.round(p * 100))
                  status = pct >= 100 ? 'ACTIVE' : 'PENDING'
                }
              }

              return (
                <div
                  key={rowNum}
                  className="grid min-h-0 grid-cols-[38px_1fr_auto] items-center gap-3 border-b border-white/[0.065] pr-[14px] font-mono text-[12px] leading-none max-[780px]:grid-cols-[28px_1fr_auto] max-[780px]:gap-2 max-[780px]:pr-2 max-[780px]:text-[9px]"
                >
                  <span className="flex h-full items-center justify-end border-r border-white/[0.12] pr-2 text-[9.5px] text-white/[0.42]">
                    {rowNum}
                  </span>
                  <span
                    className={`overflow-hidden text-ellipsis whitespace-nowrap tracking-[0.06em] ${
                      task?.final ? 'font-bold text-white' : 'text-white/[0.88]'
                    }`}
                  >
                    {visibleLabel}
                  </span>
                  <span className="inline-flex items-center gap-[18px] text-[10.5px] max-[780px]:gap-2 max-[780px]:text-[9px]">
                    {pct !== null && (
                      <span className="min-w-[34px] text-right text-white/[0.72]">{pct}%</span>
                    )}
                    {status === 'PENDING' && (
                      <span className="min-w-[68px] text-right tracking-[0.08em] text-white/[0.42] max-[780px]:min-w-[52px]">
                        PENDING
                      </span>
                    )}
                    {status === 'ACTIVE' && (
                      <span className="inline-flex min-w-[68px] items-center justify-end gap-1.5 font-bold tracking-[0.08em] text-[#ff453a] max-[780px]:min-w-[52px]">
                        ACTIVE{' '}
                        <i
                          className="inline-block h-[9px] w-[6px] bg-[#ff453a] [box-shadow:0_0_8px_rgba(255,69,58,0.8)]"
                          aria-hidden="true"
                        />
                      </span>
                    )}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {phase !== 'telemetry' && statementShown && (
        <div className="pointer-events-none fixed inset-0 z-[4] grid place-items-center px-5 text-center font-mono text-[clamp(12px,1.5vw,18px)] tracking-[0.06em] text-[rgba(246,246,244,0.94)] [text-shadow:0_2px_18px_rgba(0,0,0,0.92)]">
          {statementShown}
        </div>
      )}

      {/* Precision monochrome center reticle & location lock callout (zero blue) */}
      {showReticle && activeStage && (
        <div
          className="pointer-events-none fixed top-1/2 left-1/2 z-[5] h-[190px] w-[190px] [transform:translate(-50%,-50%)]"
          aria-hidden="true"
        >
          <div
            className={`absolute inset-0 rounded-full border [animation:reticlePulse_2s_ease-out_infinite] [transition:transform_0.45s_cubic-bezier(0.22,1,0.36,1),border-color_0.3s_ease] ${
              isNamli ? 'border-[rgba(255,69,58,0.85)]' : 'border-white/[0.42]'
            }`}
          />
          <div
            className={`absolute rounded-full border [animation:spinSlow_10s_linear_infinite] [transition:transform_0.45s_cubic-bezier(0.22,1,0.36,1),border-color_0.3s_ease] ${
              isNamli
                ? 'inset-[52px] border-solid border-white/[0.92]'
                : 'inset-[38px] border-dashed border-white/[0.56]'
            }`}
          />
          <div className="absolute top-1/2 -right-[26px] -left-[26px] h-px bg-white/[0.55] [transform:translateY(-50%)]" />
          <div className="absolute -top-[26px] -bottom-[26px] left-1/2 w-px bg-white/[0.55] [transform:translateX(-50%)]" />
          <div className="absolute top-1/2 left-1/2 h-[10px] w-[10px] rounded-full bg-[#ff453a] [box-shadow:0_0_0_4px_rgba(255,69,58,0.32),0_0_18px_rgba(255,69,58,0.85)] [transform:translate(-50%,-50%)]" />

          <div
            className={`absolute top-[calc(100%+18px)] left-1/2 flex flex-col gap-0.5 whitespace-nowrap border bg-black/[0.62] px-4 py-[9px] text-center font-mono backdrop-blur-[8px] [transform:translateX(-50%)] ${
              isNamli ? 'border-[rgba(255,69,58,0.75)]' : 'border-white/[0.28]'
            }`}
          >
            <small className="text-[9px] tracking-[0.14em] text-white/[0.62]">
              {activeStage.sub}
            </small>
            <strong className="text-[16px] tracking-[0.12em] text-white">
              {activeStage.title}
            </strong>
            <span className="text-[9.5px] text-white/[0.72]">{activeStage.coords}</span>
          </div>
        </div>
      )}

      {/* Progressive breadcrumb HUD: EARTH › INDIA › MADHYA PRADESH › RATLAM › NAMLI */}
      {phase !== 'telemetry' && activeStage && (
        <div
          className="pointer-events-none fixed inset-0 z-[4] flex flex-col justify-between px-7 pt-[26px] pb-7 font-mono text-[10.5px] tracking-[0.08em] text-[rgba(240,240,238,0.78)]"
          aria-hidden="true"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {TRAIL_NAMES.map((name, idx) => (
                <span
                  key={name}
                  className={`inline-flex items-center gap-1.5 [transition:color_0.25s_ease] ${
                    idx === stageIndex
                      ? 'font-bold text-white'
                      : idx < stageIndex
                        ? 'text-white/[0.72]'
                        : 'text-white/[0.34]'
                  }`}
                >
                  {name}
                  {idx < TRAIL_NAMES.length - 1 && (
                    <i className="not-italic text-white/[0.32]">›</i>
                  )}
                </span>
              ))}
            </div>

            <div className="flex flex-col items-end gap-1">
              <small className="text-[9.5px] text-[rgba(220,220,218,0.56)]">
                TARGET LOCATION
              </small>
              <span>{activeStage.coords}</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.22] pt-[14px]">
            <span>ZONORTHO · NAMLI, RATLAM (M.P.), INDIA</span>
            <strong className="font-bold text-white">
              {isNamli ? 'LOCATION LOCKED: NAMLI' : `ZOOMING: ${activeStage.title}`}
            </strong>
          </div>
        </div>
      )}

      <button
        type="button"
        className="fixed right-[22px] bottom-5 z-[210] cursor-pointer rounded-full border border-white/[0.24] bg-[rgba(6,8,18,0.72)] px-[14px] py-[7px] font-mono text-[10.5px] uppercase tracking-[0.06em] text-white/[0.82] backdrop-blur-[8px] [transition:background_0.18s_ease,color_0.18s_ease,border-color_0.18s_ease] hover:border-white hover:bg-white hover:text-[#050714]"
        onClick={finish}
      >
        Skip Intro →
      </button>
    </div>
  )
}
