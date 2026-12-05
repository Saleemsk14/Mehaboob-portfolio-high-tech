import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SectionReveal from './SectionReveal'

const simulationData = [
  {
    id: 'mastercard',
    num: '01',
    company: 'MASTERCARD',
    title: 'Cybersecurity Virtual Experience Program',
    platform: 'Forage',
    badge: 'VIRTUAL EXPERIENCE / JOB SIMULATION',
    color: '#00D4FF',
    summary:
      'Analyzed phishing simulations, assessed risks, recommended mitigation strategies, and applied incident response and reporting concepts.',
    workflow: ['PHISHING', 'RISK ANALYSIS', 'INCIDENT RESPONSE'],
    expandedDetails: [
      'Phishing simulation analysis',
      'Risk assessment',
      'Mitigation recommendations',
      'Incident response concepts',
      'Incident reporting concepts',
    ],
  },
  {
    id: 'telstra',
    num: '02',
    company: 'TELSTRA',
    title: 'Cybersecurity Job Simulation',
    platform: 'Forage',
    badge: 'VIRTUAL EXPERIENCE / JOB SIMULATION',
    color: '#8B5CF6',
    summary:
      'Investigated simulated malware incidents, performed impact analysis and mitigation steps, and conducted post-incident review and documentation.',
    workflow: ['MALWARE', 'IMPACT ANALYSIS', 'MITIGATION'],
    expandedDetails: [
      'Simulated malware investigation',
      'Impact analysis',
      'Mitigation steps',
      'Post-incident review',
      'Documentation',
    ],
  },
]

export default function Simulations() {
  const [expandedCard, setExpandedCard] = useState(null)

  const toggleExpand = (id) => {
    setExpandedCard((prev) => (prev === id ? null : id))
  }

  return (
    <section id="simulations" className="relative py-20 lg:py-24 scroll-mt-20 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <SectionReveal>
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="pill-label">
                <span className="dot" />
                07 · CYBERSECURITY EXPERIENCE
              </span>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.02] font-grotesk uppercase mb-4">
              PRACTICAL<br />
              <span className="grad-cyan">EXPOSURE.</span>
            </h2>
          </SectionReveal>

          <SectionReveal delay={0.18}>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
              Hands-on incident triage and defensive cybersecurity experience through industry-based virtual simulations.
            </p>
          </SectionReveal>
        </div>

        {/* Simulation Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-start">
          {simulationData.map((sim, index) => {
            const isExpanded = expandedCard === sim.id

            return (
              <SectionReveal key={sim.id} delay={0.15 + index * 0.08}>
                <div
                  className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between hud-panel transition-all duration-300 group ${
                    isExpanded ? 'border-cyan/40 shadow-[0_20px_50px_rgba(0,212,255,0.12)]' : 'hover:border-white/25 hover:-translate-y-1'
                  }`}
                >
                  <div
                    className="absolute top-0 left-8 right-8 h-[2px] rounded-full"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${sim.color}, transparent)`,
                    }}
                  />

                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <span
                            className="font-mono text-xs font-bold tracking-widest uppercase"
                            style={{ color: sim.color }}
                          >
                            {sim.company}
                          </span>
                          <span className="text-slate-500">•</span>
                          <span className="font-mono text-[11px] text-slate-400 font-semibold tracking-wider">
                            {sim.platform}
                          </span>
                        </div>

                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 font-mono text-[10px] text-slate-300 uppercase tracking-wider font-semibold mb-2">
                          {sim.badge}
                        </span>

                        <h3 className="font-grotesk font-bold text-xl sm:text-2xl text-white tracking-tight leading-snug">
                          {sim.title}
                        </h3>
                      </div>

                      <span
                        className="text-3xl sm:text-4xl font-bold font-grotesk leading-none opacity-40 group-hover:opacity-80 transition-opacity"
                        style={{ color: sim.color }}
                      >
                        {sim.num}
                      </span>
                    </div>

                    <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed mb-5">
                      {sim.summary}
                    </p>

                    <div className="p-3.5 sm:p-4 rounded-2xl bg-black/40 border border-white/10 mb-5">
                      <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-2.5 font-semibold">
                        Simulation Security Workflow
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {sim.workflow.map((step, idx) => (
                          <div key={step} className="flex items-center gap-2">
                            <span
                              className="px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold"
                              style={{
                                background: `${sim.color}18`,
                                color: sim.color,
                                border: `1px solid ${sim.color}35`,
                              }}
                            >
                              {step}
                            </span>
                            {idx < sim.workflow.length - 1 && (
                              <ArrowRight className="w-3 h-3 text-slate-500 flex-shrink-0" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pt-3 pb-2 border-t border-white/10 space-y-2 mb-4">
                            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-semibold">
                              Hands-On Activity Scope
                            </span>
                            <div className="space-y-1.5">
                              {sim.expandedDetails.map((detail, idx) => (
                                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
                                  <span
                                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                                    style={{ backgroundColor: sim.color }}
                                  />
                                  <span>{detail}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="pt-4 border-t border-white/[0.06]">
                    <button
                      onClick={() => toggleExpand(sim.id)}
                      className="w-full py-2.5 px-4 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/25 text-slate-200 font-mono text-xs font-medium tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer group/btn hover:text-white"
                    >
                      <span>{isExpanded ? 'HIDE SCOPE' : 'VIEW SCOPE'}</span>
                      <motion.span
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        style={{ color: sim.color }}
                      >
                        ↓
                      </motion.span>
                    </button>
                  </div>
                </div>
              </SectionReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
