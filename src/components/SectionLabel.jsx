/**
 * Pill label with JetBrains Mono + cyan dot
 */
export default function SectionLabel({ number, title }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 48 }}>
      <span className="pill-label">
        <span className="dot" />
        {number} · {title}
      </span>
      <div style={{ width: 28, height: 2, background: 'linear-gradient(90deg, var(--cyan), transparent)' }} />
    </div>
  )
}
