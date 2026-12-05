import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Shield, Plane, Award, Terminal, Sparkles, Radio, ArrowUpRight } from 'lucide-react'
import SectionReveal from './SectionReveal'

// ── 4 Factual Key Statistics ───────────────────
const keyStats = [
  {
    target: 4,
    suffix: '+',
    label: 'YEARS',
    sublabel: 'Aviation Security Ops',
    icon: Plane,
    color: '#00D4FF',
  },
  {
    target: 3,
    suffix: '',
    label: 'CARRIERS',
    sublabel: 'IndiGo · Vistara · Air India',
    icon: Shield,
    color: '#8B5CF6',
  },
  {
    target: 70,
    suffix: '+',
    label: 'CYBER LABS',
    sublabel: 'TryHackMe · Top 10%',
    icon: Terminal,
    color: '#00D4FF',
  },
  {
    target: 12,
    suffix: '',
    label: 'SKILL BADGES',
    sublabel: 'TryHackMe Security',
    icon: Award,
    color: '#10B981',
  },
]

const scrollToSection = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

function Counter({ target, suffix = '', duration = 1600 }) {
  const [n, setN] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.05 })
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current) return
    started.current = true
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      const ease = p === 1 ? 1 : 1 - Math.pow(2, -10 * p)
      setN(Math.round(ease * target))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, target, duration])

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}

export default function Story() {
  const sectionRef = useRef(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.5 })
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.5 })

  const cardX = useTransform(smoothX, (v) => v * 0.55)
  const cardY = useTransform(smoothY, (v) => v * 0.55)
  const panelX = useTransform(smoothX, (v) => v * 0.25)
  const panelY = useTransform(smoothY, (v) => v * 0.25)

  const handleMouseMove = (e) => {
    if (!sectionRef.current || !window.matchMedia('(pointer: fine)').matches) return
    const { clientX, clientY } = e
    const { innerWidth, innerHeight } = window
    mouseX.set((clientX / innerWidth - 0.5) * 14)
    mouseY.set((clientY / innerHeight - 0.5) * 14)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section
      id="about"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative py-20 lg:py-24 scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="mb-10 lg:mb-12">
          <SectionReveal>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="pill-label">
                <span className="dot" />
                02 · INTRO &amp; STORY
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 uppercase tracking-widest">
                <Radio className="w-3.5 h-3.5 text-cyan animate-pulse" />
                AVSEC OPS PROFILE // ACTIVE
              </span>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.02] font-grotesk uppercase">
              SECURITY<br />
              WITH <span className="grad-cyan">PURPOSE.</span>
            </h2>
          </SectionReveal>
        </div>

        {/* Asymmetric Profile Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mb-12">
          {/* LEFT COLUMN: Portrait & Philosophy */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
            <SectionReveal delay={0.18} className="w-full h-full flex justify-center lg:justify-start">
              <motion.div
                className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-[440px] h-full flex flex-col justify-between"
                style={{ x: cardX, y: cardY }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-cyan/20 via-violet/15 to-transparent rounded-[36px] blur-2xl opacity-60 pointer-events-none" />

                {/* Glass Profile Frame */}
                <div className="relative hud-panel rounded-[32px] p-6 sm:p-7 overflow-hidden group flex-1 flex flex-col justify-between">
                  {/* Subtle Radar Coordinates */}
                  <div className="absolute inset-0 pointer-events-none opacity-20">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="50%" cy="50%" r="140" fill="none" stroke="rgba(0,212,255,0.35)" strokeWidth="1" strokeDasharray="4 6" />
                      <circle cx="50%" cy="50%" r="80" fill="none" stroke="rgba(0,212,255,0.25)" strokeWidth="1" />
                      <line x1="0" y1="50%" x2="100%" y2="50%" stroke="rgba(0,212,255,0.18)" strokeWidth="1" strokeDasharray="3 5" />
                      <line x1="50%" y1="0" x2="50%" y2="100%" stroke="rgba(0,212,255,0.18)" strokeWidth="1" strokeDasharray="3 5" />
                    </svg>
                  </div>

                  {/* Top Profile Header */}
                  <div className="relative z-10 flex items-center justify-between pb-3 border-b border-white/10 font-mono text-[11px] text-slate-400">
                    <div className="flex items-center gap-2 text-cyan font-medium">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      SEC-ID: AVSEC-2026
                    </div>
                    <span className="text-slate-400 tracking-wider">CLEARANCE · ACTIVE</span>
                  </div>

                  {/* Portrait Container */}
                  <div className="relative pt-6 pb-2 flex justify-center items-end min-h-[360px] sm:min-h-[400px] lg:min-h-[420px] overflow-hidden">
                    <motion.div
                      className="absolute top-6 left-2 right-2 h-[2px] bg-gradient-to-r from-transparent via-cyan/75 to-transparent pointer-events-none z-20"
                      animate={{
                        y: [0, 340, 0],
                        opacity: [0.25, 0.85, 0.25],
                      }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />

                    <img
                      src="/assets/about_section.png"
                      alt="Syed Mehaboob - Aviation Security Professional"
                      className="h-[370px] sm:h-[410px] lg:h-[440px] w-auto object-contain object-bottom drop-shadow-[0_20px_45px_rgba(0,0,0,0.9)] filter brightness-[1.03] contrast-[1.02] transition-transform duration-500 group-hover:scale-[1.02] z-10"
                      onError={(e) => {
                        e.currentTarget.onerror = null
                        e.currentTarget.src = '/assets/hero_center.png'
                      }}
                    />
                  </div>

                  {/* Bottom Operational Bar */}
                  <div className="relative z-10 pt-3.5 border-t border-white/10 flex items-center justify-between font-mono text-[11px]">
                    <span className="text-white font-grotesk font-bold tracking-wider">AIR INDIA AVSEC</span>
                    <span className="text-cyan font-medium">REGULATED OPS</span>
                  </div>
                </div>

                {/* Philosophy Statement */}
                <div className="mt-4 hud-panel-accent rounded-2xl p-5 relative overflow-hidden">
                  <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-cyan via-violet to-emerald-400 rounded-l-2xl" />
                  <div className="flex items-start gap-3 pl-2">
                    <Shield className="w-5 h-5 text-cyan flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[10px] font-mono text-cyan uppercase tracking-wider mb-1">
                        Operational Philosophy
                      </div>
                      <p className="text-white font-grotesk text-xs sm:text-sm font-medium leading-relaxed">
                        “SECURITY IS BUILT THROUGH VIGILANCE, DISCIPLINE, AND CONTINUOUS LEARNING.”
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </SectionReveal>
          </div>

          {/* RIGHT COLUMN: Identity Telemetry, Story, Cyber Transition */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            {/* Identity & Transition Matrix */}
            <SectionReveal delay={0.22}>
              <motion.div
                className="hud-panel rounded-3xl p-6 sm:p-7 space-y-5"
                style={{ x: panelX, y: panelY }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white font-grotesk tracking-tight">
                      SYED MEHABOOB
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
                      <span className="font-mono text-xs sm:text-sm text-cyan font-medium tracking-wide uppercase">
                        Aviation Security Professional
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToSection('journey')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 hover:border-cyan/40 text-xs font-mono text-slate-300 hover:text-cyan transition-colors cursor-pointer self-start sm:self-auto"
                  >
                    <span>VIEW CAREER LOG</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Compact Operational Telemetry Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-2xl bg-white/[0.025] border border-white/[0.08]">
                    <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">Current Unit</div>
                    <div className="font-grotesk font-bold text-sm text-emerald-400 mt-1">Air India Ltd</div>
                    <div className="text-xs text-slate-300 mt-0.5">Assoc. Senior Security Officer</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/[0.025] border border-white/[0.08]">
                    <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">Domain Focus</div>
                    <div className="font-grotesk font-bold text-sm text-cyan mt-1">AVSEC → SOC Defense</div>
                    <div className="text-xs text-slate-300 mt-0.5">Physical &amp; Cyber Triage</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/[0.025] border border-white/[0.08]">
                    <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">Base Sector</div>
                    <div className="font-grotesk font-bold text-sm text-white mt-1">Hyderabad, India</div>
                    <div className="text-xs text-slate-300 mt-0.5">BCAS &amp; ICAO Standards</div>
                  </div>
                </div>
              </motion.div>
            </SectionReveal>

            {/* The Journey */}
            <SectionReveal delay={0.3}>
              <motion.div
                className="hud-panel rounded-3xl p-6 sm:p-7 space-y-4"
                style={{ x: panelX, y: panelY }}
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2 text-white font-grotesk font-bold text-lg tracking-tight uppercase">
                    <span className="w-2 h-2 rounded-sm bg-cyan" />
                    OPERATIONAL BRIEF
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 uppercase tracking-widest">
                    Security Operations
                  </span>
                </div>

                <div className="space-y-3.5 text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                  <p>
                    I'm <strong className="text-white font-semibold">Syed Mehaboob</strong>, an{' '}
                    <span className="text-cyan font-medium">Aviation Security Professional</span> operating in high-compliance,
                    regulated airport environments across India's leading carriers.
                  </p>
                  <p>
                    My day-to-day operational work spans access control, active surveillance, threat identification, incident
                    handling, evidence-based investigations, security documentation, regulatory audit readiness, and
                    participation in live emergency response drills and simulations.
                  </p>
                </div>
              </motion.div>
            </SectionReveal>

            {/* Cybersecurity Development */}
            <SectionReveal delay={0.38}>
              <motion.div
                className="hud-panel-accent rounded-3xl p-6 sm:p-7 space-y-4"
                style={{ x: panelX, y: panelY }}
              >
                <div className="flex items-center justify-between border-b border-cyan/20 pb-3">
                  <div className="flex items-center gap-2 text-cyan font-grotesk font-bold text-base sm:text-lg tracking-tight uppercase">
                    <Sparkles className="w-4 h-4 text-cyan" />
                    CYBERSECURITY TRANSITION
                  </div>
                  <span className="font-mono text-[11px] text-cyan/80 uppercase tracking-widest">
                    AVSEC → Cyber Ops
                  </span>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                  Translating physical threat detection and incident escalation discipline into defensive cybersecurity
                  through the{' '}
                  <button
                    type="button"
                    onClick={() => scrollToSection('certifications')}
                    className="text-cyan font-medium px-2.5 py-0.5 rounded-lg bg-cyan/15 border border-cyan/30 hover:bg-cyan/25 hover:border-cyan/60 transition-colors inline-block my-0.5 cursor-pointer"
                  >
                    Google Cybersecurity Certificate
                  </button>
                  ,{' '}
                  <button
                    type="button"
                    onClick={() => scrollToSection('certifications')}
                    className="text-violet font-medium px-2.5 py-0.5 rounded-lg bg-violet/15 border border-violet/35 hover:bg-violet/25 hover:border-violet/60 transition-colors inline-block my-0.5 cursor-pointer"
                  >
                    ISC2 Certified in Cybersecurity (CC)
                  </button>
                  ,{' '}
                  <button
                    type="button"
                    onClick={() => scrollToSection('certifications')}
                    className="text-cyan font-medium px-2.5 py-0.5 rounded-lg bg-cyan/15 border border-cyan/30 hover:bg-cyan/25 hover:border-cyan/60 transition-colors inline-block my-0.5 cursor-pointer"
                  >
                    TryHackMe SOC Level 1
                  </button>{' '}
                  labs, and industry incident simulations.
                </p>
              </motion.div>
            </SectionReveal>
          </div>
        </div>

        {/* Key Metrics Row */}
        <SectionReveal delay={0.45}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {keyStats.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="hud-panel p-5 rounded-2xl transition-all duration-300 hover:border-cyan/35 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                        style={{
                          background: `${stat.color}18`,
                          color: stat.color,
                        }}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">
                        0{idx + 1}
                      </span>
                    </div>

                    <div
                      className="text-3xl sm:text-4xl font-bold font-grotesk tracking-tight leading-none mb-1.5"
                      style={{ color: stat.color }}
                    >
                      <Counter target={stat.target} suffix={stat.suffix} />
                    </div>

                    <div className="text-xs font-bold text-white uppercase tracking-wider font-grotesk">
                      {stat.label}
                    </div>
                  </div>

                  <div className="text-[11px] font-mono text-slate-400 mt-3 pt-2.5 border-t border-white/[0.06] leading-tight">
                    {stat.sublabel}
                  </div>
                </div>
              )
            })}
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
