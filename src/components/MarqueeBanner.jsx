const items = [
  { text: 'Aviation Security', color: '#00D4FF' },
  { text: 'BCAS & ICAO Compliance', color: '#7A9CC0' },
  { text: 'SOC Monitoring', color: '#8B5CF6' },
  { text: 'SIEM & Log Triage', color: '#00D4FF' },
  { text: 'ISC2 CC Certified', color: '#10B981' },
  { text: 'MITRE ATT&CK', color: '#8B5CF6' },
  { text: 'Incident Response', color: '#00D4FF' },
  { text: 'Wireshark & Snort', color: '#7A9CC0' },
  { text: 'Threat Identification', color: '#10B981' },
  { text: 'Cyber Kill Chain', color: '#8B5CF6' },
  { text: 'Audit Readiness', color: '#7A9CC0' },
  { text: 'TryHackMe SOC L1', color: '#00D4FF' },
]

const doubled = [...items, ...items]

export default function MarqueeBanner() {
  return (
    <div className="relative overflow-hidden py-3.5 z-10">
      <div
        className="absolute inset-0"
        style={{
          background: 'rgba(0, 212, 255, 0.03)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.22), rgba(139,92,246,0.22), transparent)' }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.22), rgba(139,92,246,0.22), transparent)' }}
      />

      {/* Edge fades */}
      <div
        className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, #020510, transparent)' }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(-90deg, #020510, transparent)' }}
      />

      <div className="marquee-inner relative z-[1]">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-mono text-[11px] font-medium tracking-[0.15em] uppercase px-6 inline-flex items-center gap-3 whitespace-nowrap"
            style={{ color: item.color }}
          >
            {item.text}
            <span className="text-cyan/25 text-xs">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
