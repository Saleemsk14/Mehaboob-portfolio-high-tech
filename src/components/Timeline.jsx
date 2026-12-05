import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Plane, Shield } from 'lucide-react'
import SectionReveal from './SectionReveal'

const experiences = [
  {
    id: 'indigo',
    company: 'InterGlobe Aviation (IndiGo)',
    role: 'Security Officer',
    period: 'Dec 2021 – May 2023',
    isCurrent: false,
    color: '#00D4FF',
    colorDim: 'rgba(0, 212, 255,',
    keyPoints: [
      'Continuous monitoring and surveillance of departure halls',
      'Identifying potential threats',
      'Reviewing contingency plans including bomb threat and hijack scenarios',
    ],
    fullResponsibilities: [
      'Continuous monitoring and surveillance of departure halls',
      'Identifying potential threats',
      'Reviewing contingency plans including bomb threat and hijack scenarios',
      'Coordinating with law enforcement and emergency services',
      'Ensuring adherence to security policies and regulatory requirements',
    ],
  },
  {
    id: 'vistara',
    company: 'Tata SIA Airlines (Vistara)',
    role: 'Security Executive',
    period: 'May 2023 – Nov 2024',
    isCurrent: false,
    color: '#8B5CF6',
    colorDim: 'rgba(139, 92, 246,',
    keyPoints: [
      'Risk assessments and threat identification',
      'Identifying unauthorized access and policy violations',
      'Participating in incident response simulations and drills',
    ],
    fullResponsibilities: [
      'Risk assessments and threat identification',
      'Identifying unauthorized access and policy violations',
      'Participating in incident response simulations and drills',
      'Enforcing aircraft physical access control',
      'Documenting incidents and actions for compliance and audit purposes',
    ],
  },
  {
    id: 'airindia',
    company: 'Air India Ltd',
    role: 'Associate – Senior Security Officer',
    period: 'Nov 2024 – Present',
    isCurrent: true,
    color: '#10B981',
    colorDim: 'rgba(16, 185, 129,',
    keyPoints: [
      'Protecting physical assets and personnel',
      'Maintaining strict access control',
      'Preparing daily shift reports',
      'Conducting investigations & audit readiness',
    ],
    fullResponsibilities: [
      'Protecting physical assets and personnel',
      'Maintaining strict access control',
      'Preparing daily shift reports',
      'Participating in incident response drills and simulations',
      'Conducting investigations',
      'Collecting evidence',
      'Preparing incident reports',
      'Maintaining documentation and operational workbooks for audit readiness',
      'Assisting in regulatory audits and compliance assessments',
    ],
  },
]

function CareerCard({ exp, index, isExpanded, onToggle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.55, delay: 0.12 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="flex-1 flex flex-col"
    >
      <div
        className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hud-panel ${
          exp.isCurrent ? 'border-emerald-400/35' : 'hover:border-white/20'
        } ${isExpanded ? 'ring-1 ring-cyan/40' : ''}`}
      >
        <div
          className="absolute top-0 left-8 right-8 h-[2px] rounded-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${exp.color}, transparent)`,
          }}
        />

        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-slate-400 uppercase">
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  background: exp.color,
                  boxShadow: `0 0 8px ${exp.colorDim}0.9)`,
                }}
              />
              <span>NODE 0{index + 1}</span>
            </div>

            {exp.isCurrent ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 font-mono text-[10px] font-semibold text-emerald-300 tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                CURRENT
              </span>
            ) : (
              <span className="font-mono text-[11px] text-slate-400 tracking-wider">
                {exp.period}
              </span>
            )}
          </div>

          <h3 className="font-grotesk font-bold text-xl sm:text-2xl text-white tracking-tight leading-snug mb-1">
            {exp.company}
          </h3>

          <div className="font-sans font-semibold text-sm sm:text-base mb-1" style={{ color: exp.color }}>
            {exp.role}
          </div>

          {exp.isCurrent && (
            <div className="font-mono text-[11px] text-slate-400 mb-3">
              {exp.period}
            </div>
          )}

          <div className="h-px bg-white/10 my-4" />

          <div className="space-y-2.5">
            {(!isExpanded ? exp.keyPoints : exp.fullResponsibilities).map((resp, i) => (
              <motion.div
                key={i}
                initial={isExpanded && i >= exp.keyPoints.length ? { opacity: 0, y: 8 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: i * 0.035 }}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 font-light leading-relaxed"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                  style={{ background: exp.color }}
                />
                <span>{resp}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="pt-5 mt-5 border-t border-white/[0.06]">
          <button
            onClick={onToggle}
            className="w-full py-2.5 px-4 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/20 text-slate-200 font-mono text-xs font-medium tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer group/btn"
          >
            <span>{isExpanded ? 'HIDE FULL SCOPE' : 'VIEW FULL SCOPE'}</span>
            <span
              className="transition-transform duration-300 group-hover/btn:translate-x-1"
              style={{ color: exp.color }}
            >
              {isExpanded ? '↑' : '→'}
            </span>
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default function Timeline() {
  const sectionRef = useRef(null)
  const sectionInView = useInView(sectionRef, { once: true, margin: '-80px' })
  const [expandedCard, setExpandedCard] = useState(null)

  const handleToggle = (id) => {
    setExpandedCard((prev) => (prev === id ? null : id))
  }

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative py-20 lg:py-24 scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <SectionReveal>
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="pill-label">
                <span className="dot" />
                03 · CAREER JOURNEY
              </span>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.02] font-grotesk uppercase mb-4">
              FOUR YEARS <span className="grad-cyan">IN FLIGHT OPS.</span>
            </h2>
          </SectionReveal>

          <SectionReveal delay={0.18}>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
              Progressive aviation security leadership across three major Indian carriers — from departure hall
              surveillance to regulated compliance audits and investigations.
            </p>
          </SectionReveal>
        </div>

        {/* Horizontal Route Visualizer */}
        <div className="relative mb-10 hidden md:block">
          <div className="absolute top-[22px] left-[15%] right-[15%] h-[2px] bg-white/10 z-0">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={sectionInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="h-full bg-gradient-to-r from-cyan via-violet to-emerald-400 shadow-[0_0_12px_rgba(0,212,255,0.6)]"
            />
          </div>

          <div className="grid grid-cols-3 gap-8 relative z-10">
            <div className="flex flex-col items-center text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={sectionInView ? { scale: 1 } : {}}
                transition={{ duration: 0.45, delay: 0.25 }}
                className="w-11 h-11 rounded-full bg-[#030714] border-2 border-cyan flex items-center justify-center text-cyan shadow-[0_0_15px_rgba(0,212,255,0.45)] mb-3"
              >
                <Plane className="w-5 h-5" />
              </motion.div>
              <div className="font-grotesk font-bold text-white text-base">INDIGO</div>
              <div className="font-mono text-xs text-slate-400">2021 – 2023</div>
            </div>

            <div className="flex flex-col items-center text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={sectionInView ? { scale: 1 } : {}}
                transition={{ duration: 0.45, delay: 0.5 }}
                className="w-11 h-11 rounded-full bg-[#030714] border-2 border-violet flex items-center justify-center text-violet shadow-[0_0_15px_rgba(139,92,246,0.45)] mb-3"
              >
                <Shield className="w-5 h-5" />
              </motion.div>
              <div className="font-grotesk font-bold text-white text-base">VISTARA</div>
              <div className="font-mono text-xs text-slate-400">2023 – 2024</div>
            </div>

            <div className="flex flex-col items-center text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={sectionInView ? { scale: 1 } : {}}
                transition={{ duration: 0.45, delay: 0.75 }}
                className="w-11 h-11 rounded-full bg-[#030714] border-2 border-emerald-400 flex items-center justify-center text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.6)] mb-3 relative"
              >
                <Plane className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
              </motion.div>
              <div className="font-grotesk font-bold text-white text-base flex items-center gap-1.5">
                AIR INDIA
                <span className="text-[10px] font-mono text-emerald-400 font-medium px-1.5 py-0.5 rounded bg-emerald-400/10 border border-emerald-400/30">
                  CURRENT
                </span>
              </div>
              <div className="font-mono text-xs text-slate-400">2024 – PRESENT</div>
            </div>
          </div>
        </div>

        {/* Career Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start">
          {experiences.map((exp, idx) => (
            <CareerCard
              key={exp.id}
              exp={exp}
              index={idx}
              isExpanded={expandedCard === exp.id}
              onToggle={() => handleToggle(exp.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
