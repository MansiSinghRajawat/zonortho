// Custom wide-extended geometric monoline SVG glyphs matching the rounded-square
// ARGUS wordmark aesthetic (constant stroke weight, open futuristic corners).
const GLYPHS = {
  Z: 'M8 10 H80 L10 42 H80',
  O: 'M20 10 H68 Q80 10 80 22 V30 Q80 42 68 42 H20 Q8 42 8 30 V22 Q8 10 20 10 Z',
  N: 'M10 42 V12 Q10 10 12 10 L76 42 Q78 42 78 40 V10',
  R: 'M10 42 V10 H66 Q79 10 79 19 Q79 28 66 28 H10 M46 28 L79 42',
  T: 'M8 10 H80 M44 10 V42',
  H: 'M10 10 V42 M78 10 V42 M10 26 H78',
}

export function ZonoHeroLogo({ replayKey = 0, onReplay }) {
  const letters = ['Z', 'O', 'N', 'O', 'R', 'T', 'H', 'O']

  return (
    <div
      key={replayKey}
      className="group flex w-full cursor-pointer select-none items-center justify-between gap-[clamp(6px,2.2vw,28px)] px-1 max-[780px]:gap-[5px]"
      role="img"
      aria-label="ZONORTHO"
      title="Click to replay logo reveal"
      onClick={onReplay}
    >
      {letters.map((ch, idx) => {
        const mid = (letters.length - 1) / 2
        const spread = (idx - mid) * 18
        return (
          <svg
            key={`${ch}-${idx}`}
            viewBox="0 0 88 52"
            className="h-auto w-[clamp(28px,7.6vw,88px)] overflow-visible opacity-0 [animation:glyphSettle_1.15s_cubic-bezier(0.18,0.88,0.24,1)_forwards] [animation-delay:var(--d)] [transform:translateX(calc(var(--sx)*-0.55))_scaleY(0.68)] [transition:transform_0.25s_ease,filter_0.25s_ease] group-hover:[filter:drop-shadow(0_0_18px_rgba(130,178,255,0.9))] max-[780px]:w-[clamp(22px,8.8vw,40px)] motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:[filter:none] motion-reduce:[transform:none]"
            style={{
              '--d': `${Math.abs(idx - mid) * 0.08 + 0.08}s`,
              '--sx': `${spread}px`,
              '--sd': `${idx * 0.07}s`,
            }}
            aria-hidden="true"
          >
            <path
              className="opacity-[0.42] blur-[4.5px] [animation:strokeDraw_1.05s_cubic-bezier(0.22,1,0.36,1)_forwards] [animation-delay:var(--sd)] [stroke-dasharray:1] [stroke-dashoffset:1] motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:[filter:none] motion-reduce:[stroke-dashoffset:0] motion-reduce:[transform:none]"
              d={GLYPHS[ch]}
              fill="none"
              stroke="#6ca0ff"
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="1"
            />
            <path
              className="[animation:strokeDraw_1.05s_cubic-bezier(0.22,1,0.36,1)_forwards] [animation-delay:var(--sd)] [stroke-dasharray:1] [stroke-dashoffset:1] motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:[filter:none] motion-reduce:[stroke-dashoffset:0] motion-reduce:[transform:none]"
              d={GLYPHS[ch]}
              fill="none"
              stroke="#ffffff"
              strokeWidth="6.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="1"
            />
          </svg>
        )
      })}
    </div>
  )
}

export function ZonoNavLogo({ compact = false }) {
  const primary = ['Z', 'O', 'N']
  const secondary = ['O', 'R', 'T', 'H', 'O']
  return (
    <span className={`argus-nav-logo ${compact ? 'compact' : ''}`} aria-label="Zonortho">
      <span className="nav-glyph-group bold">
        {primary.map((ch, i) => (
          <svg key={`p-${i}`} viewBox="0 0 88 52" className="nav-glyph" aria-hidden="true">
            <path
              d={GLYPHS[ch]}
              fill="none"
              stroke="#ffffff"
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ))}
      </span>
      <span className="nav-glyph-group light">
        {secondary.map((ch, i) => (
          <svg key={`s-${i}`} viewBox="0 0 88 52" className="nav-glyph" aria-hidden="true">
            <path
              d={GLYPHS[ch]}
              fill="none"
              stroke="rgba(220,232,255,0.78)"
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ))}
      </span>
    </span>
  )
}
