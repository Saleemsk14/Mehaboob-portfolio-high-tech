import { useRef, useEffect, useState } from 'react'
import { useInView } from 'framer-motion'
import SectionReveal from './SectionReveal'

const aviationSkills = [
  '✈ Aviation Security Operations',
  '✈ BCAS Basic AVSEC Certified',
  '✈ Certified Screener',
  '✈ DGR CAT-12 Certified',
  '🛡 Passenger & Baggage Screening',
  '🛡 Access Control & Guarding',
  '🛡 Aircraft Protection',
  '🛡 Emergency Response',
  '🛡 Security Incident Reporting',
  '🔐 Google Cybersecurity Certified',
  '🔐 Regulatory Compliance & Audits',
  '🔐 Ramp & Terminal Operations',
]

function Counter({ target, prefix = '', suffix = '', isText = false, textValue = '', duration = 1800 }) {
  const [n, setN] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current || isText) return
    started.current = true
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      const ease = p === 1 ? 1 : 1 - Math.pow(2, -10 * p)
      setN(Math.round(ease * target))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, target, duration, isText])

  if (isText) {
    return <span ref={ref}>{textValue}</span>
  }

  return (
    <span ref={ref}>
      {prefix}
      {n}
      {suffix}
    </span>
  )
}

const stats = [
  { target: 4, suffix: '+', label: 'Years Aviation Experience', color: 'var(--cyan)', icon: '✈️' },
  { target: 3, label: 'Leading Airlines', color: 'var(--violet)', icon: '🛡️' },
  { target: 10, suffix: '+', label: 'Certifications & Training', color: '#10B981', icon: '🎓' },
  { isText: true, textValue: 'AVSEC', label: 'BCAS & Cybersecurity', color: '#F59E0B', icon: '🔐' },
]

export default function Story() {
  return (
    <section id="about" className="relative pt-28 pb-16 overflow-hidden bg-[#030714]">
      <div className="sep" />

      {/* Ambient Orbs */}
      <div
        className="orb"
        style={{
          width: 500,
          height: 500,
          background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)',
          right: '-8%',
          top: '15%',
        }}
      />
      <div
        className="orb"
        style={{
          width: 400,
          height: 400,
          background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)',
          left: '-5%',
          bottom: '20%',
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <SectionReveal>
          <span className="pill-label mb-8 inline-flex">
            <span className="dot" />02 • INTRO & STORY
          </span>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          {/* Left: Image / Visual Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <SectionReveal delay={0.1}>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-violet-600 rounded-3xl blur-xl opacity-30 group-hover:opacity-60 transition duration-1000" />
                <div className="relative p-6 sm:p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-2xl flex items-center justify-center">
                  <img
                    src="/assets/about_section.png"
                    alt="Syed Mehaboob - Aviation Security Professional"
                    className="w-56 sm:w-64 lg:w-72 object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.target.style.display = 'none'
                    }}
                  />
                </div>
              </div>
            </SectionReveal>
          </div>

          {/* Right: Text Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <SectionReveal delay={0.2}>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tighter leading-tight font-grotesk">
                SECURITY WITH PURPOSE.
              </h2>
            </SectionReveal>

            <SectionReveal delay={0.3}>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
                Hey, I'm <strong className="text-white font-semibold">Syed Mehaboob</strong>, an{' '}
                <span className="text-cyan-400 font-semibold">Aviation Security Professional</span> with over four
                years of experience in India's aviation industry. My professional journey has taken me through{' '}
                <strong className="text-white font-semibold">IndiGo, Vistara, and currently Air India</strong>, where I
                have been entrusted with responsibilities that directly contribute to the safety of passengers,
                aircraft, airport operations, and secure environments. My work requires unwavering discipline, deep
                responsibility, high attention to detail, and the ability to perform under pressure while strictly
                adhering to aviation security regulations and operating procedures.
              </p>
            </SectionReveal>

            <SectionReveal delay={0.4}>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
                Throughout my career, I have continuously improved my professional knowledge through{' '}
                <strong className="text-white font-semibold">
                  BCAS Basic AVSEC certifications, Screener Certification, Dangerous Goods Regulations (DGR CAT-12)
                </strong>
                , and the <span className="text-cyan-400 font-semibold">Google Cybersecurity Certificate</span>. I
                believe learning is an ongoing commitment, and I continue to strengthen my core expertise in aviation
                security while exploring cybersecurity concepts to broaden my technical and professional capabilities.
              </p>
            </SectionReveal>

            {/* Quote Card */}
            <SectionReveal delay={0.5}>
              <div className="relative p-6 rounded-2xl bg-cyan-500/5 border border-cyan-500/20 backdrop-blur-xl">
                <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-cyan-400 to-violet-500 rounded-l-2xl" />
                <p className="text-white font-grotesk text-base sm:text-lg italic leading-relaxed pl-2">
                  "True security is earned through constant vigilance, disciplined execution, and a quiet commitment to learning every single day."
                </p>
              </div>
            </SectionReveal>

            {/* Stat Cards */}
            <SectionReveal delay={0.6}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md text-center"
                  >
                    <div className="text-xl mb-1">{s.icon}</div>
                    <div className="text-2xl sm:text-3xl font-black font-grotesk" style={{ color: s.color }}>
                      <Counter
                        target={s.target}
                        prefix={s.prefix || ''}
                        suffix={s.suffix || ''}
                        isText={s.isText}
                        textValue={s.textValue}
                      />
                    </div>
                    <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-1 leading-tight">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>

        {/* ── SKILLS SCROLLING MARQUEE STRIP ── */}
        <SectionReveal delay={0.7}>
          <div className="py-6 border-t border-b border-white/10 bg-black/40 backdrop-blur-md rounded-2xl overflow-hidden space-y-3">
            {/* Row 1 */}
            <div className="flex overflow-hidden whitespace-nowrap">
              <div className="flex animate-marquee w-max gap-8 items-center">
                {[...aviationSkills, ...aviationSkills, ...aviationSkills].map((item, i) => (
                  <div
                    key={`av-row1-${i}`}
                    className="flex items-center gap-3 text-slate-300 font-mono text-xs sm:text-sm tracking-wider"
                  >
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2 */}
            <div className="flex overflow-hidden whitespace-nowrap">
              <div className="flex animate-marquee-reverse w-max gap-8 items-center">
                {[...aviationSkills, ...aviationSkills, ...aviationSkills].map((item, i) => (
                  <div
                    key={`av-row2-${i}`}
                    className="flex items-center gap-3 text-slate-300 font-mono text-xs sm:text-sm tracking-wider"
                  >
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
