import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion'

const NAV = [
  { id: 'hero',           label: 'Home'         },
  { id: 'about',          label: 'Story'        },
  { id: 'journey',        label: 'Experience'   },
  { id: 'expertise',      label: 'Capabilities' },
  { id: 'certifications', label: 'Certs'        },
  { id: 'achievements',   label: 'Achievements' },
  { id: 'simulations',    label: 'Simulations'  },
  { id: 'contact',        label: 'Contact'      },
]

function scrollTo(id) {
  if (id === 'hero') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

const menuVariants = {
  closed: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1], when: 'afterChildren', staggerChildren: 0 },
  },
  open: {
    opacity: 1,
    height: 'auto',
    transition: { duration: 0.36, ease: [0.16, 1, 0.3, 1], when: 'beforeChildren', staggerChildren: 0.04, delayChildren: 0.05 },
  },
}

const itemVariants = {
  closed: { opacity: 0, x: -16, filter: 'blur(4px)' },
  open:   { opacity: 1, x:   0, filter: 'blur(0px)', transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] } },
}

function HamburgerIcon({ open }) {
  return (
    <motion.svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      animate={{ rotate: open ? 90 : 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {open ? (
          <motion.g
            key="close"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.18 }}
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </motion.g>
        ) : (
          <motion.g
            key="burger"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.18 }}
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </motion.g>
        )}
      </AnimatePresence>
    </motion.svg>
  )
}

export default function Navbar() {
  const [active, setActive] = useState('hero')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [atTop, setAtTop] = useState(true)

  const { scrollY } = useScroll()
  const rawBg = useTransform(scrollY, [0, 80], [0, 1])
  const bgOpacity = useSpring(rawBg, { stiffness: 120, damping: 28, mass: 0.6 })

  useEffect(() => {
    const unsub = scrollY.on('change', (v) => setAtTop(v < 12))
    return () => unsub()
  }, [scrollY])

  useEffect(() => {
    const sections = NAV.map((l) => document.getElementById(l.id)).filter(Boolean)
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.25, 0.5] }
    )
    sections.forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1280) setMobileOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      {/* Background layer: transparent → frosted dark glass on scroll */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: bgOpacity,
          backgroundColor: 'rgba(2, 5, 16, 0.86)',
          backdropFilter: 'blur(24px) saturate(180%)',
          WebkitBackdropFilter: 'blur(24px) saturate(180%)',
          borderBottom: '1px solid rgba(0, 212, 255, 0.12)',
          boxShadow: '0 8px 40px rgba(0, 0, 0, 0.6)',
        }}
      />

      <div
        className={`relative max-w-[1400px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-4 transition-[padding] duration-300 ${
          atTop ? 'py-4' : 'py-2.5'
        }`}
      >
        {/* LEFT: Brand */}
        <button
          onClick={() => scrollTo('hero')}
          className="flex items-center gap-3 bg-transparent border-none text-left cursor-pointer group"
        >
          <motion.div
            className="w-10 h-10 rounded-xl flex items-center justify-center font-grotesk font-bold text-white text-sm tracking-tight flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, rgba(0,212,255,0.22) 0%, rgba(139,92,246,0.28) 100%)',
              border: '1px solid rgba(0,212,255,0.45)',
              boxShadow: '0 0 22px rgba(0,212,255,0.22), inset 0 1px 0 rgba(255,255,255,0.15)',
            }}
            whileHover={{ scale: 1.07, boxShadow: '0 0 28px rgba(0,212,255,0.42)' }}
            transition={{ type: 'spring', stiffness: 320, damping: 20 }}
          >
            <span className="grad-cyan">SM</span>
          </motion.div>
          <div className="flex flex-col">
            <span className="font-grotesk font-bold text-white text-sm sm:text-base tracking-wide leading-tight group-hover:text-cyan transition-colors">
              SYED MEHABOOB
            </span>
            <span className="font-mono text-[10px] font-medium text-slate-400 tracking-[0.14em] uppercase leading-none mt-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              AVSEC · CYBER DEFENSE
            </span>
          </div>
        </button>

        {/* CENTER: Desktop Nav */}
        <nav
          className="hidden xl:flex items-center gap-0.5 px-2.5 py-1.5 rounded-full"
          style={{
            background: 'rgba(8, 15, 34, 0.55)',
            border: '1px solid rgba(255, 255, 255, 0.09)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
          }}
        >
          {NAV.map((link) => {
            const isActive = active === link.id
            return (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="relative px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full cursor-pointer border-none bg-transparent transition-colors duration-200"
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: 'linear-gradient(135deg, rgba(0,212,255,0.18) 0%, rgba(139,92,246,0.16) 100%)',
                      border: '1px solid rgba(0,212,255,0.35)',
                      boxShadow: '0 0 18px rgba(0,212,255,0.18), inset 0 1px 0 rgba(255,255,255,0.08)',
                    }}
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}

                <span
                  className={`relative z-10 transition-colors ${
                    isActive ? 'text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {link.label}
                </span>

                {isActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute left-3 right-3 rounded-full"
                    style={{
                      bottom: -1,
                      height: 2,
                      background: 'linear-gradient(90deg, transparent 0%, #00D4FF 30%, #8B5CF6 70%, transparent 100%)',
                      boxShadow: '0 0 10px rgba(0,212,255,0.8)',
                    }}
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}
              </button>
            )
          })}
        </nav>

        {/* RIGHT: CTA + Hamburger */}
        <div className="flex items-center gap-3">
          <motion.button
            onClick={() => scrollTo('contact')}
            className="hidden sm:flex items-center gap-2 text-white font-grotesk text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full cursor-pointer border"
            style={{
              background: 'linear-gradient(135deg, rgba(0,212,255,0.2) 0%, rgba(139,92,246,0.22) 100%)',
              borderColor: 'rgba(0,212,255,0.42)',
              boxShadow: '0 0 22px rgba(0,212,255,0.2)',
            }}
            whileHover={{
              scale: 1.04,
              borderColor: 'rgba(0,212,255,0.75)',
              boxShadow: '0 0 28px rgba(0,212,255,0.38)',
            }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
            <span>Connect</span>
          </motion.button>

          <motion.button
            onClick={() => setMobileOpen((o) => !o)}
            className="xl:hidden p-2 rounded-xl border cursor-pointer"
            style={{
              background: 'rgba(255,255,255,0.05)',
              borderColor: mobileOpen ? 'rgba(0,212,255,0.45)' : 'rgba(255,255,255,0.1)',
              color: mobileOpen ? '#00D4FF' : '#94a3b8',
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Toggle menu"
          >
            <HamburgerIcon open={mobileOpen} />
          </motion.button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="xl:hidden overflow-hidden"
            style={{
              background: 'rgba(2, 5, 16, 0.97)',
              backdropFilter: 'blur(28px) saturate(180%)',
              WebkitBackdropFilter: 'blur(28px) saturate(180%)',
              borderBottom: '1px solid rgba(0, 212, 255, 0.14)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8)',
            }}
          >
            <div className="px-5 pt-4 pb-6 flex flex-col gap-1.5">
              {NAV.map((link) => {
                const isActive = active === link.id
                return (
                  <motion.button
                    key={link.id}
                    variants={itemVariants}
                    onClick={() => {
                      scrollTo(link.id)
                      setMobileOpen(false)
                    }}
                    className="relative text-left px-4 py-3 rounded-xl text-sm font-medium cursor-pointer border w-full transition-colors"
                    style={{
                      background: isActive ? 'rgba(0,212,255,0.12)' : 'transparent',
                      borderColor: isActive ? 'rgba(0,212,255,0.35)' : 'transparent',
                      color: isActive ? '#00D4FF' : '#94a3b8',
                    }}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{
                          background: isActive ? '#00D4FF' : 'rgba(148,163,184,0.35)',
                          boxShadow: isActive ? '0 0 8px rgba(0,212,255,0.8)' : 'none',
                        }}
                      />
                      {link.label}
                      {isActive && (
                        <span className="ml-auto font-mono text-[10px] font-semibold tracking-widest text-cyan uppercase">
                          Active
                        </span>
                      )}
                    </span>
                  </motion.button>
                )
              })}

              <div
                className="my-1.5 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.25), rgba(139,92,246,0.25), transparent)' }}
              />

              <motion.button
                variants={itemVariants}
                onClick={() => {
                  scrollTo('contact')
                  setMobileOpen(false)
                }}
                className="w-full flex items-center justify-center gap-2 text-white font-grotesk text-sm font-semibold py-3.5 rounded-xl cursor-pointer border"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,212,255,0.22) 0%, rgba(139,92,246,0.24) 100%)',
                  borderColor: 'rgba(0,212,255,0.4)',
                  boxShadow: '0 0 24px rgba(0,212,255,0.2)',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
                <span>Connect With Me</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
