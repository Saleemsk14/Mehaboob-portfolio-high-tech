import { useRef, useEffect, useState } from 'react'
import { useInView } from 'framer-motion'
import SectionReveal from './SectionReveal'

const skills = [
  { label: 'Network Security Fundamentals', pct: 80, color: '#00D4FF' },
  { label: 'Linux & Command Line',          pct: 75, color: '#8B5CF6' },
  { label: 'Web Application Security',      pct: 65, color: '#10B981' },
  { label: 'Penetration Testing Basics',    pct: 60, color: '#F59E0B' },
  { label: 'SOC & Threat Analysis',         pct: 55, color: '#00D4FF' },
  { label: 'Python for Security',           pct: 50, color: '#8B5CF6' },
]

const platforms = [
  { name: 'TryHackMe',           detail: 'Top 10% Global · 70+ Rooms', status: 'Active',      color: '#10B981' },
  { name: 'Hack The Box',        detail: 'Starting Point + Challenges', status: 'Active',      color: '#00D4FF' },
  { name: 'Google Cybersecurity',detail: 'Professional Certificate',    status: 'Completed',   color: '#F59E0B' },
  { name: 'IBM Cybersecurity',   detail: 'Analyst Professional Cert.',  status: 'In Progress', color: '#8B5CF6' },
]

// Radial arc progress
function RadialSkill({ label, pct, color, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [drawn, setDrawn] = useState(false)
  useEffect(() => { if (inView) setTimeout(() => setDrawn(true), delay * 1000 + 200) }, [inView, delay])

  const size = 88
  const stroke = 6
  const r = (size - stroke) / 2
  const circumference = 2 * Math.PI * r
  const offset = circumference - (drawn ? pct / 100 : 0) * circumference

  return (
    <div ref={ref} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} />
          <circle
            cx={size/2} cy={size/2} r={r} fill="none"
            stroke={color} strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 1.1s cubic-bezier(0.16,1,0.3,1)', filter: `drop-shadow(0 0 5px ${color}80)` }}
          />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 15, color }}>
          {pct}%
        </div>
      </div>
      <div>
        <div style={{ fontFamily: 'Inter', fontSize: 14, color: 'var(--text2)', fontWeight: 500, lineHeight: 1.3 }}>{label}</div>
      </div>
    </div>
  )
}

export default function Learning() {
  return (
    <section id="learning" style={{ padding: '120px 0', position: 'relative', overflow: 'hidden' }}>
      <div className="sep" />
      <div className="orb" style={{ width: 450, height: 450, background: 'radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)', left: '-5%', bottom: '10%' }} />

      <div className="max-w-[1280px] mx-auto px-6 lg:px-20">

        <SectionReveal>
          <span className="pill-label" style={{ marginBottom: 48, display: 'inline-flex' }}>
            <span className="dot" />05 · Cybersecurity Learning
          </span>
        </SectionReveal>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 60, alignItems: 'start', marginBottom: 60 }}>
          <SectionReveal delay={0.1}>
            <h2 className="text-display">
              Building the<br />
              <span className="grad-cyan-anim">foundation.</span>
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <p style={{ fontFamily: 'Inter', fontSize: 17, color: 'var(--text2)', lineHeight: 1.72, maxWidth: 500, paddingTop: 10 }}>
              Structured self-directed learning through hands-on platforms, professional courses, and practical labs — one lab at a time.
            </p>
          </SectionReveal>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>

          {/* Left — Radial skills */}
          <SectionReveal delay={0.1}>
            <div style={{
              background: 'rgba(255,255,255,0.04)',
              backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 22, padding: 32,
              position: 'relative', overflow: 'hidden',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)',
            }}>
              <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.4), rgba(139,92,246,0.3), transparent)' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 55%)', borderRadius: 22, pointerEvents: 'none' }} />
              <h3 style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 18, color: 'var(--text)', letterSpacing: '-0.01em', marginBottom: 28 }}>
                Skill Development
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                {skills.map((s, i) => (
                  <SectionReveal key={s.label} delay={i * 0.08}>
                    <RadialSkill {...s} delay={i * 0.08} />
                  </SectionReveal>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* Right — Platforms */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            <SectionReveal>
              <h3 style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 18, color: 'var(--text)', letterSpacing: '-0.01em', marginBottom: 20 }}>
                Learning Platforms
              </h3>
            </SectionReveal>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {platforms.map((p, i) => (
                <SectionReveal key={p.name} delay={i * 0.1}>
                  <div
                    className="holo-card"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      borderRadius: 16, padding: '18px 20px',
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      position: 'relative', overflow: 'hidden',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)',
                      transition: 'all 0.3s',
                      cursor: 'default',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = 'translateX(6px)'
                      e.currentTarget.style.borderColor = `${p.color}35`
                      e.currentTarget.style.background = 'rgba(255,255,255,0.07)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = 'translateX(0)'
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
                      e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                    }}
                  >
                    {/* Left accent bar */}
                    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 2, background: p.color, borderRadius: '16px 0 0 16px', opacity: 0.7 }} />
                    <div style={{ paddingLeft: 12 }}>
                      <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 15, color: 'var(--text)', marginBottom: 3 }}>{p.name}</div>
                      <div style={{ fontFamily: 'Inter', fontSize: 13, color: 'var(--text2)' }}>{p.detail}</div>
                    </div>
                    <span style={{
                      fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 500,
                      letterSpacing: '0.1em', textTransform: 'uppercase',
                      color: p.color,
                      background: `${p.color}15`,
                      border: `1px solid ${p.color}30`,
                      padding: '4px 10px', borderRadius: 100,
                      flexShrink: 0,
                    }}>{p.status}</span>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #learning > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
