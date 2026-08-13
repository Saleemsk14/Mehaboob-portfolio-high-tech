import { useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

const experiences = [
  {
    company: 'Air India',
    role: 'Senior Security Officer',
    period: 'Nov 2024 – Present',
    status: 'CURRENT',
    color: '#00D4FF',
    colorDim: 'rgba(0,212,255,',
    icon: '✈️',
    frontResponsibilities: [
      'Maintaining strict access control for personnel and restricted areas.',
      'Preparing daily shift reports and operational documentation.',
      'Conducting preliminary investigations involving staff and passengers.',
    ],
    backResponsibilities: [
      'Supervising cargo handling, inspection, and escorting.',
      'Monitoring manpower allocation and preparing duty rosters.',
      'Supervising catering preparation and aircraft uplift operations.',
    ],
  },
  {
    company: 'Tata SIA Airlines (Vistara)',
    role: 'Security Executive',
    period: 'May 2023 – Nov 2024',
    status: 'PAST',
    color: '#8B5CF6',
    colorDim: 'rgba(139,92,246,',
    icon: '🛡️',
    frontResponsibilities: [
      'Passenger frisking during normal and high alert operations.',
      'Passenger profiling and behavioural observation.',
      'Aircraft access control and AER management.',
    ],
    backResponsibilities: [
      'Training and mentoring new security personnel.',
      'Threat assessment and identification of unauthorized access risks.',
      'Passenger screening and baggage scanning.',
      'Enforcing aviation security procedures and compliance.',
    ],
  },
  {
    company: 'InterGlobe Aviation (IndiGo)',
    role: 'Security Officer',
    period: 'Dec 2021 – May 2023',
    status: 'PAST',
    color: '#10B981',
    colorDim: 'rgba(16,185,129,',
    icon: '🛩️',
    frontResponsibilities: [
      'Airport and aircraft security operations.',
      'Anti-sabotage security checks on aircraft.',
      'Surveillance of departure areas and terminal buildings.',
    ],
    backResponsibilities: [
      'Emergency response and bomb threat preparedness.',
      'Registered baggage screening using BIS.',
      'Passenger escorting and baggage screening.',
      'Coordination with law enforcement during security operations.',
    ],
  },
]

function FlipTimelineCard({ exp, index }) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, opacity: 0 })
  const resetTimerRef = useRef(null)
  const cardRef = useRef(null)
  const inView = useInView(cardRef, { once: true, margin: '-60px 0px' })

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    setSpotlight({ x: mouseX, y: mouseY, opacity: 1 })

    if (!isFlipped) {
      const centerX = mouseX - rect.width / 2
      const centerY = mouseY - rect.height / 2
      // Max 5deg tilt limit
      const tiltX = Math.max(-5, Math.min(5, (centerY / (rect.height / 2)) * -5))
      const tiltY = Math.max(-5, Math.min(5, (centerX / (rect.width / 2)) * 5))
      setTilt({ x: tiltX, y: tiltY })
    }
  }

  const handleMouseEnter = () => {
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current)
      resetTimerRef.current = null
    }
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setSpotlight((prev) => ({ ...prev, opacity: 0 }))
    if (isFlipped) {
      resetTimerRef.current = setTimeout(() => {
        setIsFlipped(false)
      }, 400)
    }
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60, scale: 0.94 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="flex-1 h-[365px] relative"
      style={{ perspective: 1000 }}
    >
      <motion.div
        animate={{
          rotateY: isFlipped ? 180 : 0,
          rotateX: tilt.x,
          rotateYOffset: tilt.y,
        }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        whileHover={
          !isFlipped
            ? {
                y: -8,
                scale: 1.02,
                boxShadow: `0 25px 60px rgba(0,0,0,0.65), 0 0 30px ${exp.colorDim}0.35)`,
              }
            : {}
        }
        className="w-full h-full relative rounded-3xl transition-all duration-350 cursor-default"
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        {/* ── FRONT FACE ── */}
        <div
          className="absolute inset-0 w-full h-full rounded-3xl p-6 flex flex-col justify-between bg-white/[0.04] backdrop-blur-2xl border border-white/10 overflow-hidden group hover:border-white/20 transition-colors duration-350"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)',
          }}
        >
          {/* Top accent gradient line */}
          <div
            className="absolute top-0 left-0 right-0 h-[2px] rounded-t-3xl transition-all duration-350 group-hover:h-[3px]"
            style={{ background: `linear-gradient(90deg, ${exp.color}, transparent)` }}
          />

          {/* Cursor Spotlight Effect */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300 rounded-3xl"
            style={{
              opacity: spotlight.opacity,
              background: `radial-gradient(150px circle at ${spotlight.x}px ${spotlight.y}px, ${exp.colorDim}0.2), transparent 80%)`,
            }}
          />

          <div>
            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              <motion.div
                whileHover={{ rotate: 8, scale: 1.1 }}
                transition={{ duration: 0.35 }}
                className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-xl transition-transform duration-350"
                style={{
                  background: `${exp.colorDim}0.12)`,
                  border: `1px solid ${exp.colorDim}0.25)`,
                }}
              >
                {exp.icon}
              </motion.div>
              <div>
                <div
                  className="font-mono text-[10px] tracking-[0.15em] uppercase mb-0.5 font-semibold"
                  style={{ color: exp.color }}
                >
                  {exp.status}
                </div>
                <div className="font-grotesk font-bold text-base text-white tracking-tight leading-tight">
                  {exp.company}
                </div>
              </div>
            </div>

            {/* Role & Period */}
            <div className="border-t border-white/10 pt-3 mb-3">
              <div className="font-sans font-semibold text-xs sm:text-sm mb-1" style={{ color: exp.color }}>
                {exp.role}
              </div>
              <div className="font-mono text-[11px] text-slate-400 tracking-wider">{exp.period}</div>
            </div>

            {/* Top 3 Responsibilities */}
            <div className="flex flex-col gap-2">
              {exp.frontResponsibilities.map((resp, j) => (
                <div key={j} className="flex items-start gap-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5 transition-transform duration-300 group-hover:scale-125"
                    style={{ background: exp.color, boxShadow: `0 0 6px ${exp.colorDim}0.8)` }}
                  />
                  <span className="font-sans text-xs text-slate-300 leading-snug font-light line-clamp-2">{resp}</span>
                </div>
              ))}
            </div>
          </div>

          {/* View Details Button (Triggers 3D Flip) */}
          <div className="pt-3 border-t border-white/10 mt-auto">
            <button
              onClick={() => setIsFlipped(true)}
              className="w-full py-2 px-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/25 text-slate-200 font-sans text-xs font-semibold tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer hover:text-white"
            >
              <span>View Details</span>
              <span style={{ color: exp.color }}>→</span>
            </button>
          </div>
        </div>

        {/* ── BACK FACE (RotateY 180°) ── */}
        <div
          className="absolute inset-0 w-full h-full rounded-3xl p-6 flex flex-col justify-between bg-[#080d22] backdrop-blur-2xl border border-white/15 overflow-hidden"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            boxShadow: `inset 0 1px 0 rgba(255,255,255,0.08), 0 0 30px ${exp.colorDim}0.2)`,
          }}
        >
          {/* Top accent line */}
          <div
            className="absolute top-0 left-0 right-0 h-[2px] rounded-t-3xl"
            style={{ background: `linear-gradient(90deg, ${exp.color}, transparent)` }}
          />

          <div>
            {/* Header */}
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center text-base"
                style={{
                  background: `${exp.colorDim}0.15)`,
                  border: `1px solid ${exp.colorDim}0.3)`,
                }}
              >
                {exp.icon}
              </div>
              <div>
                <div className="font-grotesk font-bold text-sm text-white">{exp.company}</div>
                <div className="font-sans text-[11px] font-medium" style={{ color: exp.color }}>
                  {exp.role} • Scope & Duties
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-3 mb-3">
              <h4 className="font-mono text-[10px] text-slate-400 uppercase tracking-widest mb-2 font-semibold">
                Additional Operational Responsibilities
              </h4>
              <div className="flex flex-col gap-2.5">
                {exp.backResponsibilities.map((resp, k) => (
                  <div key={k} className="flex items-start gap-2 p-2 rounded-lg bg-white/[0.03] border border-white/5">
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5"
                      style={{ background: exp.color, boxShadow: `0 0 6px ${exp.colorDim}0.8)` }}
                    />
                    <span className="font-sans text-[11px] text-slate-200 leading-snug font-light">{resp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 mt-auto flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>Operational Duties</span>
            <span style={{ color: exp.color }}>Auto-Resets on Leave</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Timeline() {
  const sectionRef = useRef(null)
  const sectionInView = useInView(sectionRef, { once: true, margin: '-100px 0px' })

  // Parallax scroll effects
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const headingY = useTransform(scrollYProgress, [0, 1], [0, -30])
  const cardsY = useTransform(scrollYProgress, [0, 1], [0, -55])
  const lineScaleX = useTransform(scrollYProgress, [0.1, 0.4], [0, 1])

  return (
    <motion.section
      id="journey"
      ref={sectionRef}
      initial={{ opacity: 0, y: 40, scale: 1.05 }}
      animate={sectionInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="relative py-28 overflow-hidden bg-[#020510]"
    >
      <div className="sep" />

      {/* Ambient background glow & subtle floating particle aura */}
      <motion.div
        animate={{
          opacity: [0.15, 0.35, 0.15],
          scale: [0.95, 1.08, 0.95],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="orb pointer-events-none"
        style={{
          width: 550,
          height: 550,
          background:
            'radial-gradient(circle, rgba(139,92,246,0.14) 0%, rgba(0,212,255,0.07) 50%, transparent 75%)',
          left: '50%',
          top: '40%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <div className="max-w-[1280px] mx-auto px-6 lg:px-20 relative z-10">
        {/* Section Label */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={sectionInView ? { opacity: 1, y: 0 } : {}}>
          <span className="pill-label mb-12 inline-flex">
            <span className="dot" />03 • CAREER JOURNEY
          </span>
        </motion.div>

        {/* Heading & Subheading Grid with Parallax */}
        <motion.div
          style={{ y: headingY }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-16"
        >
          {/* Main Heading Sequence Stagger */}
          <div className="lg:col-span-5 space-y-2">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={sectionInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tighter font-grotesk leading-none"
            >
              Four Years.
            </motion.h2>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={sectionInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-400 tracking-tighter font-grotesk leading-tight"
            >
              One Mission.
            </motion.h2>
          </div>

          {/* Subheading Paragraph */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={sectionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light max-w-xl lg:pt-3">
              A journey across India's leading airlines, dedicated to protecting passengers, aircraft, airport
              operations, and maintaining the highest aviation security standards.
            </p>
          </motion.div>
        </motion.div>

        {/* Timeline Horizontal Layout with Line Draw & Card Parallax */}
        <motion.div style={{ y: cardsY }} className="relative">
          {/* Animated Connecting Line (1 second draw left-to-right on scroll) */}
          <motion.div
            style={{
              scaleX: lineScaleX,
              transformOrigin: 'left center',
            }}
            transition={{ duration: 1.0, ease: 'easeOut' }}
            className="absolute top-12 left-[3%] right-[3%] h-[2px] bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 z-0 hidden md:block opacity-70 shadow-[0_0_12px_rgba(0,212,255,0.6)]"
          />

          <div className="flex flex-col md:flex-row gap-6 relative z-10">
            {experiences.map((exp, i) => (
              <FlipTimelineCard key={exp.company} exp={exp} index={i} />
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
