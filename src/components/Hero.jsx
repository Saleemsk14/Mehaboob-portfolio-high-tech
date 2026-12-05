import { motion } from 'framer-motion'
import { Shield, Terminal, ArrowDown } from 'lucide-react'

const Hero = () => {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-end justify-center overflow-hidden overflow-x-hidden"
    >
      {/* Atmospheric Runway Layer (Radially Masked) */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-[0.14]"
        style={{
          backgroundImage: 'url(/images/runway-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 60%, black 15%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 60%, black 15%, transparent 80%)',
        }}
      />

      {/* Behind-Portrait Aura Glow */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[320px] sm:w-[500px] lg:w-[660px] h-[320px] sm:h-[500px] lg:h-[660px] rounded-full bg-gradient-to-t from-cyan/20 via-violet/15 to-transparent blur-[95px] pointer-events-none z-0" />

      {/* Tactical HUD Corner Coordinates (Desktop) */}
      <div className="absolute top-24 inset-x-0 max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 hidden md:flex items-center justify-between pointer-events-none z-20 font-mono text-[11px] tracking-[0.18em] text-slate-400 uppercase">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 border-t border-l border-cyan/70" />
          <span>SYS // AVSEC-SOC-PROFILE</span>
        </div>
        <div className="flex items-center gap-2">
          <span>SECTOR // HYD-IN · ACTIVE</span>
          <span className="w-2 h-2 border-t border-r border-violet/70" />
        </div>
      </div>

      {/* Central Big Typography Layer (Behind Portrait) */}
      <div className="absolute top-[15%] sm:top-[18%] md:top-[24%] inset-x-0 z-0 pointer-events-none select-none flex justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex justify-center"
        >
          <h1
            className="w-full text-center font-bold text-transparent bg-clip-text bg-gradient-to-b from-white/95 via-slate-300/45 to-slate-700/15 drop-shadow-2xl leading-none uppercase font-grotesk whitespace-nowrap"
            style={{
              fontSize: 'clamp(1.85rem, 8.4vw, 8.75rem)',
              letterSpacing: '-0.03em',
            }}
          >
            SYED MEHABOOB
          </h1>
        </motion.div>
      </div>

      {/* Floating HUD Telemetry Cards (Consistent 1400px container) */}
      <div className="absolute inset-0 max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pointer-events-none z-20 hidden md:flex items-center justify-between">
        {/* Left HUD Column: Aviation Security Ops */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="space-y-3 pointer-events-auto -translate-y-10 w-[260px]"
        >
          <div className="hud-panel rounded-2xl p-4 space-y-1.5 hover:border-cyan/40 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Aviation Ops</span>
              </div>
              <Shield className="w-3.5 h-3.5 text-cyan" />
            </div>
            <div className="text-sm font-bold text-white font-grotesk">BCAS Screener Certified</div>
            <div className="text-[11px] text-cyan font-mono">Air India · Ex-Vistara · IndiGo</div>
          </div>

          <div className="hud-panel rounded-2xl p-4 hover:border-cyan/40 transition-all">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Active Tenure</div>
            <div className="text-xl font-bold text-white font-grotesk mt-0.5">4+ Years Operations</div>
          </div>
        </motion.div>

        {/* Right HUD Column: Cyber Defense */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="space-y-3 pointer-events-auto -translate-y-10 w-[260px]"
        >
          <div className="hud-panel rounded-2xl p-4 space-y-1.5 text-right hover:border-violet/45 transition-all">
            <div className="flex items-center justify-between">
              <Terminal className="w-3.5 h-3.5 text-violet" />
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Cyber Defense</span>
                <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
              </div>
            </div>
            <div className="text-sm font-bold text-white font-grotesk">ISC2 CC &amp; Google Cyber</div>
            <div className="text-[11px] text-violet font-mono">SOC Triage · Network Defense</div>
          </div>

          <div className="hud-panel rounded-2xl p-4 text-right hover:border-emerald-400/40 transition-all">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Regulatory Framework</div>
            <div className="text-base font-bold text-emerald-400 font-grotesk mt-0.5">BCAS &amp; ICAO Compliant</div>
          </div>
        </motion.div>
      </div>

      {/* Hero Portrait Container */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
        className="relative z-10 flex flex-col items-center justify-end w-full pointer-events-none"
      >
        <div className="relative flex justify-center">
          <img
            src="/assets/hero_center.png"
            alt="Syed Mehaboob - Aviation Security Professional"
            className="h-[65vh] sm:h-[72vh] md:h-[80vh] lg:h-[86vh] w-auto max-w-[92vw] object-contain object-bottom drop-shadow-[0_25px_60px_rgba(0,0,0,0.88)] filter brightness-[1.03] contrast-[1.03]"
          />
        </div>
      </motion.div>

      {/* Smooth Bottom Blend Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#020510] via-[#020510]/85 to-transparent z-[15] pointer-events-none" />

      {/* Centered Subtitle & Scroll Cue */}
      <div className="absolute bottom-6 sm:bottom-8 md:bottom-10 inset-x-0 z-20 flex justify-center px-4 pointer-events-none">
        <motion.button
          type="button"
          onClick={scrollToAbout}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28 }}
          className="pointer-events-auto inline-flex items-center justify-center px-4 sm:px-6 py-2 rounded-full bg-[#020510]/75 border border-cyan/25 hover:border-cyan/55 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.65)] max-w-full transition-colors cursor-pointer group"
        >
          <p className="text-white text-[11px] sm:text-sm md:text-base font-mono tracking-[0.16em] uppercase flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center">
            <span className="w-2 h-2 rounded-full bg-cyan animate-ping inline-block flex-shrink-0" />
            <span className="font-semibold text-cyan">Aviation Security</span>
            <span className="text-slate-500">|</span>
            <span className="font-normal text-slate-200">Cybersecurity</span>
            <ArrowDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan group-hover:translate-y-0.5 transition-all hidden sm:inline-block" />
          </p>
        </motion.button>
      </div>
    </section>
  )
}

export default Hero
