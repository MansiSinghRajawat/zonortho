import { useEffect, useRef } from 'react'

// Pure 2D canvas rotating dotted cosmic sphere inspired by frame 00:16
export default function DottedGlobe2D({ compact = false }) {
  const canvasRef = useRef(null)
  const wrapRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext('2d')
    let rafId = 0
    let w = 0
    let h = 0
    const mouse = { tx: 0, ty: 0, x: 0, y: 0 }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Generate Fibonacci sphere points with deterministic cluster density
    const total = compact ? 640 : 1050
    const golden = Math.PI * (3 - Math.sqrt(5))
    const points = Array.from({ length: total }, (_, i) => {
      const y = 1 - (i / (total - 1)) * 2
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = golden * i
      const x = Math.cos(theta) * radiusAtY
      const z = Math.sin(theta) * radiusAtY
      // Organic continent-like density mask using smooth trigonometric waves
      const wave =
        Math.sin(x * 3.1 + 0.5) * Math.cos(y * 2.8 - 0.3) +
        Math.sin(z * 4.2 + y * 2.1) * 0.65
      const land = wave > -0.18
      const beacon = land && i % 67 === 0
      return { x, y, z, land, beacon, phase: i * 0.37 }
    })

    const resize = () => {
      const rect = wrap.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = Math.max(1, Math.round(w * dpr))
      canvas.height = Math.max(1, Math.round(h * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(wrap)

    const onMove = (e) => {
      const r = wrap.getBoundingClientRect()
      mouse.tx = ((e.clientX - r.left) / r.width - 0.5) * 0.45
      mouse.ty = ((e.clientY - r.top) / r.height - 0.5) * 0.25
    }
    wrap.addEventListener('pointermove', onMove)

    const render = (now) => {
      const t = reduced ? 0 : now * 0.001
      ctx.clearRect(0, 0, w, h)

      mouse.x += (mouse.tx - mouse.x) * 0.05
      mouse.y += (mouse.ty - mouse.y) * 0.05

      const cx = w / 2
      const cy = compact ? h * 0.88 : h * 0.62
      const R = compact ? Math.min(w * 0.48, 250) : Math.min(w * 0.42, 270)

      // Atmospheric cobalt rim glow behind sphere
      const rim = ctx.createRadialGradient(cx, cy, R * 0.55, cx, cy, R * 1.38)
      rim.addColorStop(0, 'rgba(22, 58, 255, 0.42)')
      rim.addColorStop(0.52, 'rgba(34, 85, 255, 0.22)')
      rim.addColorStop(1, 'rgba(3, 4, 10, 0)')
      ctx.fillStyle = rim
      ctx.beginPath()
      ctx.arc(cx, cy, R * 1.38, 0, Math.PI * 2)
      ctx.fill()

      // Soft inner dark sphere core
      const core = ctx.createRadialGradient(cx - R * 0.28, cy - R * 0.35, R * 0.08, cx, cy, R)
      core.addColorStop(0, 'rgba(38, 78, 235, 0.28)')
      core.addColorStop(0.58, 'rgba(7, 11, 34, 0.92)')
      core.addColorStop(1, 'rgba(3, 4, 12, 0.98)')
      ctx.fillStyle = core
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.fill()

      // Subtle crisp rim border
      ctx.strokeStyle = 'rgba(110, 158, 255, 0.38)'
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.stroke()

      const rotY = t * 0.16 + mouse.x
      const rotX = -0.32 + mouse.y
      const cosY = Math.cos(rotY)
      const sinY = Math.sin(rotY)
      const cosX = Math.cos(rotX)
      const sinX = Math.sin(rotX)

      for (let i = 0; i < points.length; i++) {
        const p = points[i]
        // Rotate Y then X
        const x1 = p.x * cosY - p.z * sinY
        const z1 = p.x * sinY + p.z * cosY
        const y2 = p.y * cosX - z1 * sinX
        const z2 = p.y * sinX + z1 * cosX

        if (z2 < -0.1) continue

        const depth = (z2 + 1) / 2
        const sx = cx + x1 * R
        const sy = cy + y2 * R

        // Slight top-edge spotlight highlight
        const topLight = Math.max(0, 1 - Math.hypot(x1 + 0.15, y2 + 0.65) * 0.8)

        if (p.beacon) {
          const pulse = 0.65 + 0.35 * Math.sin(t * 2.6 + p.phase)
          ctx.fillStyle = `rgba(255, 255, 255, ${0.7 + pulse * 0.3})`
          ctx.beginPath()
          ctx.arc(sx, sy, 2.4 + pulse * 1.4, 0, Math.PI * 2)
          ctx.fill()

          ctx.strokeStyle = `rgba(92, 148, 255, ${0.42 * pulse})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.arc(sx, sy, 6 + pulse * 4, 0, Math.PI * 2)
          ctx.stroke()
        } else if (p.land) {
          const r = 1.15 + depth * 1.35 + topLight * 0.7
          ctx.fillStyle =
            topLight > 0.45
              ? `rgba(218, 232, 255, ${0.55 + depth * 0.45})`
              : `rgba(74, 128, 255, ${0.28 + depth * 0.68})`
          ctx.beginPath()
          ctx.arc(sx, sy, r, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.fillStyle = `rgba(54, 92, 220, ${0.12 + depth * 0.18})`
          ctx.fillRect(sx - 0.8, sy - 0.8, 1.6, 1.6)
        }
      }

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      wrap.removeEventListener('pointermove', onMove)
    }
  }, [compact])

  return (
    <div
      ref={wrapRef}
      className={`globe-wrap ${compact ? 'globe-compact' : ''}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="globe-canvas" />
    </div>
  )
}
