import SectionReveal from './SectionReveal'

const certs = [
  { issuer: 'Google',     name: 'Google Cybersecurity Professional Certificate', year: '2024', type: 'Cybersecurity', icon: '🎓', color: '#00D4FF', colorDim: 'rgba(0,212,255,' },
  { issuer: 'IBM',        name: 'IBM Cybersecurity Analyst Professional Cert.',  year: '2024', type: 'Cybersecurity', icon: '🛡️', color: '#8B5CF6', colorDim: 'rgba(139,92,246,' },
  { issuer: 'TryHackMe',  name: 'Pre-Security Learning Path',                    year: '2024', type: 'Cybersecurity', icon: '🔬', color: '#10B981', colorDim: 'rgba(16,185,129,' },
  { issuer: 'TryHackMe',  name: 'Introduction to Cybersecurity',                 year: '2024', type: 'Cybersecurity', icon: '⚔️', color: '#F59E0B', colorDim: 'rgba(245,158,11,' },
  { issuer: 'BCAS / DGCA',name: 'AVSEC Recurrent Training',                      year: '2023', type: 'Aviation',      icon: '✈️', color: '#00D4FF', colorDim: 'rgba(0,212,255,' },
  { issuer: 'BCAS / DGCA',name: 'Dangerous Goods Awareness',                     year: '2022', type: 'Aviation',      icon: '⚠️', color: '#8B5CF6', colorDim: 'rgba(139,92,246,' },
]

export default function Certifications() {
  return (
    <section id="certifications" style={{ padding: '120px 0', position: 'relative', overflow: 'hidden' }}>
      <div className="sep" />
      <div className="orb" style={{ width: 500, height: 500, background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)', right: '-8%', bottom: '15%' }} />

      <div className="max-w-[1280px] mx-auto px-6 lg:px-20">

        <SectionReveal>
          <span className="pill-label" style={{ marginBottom: 48, display: 'inline-flex' }}>
            <span className="dot" />06 · Certifications
          </span>
        </SectionReveal>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 60, alignItems: 'start', marginBottom: 60 }}>
          <SectionReveal delay={0.1}>
            <h2 className="text-display">
              Credentials that<br />
              <span className="grad-cyan-anim">prove the work.</span>
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <p style={{ fontFamily: 'Inter', fontSize: 17, color: 'var(--text2)', lineHeight: 1.72, maxWidth: 520, paddingTop: 10 }}>
              From BCAS-mandated aviation certifications to self-earned cybersecurity credentials — every badge represents real effort.
            </p>
          </SectionReveal>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {certs.map((cert, i) => (
            <SectionReveal key={cert.name} delay={i * 0.08}>
              <div
                className="holo-card"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 20,
                  padding: '26px 24px',
                  display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                  minHeight: 190,
                  position: 'relative', overflow: 'hidden',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)',
                  transition: 'all 0.35s',
                  cursor: 'default',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-6px) scale(1.01)'
                  e.currentTarget.style.borderColor = `${cert.colorDim}0.22)`
                  e.currentTarget.style.boxShadow = `0 20px 60px rgba(0,0,0,0.4), 0 0 30px ${cert.colorDim}0.1), inset 0 1px 0 rgba(255,255,255,0.07)`
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
                  e.currentTarget.style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,0.05)'
                }}
              >
                {/* Top glow line */}
                <div style={{ position: 'absolute', top: 0, left: '5%', right: '5%', height: 2, background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)`, borderRadius: '20px 20px 0 0' }} />
                {/* Shimmer overlay */}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 55%)', borderRadius: 20, pointerEvents: 'none' }} />

                <div>
                  {/* Top row */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{
                        width: 34, height: 34, borderRadius: 10, fontSize: 16,
                        background: `${cert.colorDim}0.12)`,
                        border: `1px solid ${cert.colorDim}0.22)`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>{cert.icon}</div>
                      <span style={{
                        fontFamily: 'JetBrains Mono', fontSize: 9, fontWeight: 500,
                        letterSpacing: '0.16em', textTransform: 'uppercase',
                        color: cert.color,
                        background: `${cert.colorDim}0.1)`,
                        border: `1px solid ${cert.colorDim}0.2)`,
                        padding: '3px 8px', borderRadius: 100,
                      }}>{cert.type}</span>
                    </div>
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: 'var(--text3)' }}>{cert.year}</span>
                  </div>
                  <h4 style={{ fontFamily: 'Inter', fontWeight: 600, fontSize: 14, color: 'var(--text)', lineHeight: 1.5 }}>
                    {cert.name}
                  </h4>
                </div>

                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: 'var(--text3)', letterSpacing: '0.06em', marginTop: 14 }}>
                  {cert.issuer}
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #certifications > div > div:last-child { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 600px) {
          #certifications > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
