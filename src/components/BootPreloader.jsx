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
      className={`boot-preloader ${phase === 'exiting' ? 'is-exiting' : ''}`}
      role="status"
      aria-label="Loading Zonortho Healthcare"
    >
      {/* Keep 4K WebGL Earth mounted from frame 0 for instant GPU decode */}
      <Earth4KWebGL active={phase !== 'telemetry'} />

      {phase === 'telemetry' && (
        <div className="telemetry-sheet telemetry-overlay">
          <div className="telemetry-frame">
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
                <div key={rowNum} className="telemetry-row">
                  <span className="row-idx">{rowNum}</span>
                  <span className={`row-label ${task?.final ? 'is-final' : ''}`}>
                    {visibleLabel}
                  </span>
                  <span className="row-right">
                    {pct !== null && <span className="row-pct">{pct}%</span>}
                    {status === 'PENDING' && <span className="row-pending">PENDING</span>}
                    {status === 'ACTIVE' && (
                      <span className="row-active">
                        ACTIVE <i aria-hidden="true" />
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
        <div className="earth-statement">{statementShown}</div>
      )}

      {/* Precision monochrome center reticle & location lock callout (zero blue) */}
      {showReticle && activeStage && (
        <div className={`zoom-reticle ${isNamli ? 'is-locked' : ''}`} aria-hidden="true">
          <div className="reticle-ring outer" />
          <div className="reticle-ring inner" />
          <div className="reticle-cross h" />
          <div className="reticle-cross v" />
          <div className="reticle-dot" />

          <div className="reticle-callout">
            <small>{activeStage.sub}</small>
            <strong>{activeStage.title}</strong>
            <span>{activeStage.coords}</span>
          </div>
        </div>
      )}

      {/* Progressive breadcrumb HUD: EARTH › INDIA › MADHYA PRADESH › RATLAM › NAMLI */}
      {phase !== 'telemetry' && activeStage && (
        <div className="earth-hud" aria-hidden="true">
          <div className="earth-hud-top">
            <div className="earth-breadcrumb">
              {TRAIL_NAMES.map((name, idx) => (
                <span
                  key={name}
                  className={
                    idx === stageIndex
                      ? 'crumb active'
                      : idx < stageIndex
                        ? 'crumb done'
                        : 'crumb'
                  }
                >
                  {name}
                  {idx < TRAIL_NAMES.length - 1 && <i>›</i>}
                </span>
              ))}
            </div>

            <div className="earth-hud-right">
              <small>TARGET LOCATION</small>
              <span>{activeStage.coords}</span>
            </div>
          </div>

          <div className="earth-hud-bottom">
            <span>ZONORTHO · NAMLI, RATLAM (M.P.), INDIA</span>
            <strong>{isNamli ? 'LOCATION LOCKED: NAMLI' : `ZOOMING: ${activeStage.title}`}</strong>
          </div>
        </div>
      )}

      <button type="button" className="boot-skip" onClick={finish}>
        Skip Intro →
      </button>
    </div>
  )
}
