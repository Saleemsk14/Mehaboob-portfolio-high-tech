import { useEffect, useRef } from 'react'

/**
 * Unified global tactical background:
 * - Radially masked coordinate grid (zero hard section seams)
 * - Subtle AVSEC radar sweep rings
 * - Lightweight telemetry particle mesh (respects prefers-reduced-motion)
 */
export default function TacticalBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const ctx = canvas.getContext('2d')
    let rafId
    let w = 0
    let h = 0
    const mouse = { x: -9999, y: -9999 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const count = w < 768 ? 22 : 42
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.4 + 0.6,
      cyan: Math.random() > 0.3,
    }))

    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseleave', onLeave)

    const draw = () => {
      ctx.clearRect(0, 0, w, h)

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        a.x += a.vx
        a.y += a.vy
        if (a.x < 0) a.x = w
        if (a.x > w) a.x = 0
        if (a.y < 0) a.y = h
        if (a.y > h) a.y = 0

        ctx.beginPath()
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2)
        ctx.fillStyle = a.cyan ? 'rgba(0, 212, 255, 0.35)' : 'rgba(139, 92, 246, 0.35)'
        ctx.fill()

        // Connect nearby nodes subtly
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.hypot(dx, dy)
          if (dist < 130) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(0, 212, 255, ${(1 - dist / 130) * 0.08})`
            ctx.lineWidth = 0.7
            ctx.stroke()
          }
        }

        // Subtle interactive link near cursor
        const mdx = a.x - mouse.x
        const mdy = a.y - mouse.y
        const mdist = Math.hypot(mdx, mdy)
        if (mdist < 160) {
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.strokeStyle = `rgba(0, 212, 255, ${(1 - mdist / 160) * 0.16})`
          ctx.lineWidth = 0.8
          ctx.stroke()
        }
      }

      rafId = requestAnimationFrame(draw)
    }

    rafId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#020510]">
      {/* Unified Aurora Atmospheric Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 60% at 50% -10%, rgba(0,212,255,0.09) 0%, transparent 55%), radial-gradient(ellipse 70% 55% at 90% 85%, rgba(139,92,246,0.08) 0%, transparent 55%), radial-gradient(ellipse 65% 50% at 10% 60%, rgba(16,185,129,0.04) 0%, transparent 55%)',
        }}
      />

      {/* Radially Masked Tactical Coordinate Grid */}
      <div
        className="absolute inset-0 bg-grid-pattern opacity-[0.35]"
        style={{
          maskImage: 'radial-gradient(ellipse 85% 80% at 50% 45%, black 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 80% at 50% 45%, black 35%, transparent 100%)',
        }}
      />

      {/* Subtle Ambient Radar Rings */}
      <svg
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[1100px] opacity-[0.07]"
        viewBox="0 0 1000 1000"
        fill="none"
      >
        <circle cx="500" cy="500" r="220" stroke="#00D4FF" strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="500" cy="500" r="340" stroke="#00D4FF" strokeWidth="1" />
        <circle cx="500" cy="500" r="460" stroke="#8B5CF6" strokeWidth="1" strokeDasharray="8 10" />
        <line x1="500" y1="20" x2="500" y2="980" stroke="#00D4FF" strokeWidth="0.6" strokeDasharray="3 9" />
        <line x1="20" y1="500" x2="980" y2="500" stroke="#00D4FF" strokeWidth="0.6" strokeDasharray="3 9" />
      </svg>

      {/* Lightweight Telemetry Network Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  )
}
