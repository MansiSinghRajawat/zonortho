import { useEffect, useRef } from 'react'

export default function EclipseArcCanvas() {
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

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const stars = Array.from({ length: 85 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.5,
      a: 0.18 + Math.random() * 0.55,
      speed: 0.4 + Math.random() * 1.1,
      phase: Math.random() * Math.PI * 2,
      tint: Math.random() > 0.72 ? '#8cb4ff' : Math.random() > 0.85 ? '#d88aff' : '#ffffff',
    }))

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

    const draw = (now) => {
      const t = reduced ? 0 : now * 0.001
      ctx.clearRect(0, 0, w, h)

      // Ambient drifting stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i]
        const px = ((s.x + t * 0.002 * s.speed) % 1) * w
        const py = s.y * h
        const twinkle = 0.55 + 0.45 * Math.sin(t * s.speed * 1.6 + s.phase)
        ctx.globalAlpha = s.a * twinkle
        ctx.fillStyle = s.tint
        ctx.beginPath()
        ctx.arc(px, py, s.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Subtle glowing pulse flare riding along the hero arc
      const arcCx = w * 0.5
      const arcCy = -h * 0.42
      const arcR = Math.max(w * 0.42, h * 0.74)
      const flareAngle = Math.PI * 0.5 + Math.sin(t * 0.35) * 0.46
      const fx = arcCx + Math.cos(flareAngle) * arcR
      const fy = arcCy + Math.sin(flareAngle) * arcR

      const flare = ctx.createRadialGradient(fx, fy, 1, fx, fy, 110)
      flare.addColorStop(0, 'rgba(255, 255, 255, 0.8)')
      flare.addColorStop(0.25, 'rgba(110, 160, 255, 0.42)')
      flare.addColorStop(1, 'rgba(34, 85, 255, 0)')
      ctx.globalAlpha = 0.8
      ctx.fillStyle = flare
      ctx.beginPath()
      ctx.arc(fx, fy, 110, 0, Math.PI * 2)
      ctx.fill()

      ctx.globalAlpha = 1
      rafId = requestAnimationFrame(draw)
    }

    rafId = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
    }
  }, [])

  return (
    <div ref={wrapRef} className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  )
}
