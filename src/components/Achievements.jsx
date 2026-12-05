import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plane, X } from 'lucide-react'
import SectionReveal from './SectionReveal'

const recognitionCards = [
  {
    id: 'bcas',
    issuer: 'BCAS',
    title: 'Special Recognition Badge',
    monogram: 'BCAS',
    points: [
      'Awarded by Bureau of Civil Aviation Security',
      'Recognized for strict regulatory compliance',
      'Operational excellence in airport security',
    ],
  },
  {
    id: 'bluehat',
    issuer: 'Microsoft BlueHat India',
    title: 'MSRC Participation',
    logo: '/logos/microsoft.svg',
    logoAlt: 'Microsoft official logo',
    points: [
      'Invited to Microsoft BlueHat India (MSRC)',
      'Earned official MSRC participation badge',
      'Engaged with security research community',
    ],
  },
  {
    id: 'shield',
    issuer: 'Telangana Cyber Bureau',
    title: 'Shield Programme Delegate',
    monogram: 'SHIELD',
    points: [
      'Active delegate in Shield Programme',
      'Organized by Telangana Cybersecurity Bureau',
      'Focused on cyber defense & awareness',
    ],
  },
  {
    id: 'tryhackme',
    issuer: 'TryHackMe',
    title: 'Top 10% Platform Ranking',
    logo: '/logos/tryhackme.svg',
    logoAlt: 'TryHackMe official logo',
    points: [
      'Ranked in Top 10% globally on TryHackMe',
      '70+ hands-on security labs completed',
      'Earned 12 cybersecurity skill badges',
    ],
  },
]

export default function Achievements() {
  const [isWingsModalOpen, setIsWingsModalOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsWingsModalOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <section id="achievements" className="relative py-20 lg:py-24 scroll-mt-20 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <SectionReveal>
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="pill-label">
                <span className="dot" />
                06 · ACHIEVEMENTS &amp; RECOGNITION
              </span>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.02] font-grotesk uppercase mb-4">
              RECOGNITION<br />
              <span className="grad-cyan">EARNED IN THE FIELD.</span>
            </h2>
          </SectionReveal>

          <SectionReveal delay={0.18}>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
              Milestones and formal recognition across civil aviation security operations and cybersecurity learning.
            </p>
          </SectionReveal>
        </div>

        {/* Centerpiece Feature: WINGS INDIA 2026 (Unchanged) */}
        <SectionReveal delay={0.2}>
          <div
            onClick={() => setIsWingsModalOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setIsWingsModalOpen(true)
              }
            }}
            className="relative rounded-3xl p-7 sm:p-10 mb-8 sm:mb-10 hud-panel-accent overflow-hidden cursor-pointer group hover:border-cyan/60 transition-all duration-400 hover:-translate-y-1"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan to-transparent" />

            {/* Subtle Runway Backdrop */}
            <div
              className="absolute right-0 top-0 bottom-0 w-2/3 pointer-events-none opacity-20 hidden md:block"
              style={{
                backgroundImage: 'url(/images/runway-bg.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                maskImage: 'linear-gradient(to left, black 10%, transparent 90%)',
                WebkitMaskImage: 'linear-gradient(to left, black 10%, transparent 90%)',
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan/15 border border-cyan/30 font-mono text-[10px] font-bold text-cyan tracking-widest uppercase">
                    <Plane className="w-3 h-3 text-cyan" />
                    INTERNATIONAL AVIATION EXHIBITION
                  </span>
                  <span className="font-mono text-[11px] text-slate-400 tracking-wider">
                    HYDERABAD · ASIA'S LARGEST CIVIL AVIATION EVENT
                  </span>
                </div>

                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-grotesk tracking-tight leading-none">
                  WINGS INDIA 2026
                </h3>

                <div className="text-lg sm:text-xl font-bold font-grotesk text-cyan tracking-wide flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
                  SECURITY REPRESENTATIVE
                </div>

                <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed max-w-2xl pt-1">
                  Executed real-time threat assessments and risk mitigation strategies during a high-profile international
                  exhibition, aligning field security operations with comprehensive organizational defense frameworks.
                </p>
              </div>

              <div className="lg:col-span-4 flex lg:justify-end">
                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan/15 border border-cyan/35 text-cyan font-mono text-xs font-semibold tracking-wider group-hover:bg-cyan/25 group-hover:border-cyan/60 transition-all">
                  <span>VIEW OPERATIONAL BRIEF</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* Compact Recognition Cards Grid (Logo + 3 Key Points) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {recognitionCards.map((item, idx) => (
            <SectionReveal key={item.id} delay={0.22 + idx * 0.05} className="h-full">
              <article
                className="relative h-full rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 group border border-sky-400/15 hover:border-cyan/45 backdrop-blur-xl"
                style={{
                  background: 'linear-gradient(155deg, rgba(10, 22, 48, 0.82) 0%, rgba(5, 11, 28, 0.88) 100%)',
                  boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(125, 211, 252, 0.08)',
                }}
              >
                <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-sky-400/45 to-transparent" />

                <div>
                  <div className="mb-4">
                    {item.logo ? (
                      <div className="w-11 h-11 rounded-xl bg-white/[0.95] border border-white/20 p-2 flex items-center justify-center shadow-sm">
                        <img
                          src={item.logo}
                          alt={item.logoAlt}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="inline-flex h-11 px-3.5 rounded-xl bg-sky-950/70 border border-sky-400/25 items-center justify-center font-mono text-xs font-bold tracking-wider text-sky-200">
                        {item.monogram}
                      </div>
                    )}
                  </div>

                  <div className="font-mono text-[11px] font-medium text-sky-300/90 uppercase tracking-wider mb-1">
                    {item.issuer}
                  </div>
                  <h4 className="font-grotesk font-bold text-base sm:text-lg text-white leading-snug tracking-tight mb-3">
                    {item.title}
                  </h4>
                </div>

                {/* Three Important Points */}
                <ul className="pt-3 border-t border-white/[0.08] space-y-1.5">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs text-slate-300 font-light leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan/80 mt-1.5 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>

      {/* WINGS INDIA 2026 Modal (Unchanged) */}
      <AnimatePresence>
        {isWingsModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsWingsModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 18 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-[#060c1c] border border-cyan/35 p-6 sm:p-8 shadow-[0_25px_80px_rgba(0,212,255,0.2)] overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan to-transparent" />

              <button
                onClick={() => setIsWingsModalOpen(false)}
                aria-label="Close modal"
                className="absolute top-6 right-6 w-9 h-9 rounded-full border border-white/10 bg-white/5 hover:bg-white/15 text-slate-400 hover:text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-6 pr-10">
                <div className="flex items-center gap-2 text-cyan font-mono text-xs tracking-widest uppercase mb-1">
                  <Plane className="w-3.5 h-3.5" />
                  <span>INTERNATIONAL CIVIL AVIATION EVENT</span>
                </div>
                <h3 className="font-grotesk font-bold text-3xl text-white tracking-tight">
                  WINGS INDIA 2026
                </h3>
                <div className="text-sm font-bold font-grotesk text-cyan mt-1">
                  Security Representative · Field Security Operations
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-4 text-slate-300 text-sm leading-relaxed font-light">
                <p>
                  Executed real-time threat assessments and risk mitigation strategies during a high-profile international
                  exhibition, aligning field security operations with comprehensive organizational defense frameworks.
                </p>
                <p>
                  Responsibilities included access-point integrity, coordination with airport &amp; security agencies,
                  active surveillance monitoring, and ensuring complete compliance with civil aviation security standards.
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-white/10 flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span>Civil Aviation Operations</span>
                <button
                  onClick={() => setIsWingsModalOpen(false)}
                  className="px-4 py-1.5 rounded-lg border border-white/10 hover:bg-white/10 text-slate-200 transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
