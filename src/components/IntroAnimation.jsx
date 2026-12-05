import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'

// ── Particle canvas ──────────────────────────────
function AuroraParticles() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf
    const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight }
    resize()
    window.addEventListener('resize', resize)

    const pts = Array.from({ length: 100 }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: Math.random() * 1.6 + 0.3,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      hue: Math.random() > 0.55 ? 191 : 268, // cyan or violet
      op: Math.random() * 0.55 + 0.2,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${p.hue},90%,70%,${p.op})`
        ctx.fill()
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', opacity: 0.45 }} />
}

// ── Aurora layers ────────────────────────────────
function AuroraBG() {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
      {/* Primary cyan aurora */}
      <motion.div
        style={{
          position: 'absolute', width: '140%', height: '60%',
          top: '-20%', left: '-20%',
          background: 'radial-gradient(ellipse 80% 70% at 40% 50%, rgba(0,212,255,0.14) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
        animate={{ x: [0, 40, 0], y: [0, 20, 0], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Violet aurora */}
      <motion.div
        style={{
          position: 'absolute', width: '120%', height: '70%',
          bottom: '-20%', right: '-15%',
          background: 'radial-gradient(ellipse 70% 80% at 60% 50%, rgba(139,92,246,0.14) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
        animate={{ x: [0, -30, 0], y: [0, -20, 0], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      {/* Center glow */}
      <div style={{
        position: 'absolute', width: '50%', height: '50%',
        top: '25%', left: '25%',
        background: 'radial-gradient(ellipse, rgba(0,212,255,0.04) 0%, transparent 70%)',
        filter: 'blur(30px)',
      }} />
    </div>
  )
}

const name1 = 'SYED'
const name2 = 'MEHABOOB'

export default function IntroAnimation({ onComplete }) {
  const [leaving, setLeaving] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const iv = setInterval(() => setProgress(p => {
      if (p >= 100) { clearInterval(iv); return 100 }
      return p + 3.8
    }), 25)
    const t1 = setTimeout(() => setLeaving(true), 1300)
    const t2 = setTimeout(onComplete, 1750)
    return () => { clearTimeout(t1); clearTimeout(t2); clearInterval(iv) }
  }, [onComplete])

  const skip = () => { setLeaving(true); setTimeout(onComplete, 300) }


  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{ background: '#020510', overflow: 'hidden' }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
        >
          <AuroraBG />
          <AuroraParticles />

          {/* Grid lines */}
          <div className="grid-lines absolute inset-0" style={{ opacity: 0.3, zIndex: 2 }} />

          {/* Content */}
          <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>

            {/* Top label */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{ marginBottom: 40 }}
            >
              <span className="pill-label">
                <span className="dot" />
                Portfolio · 2025
              </span>
            </motion.div>

            {/* Frosted glass name card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background: 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(32px) saturate(200%)',
                WebkitBackdropFilter: 'blur(32px) saturate(200%)',
                border: '1px solid rgba(255,255,255,0.09)',
                borderRadius: 28,
                padding: '36px 60px 32px',
                position: 'relative',
                boxShadow: '0 0 80px rgba(0,212,255,0.08), 0 0 160px rgba(139,92,246,0.05), inset 0 1px 0 rgba(255,255,255,0.07)',
              }}
            >
              {/* Top shimmer */}
              <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.6), rgba(139,92,246,0.5), transparent)' }} />

              {/* SYED */}
              <div style={{ display: 'flex', overflow: 'hidden', justifyContent: 'center', lineHeight: 0.88 }}>
                {name1.split('').map((c, i) => (
                  <motion.span key={i}
                    initial={{ y: '120%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.2 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      display: 'inline-block',
                      fontFamily: 'Space Grotesk', fontWeight: 700,
                      fontSize: 'clamp(56px, 9.5vw, 120px)',
                      letterSpacing: '-0.04em', lineHeight: 0.88,
                      color: '#EEF4FF',
                    }}
                  >{c}</motion.span>
                ))}
              </div>

              {/* MEHABOOB — gradient fill */}
              <div style={{ display: 'flex', overflow: 'hidden', justifyContent: 'center', lineHeight: 0.88 }}>
                {name2.split('').map((c, i) => (
                  <motion.span key={i}
                    initial={{ y: '120%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.38 + i * 0.048, ease: [0.16, 1, 0.3, 1] }}
                    className="grad-cyan-anim"
                    style={{
                      display: 'inline-block',
                      fontFamily: 'Space Grotesk', fontWeight: 700,
                      fontSize: 'clamp(56px, 9.5vw, 120px)',
                      letterSpacing: '-0.04em', lineHeight: 0.88,
                    }}
                  >{c}</motion.span>
                ))}
              </div>

              {/* Bottom shimmer */}
              <div style={{ position: 'absolute', bottom: 0, left: '10%', right: '10%', height: 1, background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.4), rgba(0,212,255,0.4), transparent)' }} />
            </motion.div>

            {/* Role tagline */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.05 }}
              style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 32 }}
            >
              <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, delay: 1.2, transformOrigin: 'right' }}
                style={{ width: 32, height: 1, background: 'linear-gradient(90deg, transparent, var(--cyan))' }} />
              <p style={{ fontFamily: 'Inter', fontWeight: 400, fontSize: 17, color: 'var(--text2)', letterSpacing: '0.01em' }}>
                Senior Aviation Security Professional
              </p>
              <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, delay: 1.2 }}
                style={{ width: 32, height: 1, background: 'linear-gradient(90deg, var(--violet), transparent)' }} />
            </motion.div>

            {/* Arc progress */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.25 }}
              style={{ marginTop: 44, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}
            >
              {/* Linear progress bar */}
              <div style={{ width: 'clamp(200px, 26vw, 280px)', height: 2, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
                <motion.div
                  style={{ height: '100%', background: 'linear-gradient(90deg, var(--cyan), var(--violet))', borderRadius: 2, boxShadow: '0 0 12px rgba(0,212,255,0.5)' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.08 }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', width: 'clamp(200px, 26vw, 280px)' }}>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: 9, color: 'var(--text3)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Loading</span>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: 9, color: 'var(--cyan)', letterSpacing: '0.1em' }}>{Math.min(Math.round(progress), 100)}%</span>
              </div>
            </motion.div>
          </div>

          {/* Skip button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            onClick={skip}
            style={{
              position: 'absolute', bottom: 36, right: 36, zIndex: 20,
              fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 500,
              letterSpacing: '0.16em', textTransform: 'uppercase',
              color: 'var(--text3)',
              background: 'rgba(255,255,255,0.03)',
              backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.06)', borderRadius: 100,
              padding: '8px 20px', cursor: 'pointer', transition: 'all 0.25s',
            }}
            whileHover={{ color: 'var(--cyan)', borderColor: 'rgba(0,212,255,0.3)', background: 'rgba(0,212,255,0.07)' }}
            whileTap={{ scale: 0.96 }}
          >
            Skip →
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
