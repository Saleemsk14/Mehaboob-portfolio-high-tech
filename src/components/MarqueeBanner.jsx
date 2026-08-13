const items = [
  { text: 'Aviation Security', color: 'var(--cyan)' },
  { text: 'BCAS Compliance', color: 'var(--text3)' },
  { text: 'Cybersecurity', color: 'var(--violet)' },
  { text: 'TryHackMe Top 10%', color: 'var(--cyan)' },
  { text: 'CISF Coordination', color: 'var(--text3)' },
  { text: 'Ethical Hacking', color: 'var(--violet)' },
  { text: 'AVSEC Protocol', color: 'var(--text3)' },
  { text: 'Network Security', color: 'var(--cyan)' },
  { text: 'Air India', color: 'var(--text3)' },
  { text: 'Vistara', color: 'var(--text3)' },
  { text: 'IndiGo', color: 'var(--text3)' },
  { text: 'SOC Analysis', color: 'var(--violet)' },
  { text: 'Linux Security', color: 'var(--cyan)' },
  { text: 'Pen Testing', color: 'var(--violet)' },
  { text: 'Airport Operations', color: 'var(--text3)' },
  { text: 'AI Learner', color: 'var(--cyan)' },
]

const doubled = [...items, ...items]

export default function MarqueeBanner() {
  return (
    <div style={{ position: 'relative', overflow: 'hidden', padding: '14px 0' }}>
      {/* Glass strip */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,212,255,0.03)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.15), rgba(139,92,246,0.15), transparent)' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.15), rgba(139,92,246,0.15), transparent)' }} />

      {/* Edge fades */}
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 100, background: 'linear-gradient(90deg, var(--bg), transparent)', zIndex: 2, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 100, background: 'linear-gradient(-90deg, var(--bg), transparent)', zIndex: 2, pointerEvents: 'none' }} />

      <div className="marquee-inner" style={{ position: 'relative', zIndex: 1 }}>
        {doubled.map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: 'JetBrains Mono',
              fontSize: 11, fontWeight: 500,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: item.color,
              padding: '0 24px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              whiteSpace: 'nowrap',
            }}
          >
            {item.text}
            <span style={{ color: 'rgba(0,212,255,0.2)', fontSize: 14 }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
