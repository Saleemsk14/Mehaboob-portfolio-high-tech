import { useState } from 'react'
import {
  Activity,
  Shield,
  Network,
  Terminal,
  Layers,
  Search,
  Radio,
  Lock,
  Eye,
  FileCheck,
  Bell,
  Filter,
  Tag,
  Send,
  FileText,
  AlertTriangle,
  ClipboardCheck,
  Radar,
  Database,
  ChevronRight,
} from 'lucide-react'
import SectionReveal from './SectionReveal'

const socWorkflow = [
  { step: 'ALERT', icon: Bell, detail: 'SIEM / EDR telemetry signal ingestion' },
  { step: 'TRIAGE', icon: Filter, detail: 'Severity scoring & false-positive filtering' },
  { step: 'CLASSIFY', icon: Tag, detail: 'Threat categorization & MITRE mapping' },
  { step: 'INVESTIGATE', icon: Search, detail: 'Endpoint, log & packet correlation' },
  { step: 'RESPOND', icon: Send, detail: 'Playbook containment & Tier-2 escalation' },
  { step: 'DOCUMENT', icon: FileText, detail: 'Timeline & post-incident reporting' },
]

const socMetrics = [
  { code: 'MTTD', name: 'Mean Time to Detect', fill: '84%', color: '#00D4FF' },
  { code: 'MTTA', name: 'Mean Time to Acknowledge', fill: '90%', color: '#8B5CF6' },
  { code: 'MTTR', name: 'Mean Time to Respond', fill: '78%', color: '#00D4FF' },
  { code: 'SLA', name: 'SLA Adherence', fill: '95%', color: '#10B981' },
]

const avsecTiles = [
  { label: 'Access Control', icon: Lock },
  { label: 'Surveillance', icon: Eye },
  { label: 'Risk Assessment', icon: Radar },
  { label: 'Compliance', icon: FileCheck },
  { label: 'Audit Readiness', icon: ClipboardCheck },
  { label: 'Response Drills', icon: Radio },
]

const networkLayers = [
  { layer: 'APPLICATION', items: ['HTTP/S', 'DNS', 'SSH', 'RDP', 'SMTP', 'DHCP'] },
  { layer: 'TRANSPORT', items: ['TCP', 'UDP', 'TLS/SSL', 'Firewalls'] },
  { layer: 'FOUNDATION', items: ['OSI Model', 'TCP/IP'] },
]

const brandTools = [
  { name: 'Splunk', role: 'SIEM', logo: '/logos/splunk.svg', wide: true },
  { name: 'Elastic', role: 'SIEM', logo: '/logos/elastic.svg', wide: false },
  { name: 'Wireshark', role: 'PCAP', logo: '/logos/wireshark.svg', wide: false },
  { name: 'Snort', role: 'IDS / IPS', logo: '/logos/snort.svg', wide: false },
  { name: 'VirusTotal', role: 'INTEL', logo: '/logos/virustotal.svg', wide: false },
]

const extraTools = [
  { name: 'CrowdStrike', role: 'EDR' },
  { name: 'tcpdump', role: 'PCAP' },
  { name: 'AbuseIPDB', role: 'INTEL' },
  { name: 'SOAR', role: 'PLAYBOOKS' },
]

const killChain = ['Recon', 'Weaponize', 'Deliver', 'Exploit', 'Objective']
const irPhases = ['1. Prepare', '2. Detect', '3. Contain', '4. Post-Incident']

const investigationFlow = [
  { step: '01', label: 'Threat Identification', icon: AlertTriangle },
  { step: '02', label: 'Evidence Collection', icon: Database },
  { step: '03', label: 'Root-Cause Analysis', icon: Search },
  { step: '04', label: 'Incident Reporting', icon: FileCheck },
]

const filters = [
  { id: 'all', label: 'All (06)' },
  { id: 'cyber', label: 'Cyber & SOC' },
  { id: 'aviation', label: 'Aviation & IR' },
]

export default function Expertise() {
  const [domainFilter, setDomainFilter] = useState('all')
  const [activeStage, setActiveStage] = useState(0)

  const showCyber = domainFilter === 'all' || domainFilter === 'cyber'
  const showAviation = domainFilter === 'all' || domainFilter === 'aviation'

  return (
    <section id="expertise" className="relative py-20 lg:py-24 scroll-mt-20 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Header + Filter Switch */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <SectionReveal>
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="pill-label">
                  <span className="dot" />
                  04 · SECURITY CAPABILITIES
                </span>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.08}>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.02] font-grotesk uppercase">
                SECURITY <span className="grad-cyan">IN PRACTICE.</span>
              </h2>
            </SectionReveal>
          </div>

          <SectionReveal delay={0.14}>
            <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md">
              {filters.map((f) => {
                const selected = domainFilter === f.id
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setDomainFilter(f.id)}
                    className={`px-4 py-1.5 rounded-full font-mono text-xs tracking-wider uppercase transition-all cursor-pointer ${
                      selected
                        ? 'bg-cyan/20 text-cyan border border-cyan/45 shadow-[0_0_14px_rgba(0,212,255,0.2)]'
                        : 'text-slate-400 hover:text-white border border-transparent'
                    }`}
                  >
                    {f.label}
                  </button>
                )
              })}
            </div>
          </SectionReveal>
        </div>

        {/* ── VISUAL CAPABILITY MATRIX ── */}
        <div className="space-y-5">
          {/* TOP ROW: 01 SOC PIPELINE + 02 AVIATION RADAR */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* 01 · SECURITY OPERATIONS */}
            {showCyber && (
              <SectionReveal
                delay={0.08}
                className={domainFilter === 'cyber' ? 'lg:col-span-12' : 'lg:col-span-7'}
              >
                <div className="relative h-full hud-panel rounded-3xl p-6 overflow-hidden border-cyan/25 hover:border-cyan/45 transition-all flex flex-col justify-between gap-5">
                  <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-cyan to-transparent" />

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-cyan/15 border border-cyan/30 flex items-center justify-center text-cyan">
                        <Activity className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-mono text-[10px] text-cyan uppercase tracking-widest">
                          01 · SOC &amp; MONITORING
                        </div>
                        <h3 className="font-grotesk font-bold text-lg sm:text-xl text-white uppercase">
                          SECURITY OPERATIONS
                        </h3>
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-1.5 font-mono text-[10px] text-cyan px-2.5 py-1 rounded-full bg-cyan/10 border border-cyan/25">
                      <Radio className="w-3 h-3 animate-pulse" />
                      <span>PIPELINE</span>
                    </div>
                  </div>

                  {/* Interactive 6-Node Visual Flow */}
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3">
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                      {socWorkflow.map((item, idx) => {
                        const Icon = item.icon
                        const active = activeStage === idx
                        return (
                          <button
                            key={item.step}
                            type="button"
                            onClick={() => setActiveStage(idx)}
                            className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-2 ${
                              active
                                ? 'bg-cyan/20 border-cyan text-white shadow-[0_0_16px_rgba(0,212,255,0.28)]'
                                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-cyan/45'
                            }`}
                          >
                            <Icon className={`w-4 h-4 ${active ? 'text-cyan' : 'text-slate-400'}`} />
                            <span className="font-mono text-[10px] font-semibold tracking-wider">
                              {item.step}
                            </span>
                          </button>
                        )
                      })}
                    </div>

                    <div className="pt-2.5 border-t border-white/[0.07] font-mono text-xs text-slate-300 flex items-center gap-2">
                      <span className="text-cyan font-bold">[{socWorkflow[activeStage].step}]</span>
                      <span>{socWorkflow[activeStage].detail}</span>
                    </div>
                  </div>

                  {/* 4 KPI Visual Gauges */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {socMetrics.map((m) => (
                      <div key={m.code} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold" style={{ color: m.color }}>
                            {m.code}
                          </span>
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: m.color }} />
                        </div>
                        <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: m.fill, background: m.color }} />
                        </div>
                        <div className="text-[10px] text-slate-400 leading-tight">{m.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </SectionReveal>
            )}

            {/* 02 · AVIATION SECURITY */}
            {showAviation && (
              <SectionReveal
                delay={0.12}
                className={domainFilter === 'aviation' ? 'lg:col-span-6' : 'lg:col-span-5'}
              >
                <div className="relative h-full hud-panel rounded-3xl p-6 overflow-hidden border-emerald-400/25 hover:border-emerald-400/50 transition-all flex flex-col justify-between gap-4">
                  <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                        <Shield className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-mono text-[10px] text-emerald-400 uppercase tracking-widest">
                          02 · REGULATED AVSEC
                        </div>
                        <h3 className="font-grotesk font-bold text-lg sm:text-xl text-white uppercase">
                          AVIATION SECURITY
                        </h3>
                      </div>
                    </div>

                    {/* Visual AVSEC Radar */}
                    <svg viewBox="0 0 80 80" className="w-14 h-14 flex-shrink-0">
                      <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(16,185,129,0.22)" strokeDasharray="3 4" />
                      <circle cx="40" cy="40" r="22" fill="none" stroke="rgba(16,185,129,0.4)" />
                      <path d="M40 40 L40 6 A34 34 0 0 1 68 20 Z" fill="rgba(16,185,129,0.16)" />
                      <circle cx="40" cy="40" r="5" fill="#10B981" />
                    </svg>
                  </div>

                  {/* 6 Clean Visual Icon Tiles */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {avsecTiles.map((tile) => {
                      const Icon = tile.icon
                      return (
                        <div
                          key={tile.label}
                          className="p-3 rounded-xl bg-emerald-950/25 border border-emerald-500/20 hover:border-emerald-400/45 transition-colors flex items-center gap-2.5"
                        >
                          <div className="w-7 h-7 rounded-lg bg-emerald-500/15 flex items-center justify-center flex-shrink-0">
                            <Icon className="w-3.5 h-3.5 text-emerald-400" />
                          </div>
                          <span className="text-xs font-medium text-slate-100">{tile.label}</span>
                        </div>
                      )
                    })}
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between font-mono text-[11px] text-emerald-400">
                    <span>BCAS &amp; ICAO Regulated Ops</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                </div>
              </SectionReveal>
            )}

            {domainFilter === 'aviation' && (
              <SectionReveal delay={0.16} className="lg:col-span-6">
                <InvestigationCard />
              </SectionReveal>
            )}
          </div>

          {/* BOTTOM ROW: VISUAL LOGO STACKS & DIAGRAMS */}
          {showCyber && (
            <div
              className={`grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch ${
                domainFilter === 'cyber' ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
              }`}
            >
              {/* 03 · NETWORK & OS STACK (WITH OS LOGOS) */}
              <SectionReveal delay={0.14}>
                <div className="relative h-full hud-panel rounded-3xl p-5 overflow-hidden hover:border-cyan/40 transition-all flex flex-col justify-between gap-4">
                  <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-cyan to-transparent" />

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-base font-bold text-cyan">03</span>
                        <h3 className="font-grotesk font-bold text-sm sm:text-base text-white uppercase">
                          NETWORK &amp; OS
                        </h3>
                      </div>
                      <Network className="w-4 h-4 text-cyan" />
                    </div>

                    <div className="space-y-2">
                      {networkLayers.map((grp) => (
                        <div key={grp.layer} className="p-2.5 rounded-xl bg-black/35 border border-cyan/20 space-y-1.5">
                          <div className="font-mono text-[9px] text-cyan/80 tracking-widest">{grp.layer}</div>
                          <div className="flex flex-wrap gap-1">
                            {grp.items.map((item) => (
                              <span
                                key={item}
                                className="px-2 py-0.5 rounded bg-cyan/10 border border-cyan/25 font-mono text-[10px] text-cyan"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* OS Brand Logos */}
                  <div className="pt-3 border-t border-white/[0.06] grid grid-cols-2 gap-2">
                    <div className="px-2.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 flex items-center gap-2">
                      <img src="/logos/microsoft.svg" alt="Windows and Active Directory" className="w-4 h-4 flex-shrink-0" />
                      <span className="font-mono text-[10px] text-slate-200 truncate">Windows · AD</span>
                    </div>
                    <div className="px-2.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 flex items-center gap-2">
                      <img src="/logos/linux.svg" alt="Linux" className="w-4 h-4 flex-shrink-0" />
                      <span className="font-mono text-[10px] text-slate-200">Linux</span>
                    </div>
                  </div>
                </div>
              </SectionReveal>

              {/* 04 · SECURITY TOOLS (OFFICIAL BRAND LOGOS) */}
              <SectionReveal delay={0.18}>
                <div className="relative h-full hud-panel rounded-3xl p-5 overflow-hidden hover:border-violet/45 transition-all flex flex-col justify-between gap-4">
                  <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-violet to-transparent" />

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-base font-bold text-violet">04</span>
                        <h3 className="font-grotesk font-bold text-sm sm:text-base text-white uppercase">
                          SECURITY TOOLS
                        </h3>
                      </div>
                      <Terminal className="w-4 h-4 text-violet" />
                    </div>

                    {/* Visual Official Logo Tiles */}
                    <div className="grid grid-cols-2 gap-2">
                      {brandTools.map((t) => (
                        <div
                          key={t.name}
                          className={`p-2.5 rounded-xl bg-black/40 border border-white/10 hover:border-violet/45 transition-colors flex items-center justify-between gap-2 ${
                            t.wide ? 'col-span-2' : ''
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <div className="h-6 flex items-center justify-center flex-shrink-0">
                              <img
                                src={t.logo}
                                alt={`${t.name} logo`}
                                className={t.wide ? 'h-4 w-auto' : 'w-5 h-5 object-contain'}
                              />
                            </div>
                            {!t.wide && (
                              <span className="font-mono text-[11px] text-slate-100 truncate">{t.name}</span>
                            )}
                          </div>
                          <span className="font-mono text-[9px] text-violet uppercase flex-shrink-0">{t.role}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Additional Tool Badges */}
                  <div className="pt-3 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                    {extraTools.map((t) => (
                      <span
                        key={t.name}
                        className="px-2 py-1 rounded-lg bg-white/[0.04] border border-white/10 font-mono text-[10px] text-slate-200 inline-flex items-center gap-1"
                      >
                        <span>{t.name}</span>
                        <span className="text-violet text-[9px]">· {t.role}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </SectionReveal>

              {/* 05 · SECURITY FRAMEWORKS (VISUAL PHASE GRAPHICS) */}
              <SectionReveal delay={0.22}>
                <div className="relative h-full hud-panel rounded-3xl p-5 overflow-hidden border-violet/25 hover:border-violet/50 transition-all flex flex-col justify-between gap-3">
                  <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-violet to-transparent" />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-base font-bold text-violet">05</span>
                      <h3 className="font-grotesk font-bold text-sm sm:text-base text-white uppercase">
                        FRAMEWORKS
                      </h3>
                    </div>
                    <Layers className="w-4 h-4 text-violet" />
                  </div>

                  {/* MITRE ATT&CK Visual Triad */}
                  <div className="p-2.5 rounded-xl bg-violet/10 border border-violet/25 space-y-1.5">
                    <div className="font-grotesk font-bold text-xs text-white">MITRE ATT&amp;CK</div>
                    <div className="grid grid-cols-3 gap-1 font-mono text-[9px] text-slate-200 text-center">
                      <div className="py-1 rounded bg-black/40 border border-violet/25">Tactics</div>
                      <div className="py-1 rounded bg-black/40 border border-violet/25">Techniques</div>
                      <div className="py-1 rounded bg-black/40 border border-violet/25">Procedures</div>
                    </div>
                  </div>

                  {/* Cyber Kill Chain Connected Flow */}
                  <div className="p-2.5 rounded-xl bg-black/35 border border-white/10 space-y-1.5">
                    <div className="font-grotesk font-bold text-xs text-white">Cyber Kill Chain</div>
                    <div className="flex flex-wrap items-center gap-1">
                      {killChain.map((stage, i) => (
                        <div key={stage} className="flex items-center gap-0.5">
                          <span className="px-1.5 py-0.5 rounded bg-cyan/10 border border-cyan/25 font-mono text-[9px] text-cyan">
                            {stage}
                          </span>
                          {i < killChain.length - 1 && <ChevronRight className="w-2.5 h-2.5 text-slate-500" />}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* IR Lifecycle 4-Phase Grid */}
                  <div className="p-2.5 rounded-xl bg-black/35 border border-white/10 space-y-1.5">
                    <div className="font-grotesk font-bold text-xs text-white">IR Lifecycle</div>
                    <div className="grid grid-cols-2 gap-1 font-mono text-[9px] text-slate-200">
                      {irPhases.map((p) => (
                        <div key={p} className="px-2 py-1 rounded bg-white/[0.04] truncate">
                          {p}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </SectionReveal>

              {/* 06 · INVESTIGATION & IR (VISUAL 4-STEP EVIDENCE FLOW) */}
              {domainFilter === 'all' && (
                <SectionReveal delay={0.26}>
                  <InvestigationCard />
                </SectionReveal>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function InvestigationCard() {
  return (
    <div className="relative h-full hud-panel rounded-3xl p-5 overflow-hidden hover:border-emerald-400/40 transition-all flex flex-col justify-between gap-4">
      <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-mono text-base font-bold text-emerald-400">06</span>
            <h3 className="font-grotesk font-bold text-sm sm:text-base text-white uppercase">
              INVESTIGATION
            </h3>
          </div>
          <Search className="w-4 h-4 text-emerald-400" />
        </div>

        {/* Visual 4-Step Connected Evidence Lifecycle */}
        <div className="relative pl-4 space-y-2.5">
          <div className="absolute left-[11px] top-3 bottom-3 w-px bg-emerald-400/35" />
          {investigationFlow.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.step}
                className="relative p-2.5 rounded-xl bg-black/35 border border-emerald-500/20 flex items-center gap-2.5"
              >
                <span className="absolute -left-[13px] w-2 h-2 rounded-full bg-emerald-400" />
                <div className="w-7 h-7 rounded-lg bg-emerald-500/15 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div>
                  <div className="font-mono text-[9px] text-emerald-400 font-bold">STEP {item.step}</div>
                  <div className="text-xs font-medium text-slate-100 leading-tight">{item.label}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="pt-3 border-t border-white/[0.06] font-mono text-[10px] text-emerald-400 flex items-center justify-between">
        <span>Evidence &amp; Root Cause</span>
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
      </div>
    </div>
  )
}
