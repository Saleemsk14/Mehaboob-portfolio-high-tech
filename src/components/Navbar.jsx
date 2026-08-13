import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion'

/* ─────────────────────────────────────────────────────────
   NAV LINKS
   ───────────────────────────────────────────────────────── */
const NAV = [
  { id: 'hero',           label: 'Home'         },
  { id: 'about',          label: 'Aviation'     },
  { id: 'journey',        label: 'Experience'   },
  { id: 'learning',       label: 'Learning'     },
  { id: 'expertise',      label: 'Skills'       },
  { id: 'certifications', label: 'Certs'        },
  { id: 'story',          label: 'Achievements' },
  { id: 'contact',        label: 'Contact'      },
]

function scrollTo(id) {
  if (id === 'hero') { window.scrollTo({ top: 0, behavior: 'smooth' }); return }
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

/* ─────────────────────────────────────────────────────────
   MOBILE MENU VARIANTS — staggered entrance per item
   ───────────────────────────────────────────────────────── */
const menuVariants = {
  closed: {
    opacity: 0,
    height:  0,
    transition: { duration: 0.32, ease: [0.4, 0, 0.2, 1], when: 'afterChildren', staggerChildren: 0 },
  },
  open: {
    opacity: 1,
    height:  'auto',
    transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1], when: 'beforeChildren', staggerChildren: 0.04, delayChildren: 0.06 },
  },
}

const itemVariants = {
  closed: { opacity: 0, x: -16, filter: 'blur(4px)' },
  open:   { opacity: 1, x:   0, filter: 'blur(0px)', transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } },
}

/* ─────────────────────────────────────────────────────────
   HAMBURGER ICON — morphs between ☰ and ✕ with rotation
   ───────────────────────────────────────────────────────── */
function HamburgerIcon({ open }) {
  return (
    <motion.svg
      width="22" height="22" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round"
      animate={{ rotate: open ? 90 : 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {open ? (
          <motion.g
            key="close"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{   opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.18 }}
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </motion.g>
        ) : (
          <motion.g
            key="burger"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{   opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.18 }}
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </motion.g>
        )}
      </AnimatePresence>
    </motion.svg>
  )
}

/* ─────────────────────────────────────────────────────────
   NAVBAR
   ───────────────────────────────────────────────────────── */
export default function Navbar() {
  const [active,     setActive]     = useState('hero')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [atTop,      setAtTop]      = useState(true)

  // Track scroll position for transparent→glass transition
  const { scrollY } = useScroll()
  const rawBg = useTransform(scrollY, [0, 80], [0, 1])
  const bgOpacity = useSpring(rawBg, { stiffness: 120, damping: 28, mass: 0.6 })

  useEffect(() => {
    const unsub = scrollY.on('change', v => setAtTop(v < 12))
    return () => unsub()
  }, [scrollY])

  // Active section via IntersectionObserver
  useEffect(() => {
    const sections = NAV.map(l => document.getElementById(l.id)).filter(Boolean)
    const obs = new IntersectionObserver(
      entries => {
        // Pick the entry with the largest intersection ratio
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.25, 0.5] }
    )
    sections.forEach(s => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1280) setMobileOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0,   opacity: 1 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      {/* ── BACKGROUND LAYER — transparent → glass as user scrolls ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          // Opacity springs from 0 to 1 as scroll increases
          opacity:          bgOpacity,
          backgroundColor:  'rgba(3,7,18,0.85)',
          backdropFilter:   'blur(24px) saturate(180%)',
          WebkitBackdropFilter: 'blur(24px) saturate(180%)',
          borderBottom:     '1px solid rgba(255,255,255,0.08)',
          boxShadow:        '0 4px 40px rgba(0,0,0,0.5), 0 1px 0 rgba(0,212,255,0.06)',
        }}
      />

      {/* ── CONTENT ROW ── */}
      <div
        className={`relative max-w-[1400px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-4 transition-[padding] duration-300 ${atTop ? 'py-4' : 'py-2.5'}`}
      >

        {/* LEFT: Brand */}
        <button
          onClick={() => scrollTo('hero')}
          className="flex items-center gap-3 bg-transparent border-none text-left cursor-pointer group"
        >
          {/* Logo mark */}
          <motion.div
            className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-base flex-shrink-0"
            style={{
              background:  'linear-gradient(135deg, #0066ff 0%, #0044cc 100%)',
              border:      '1px solid rgba(56,189,248,0.35)',
              boxShadow:   '0 0 20px rgba(0,102,255,0.5)',
            }}
            whileHover={{ scale: 1.08, boxShadow: '0 0 30px rgba(0,102,255,0.7)' }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            SM
          </motion.div>
          <div className="flex flex-col">
            <motion.span
              className="font-bold text-white text-sm sm:text-base tracking-wider leading-tight"
              whileHover={{ color: '#38bdf8' }}
              transition={{ duration: 0.2 }}
            >
              SYED MEHABOOB
            </motion.span>
            <span className="text-[9px] sm:text-[10px] font-semibold text-slate-400 tracking-wider uppercase leading-none mt-0.5">
              AVIATION SECURITY PROFESSIONAL
            </span>
          </div>
        </button>

        {/* CENTER: Desktop Nav */}
        <nav
          className="hidden xl:flex items-center gap-0.5 px-3 py-1.5 rounded-full"
          style={{
            background:   'rgba(255,255,255,0.045)',
            border:       '1px solid rgba(255,255,255,0.09)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
          }}
        >
          {NAV.map(link => {
            const isActive = active === link.id
            return (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="relative px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full cursor-pointer border-none bg-transparent transition-colors duration-200"
                style={{ color: isActive ? '#ffffff' : undefined }}
              >
                {/* ── ACTIVE PILL BACKGROUND (slides between items) ── */}
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:  'linear-gradient(135deg, rgba(0,102,255,0.28) 0%, rgba(56,189,248,0.18) 100%)',
                      border:      '1px solid rgba(56,189,248,0.30)',
                      boxShadow:   '0 0 16px rgba(0,102,255,0.25), inset 0 1px 0 rgba(255,255,255,0.10)',
                    }}
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}

                {/* Link label */}
                <motion.span
                  className="relative z-10"
                  animate={{ color: isActive ? '#ffffff' : '#94a3b8' }}
                  whileHover={{ color: '#e2e8f0' }}
                  transition={{ duration: 0.18 }}
                >
                  {link.label}
                </motion.span>

                {/* ── GLOW UNDERLINE (smooth spring slide) ── */}
                {isActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute left-3 right-3 rounded-full"
                    style={{
                      bottom:     -1,
                      height:     2.5,
                      background: 'linear-gradient(90deg, rgba(0,212,255,0) 0%, rgba(0,212,255,1) 30%, rgba(139,92,246,1) 70%, rgba(0,212,255,0) 100%)',
                      boxShadow:  '0 0 12px rgba(0,212,255,0.9), 0 0 24px rgba(0,212,255,0.4)',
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
          {/* Connect With Me — desktop */}
          <motion.button
            onClick={() => scrollTo('contact')}
            className="hidden sm:flex items-center gap-2 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full cursor-pointer border"
            style={{
              background:   'linear-gradient(135deg, #0066ff 0%, #0052cc 100%)',
              borderColor:  'rgba(56,189,248,0.35)',
              boxShadow:    '0 0 20px rgba(0,102,255,0.5)',
            }}
            whileHover={{
              scale:      1.06,
              boxShadow:  '0 0 30px rgba(0,102,255,0.7), 0 0 60px rgba(0,102,255,0.2)',
              background: 'linear-gradient(135deg, #0052cc 0%, #003db3 100%)',
            }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}
          >
            <motion.svg
              width="14" height="14" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2.2"
              strokeLinecap="round" strokeLinejoin="round"
              className="-rotate-12"
              animate={{ x: [0, 2, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </motion.svg>
            <span>Connect With Me</span>
          </motion.button>

          {/* Hamburger toggle */}
          <motion.button
            onClick={() => setMobileOpen(o => !o)}
            className="xl:hidden p-2 rounded-xl border cursor-pointer"
            style={{
              background:  'rgba(255,255,255,0.05)',
              borderColor: 'rgba(255,255,255,0.10)',
              color:       mobileOpen ? '#38bdf8' : '#94a3b8',
            }}
            animate={{
              borderColor: mobileOpen ? 'rgba(56,189,248,0.4)' : 'rgba(255,255,255,0.1)',
              background:  mobileOpen ? 'rgba(0,212,255,0.08)'  : 'rgba(255,255,255,0.05)',
            }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Toggle menu"
          >
            <HamburgerIcon open={mobileOpen} />
          </motion.button>
        </div>
      </div>

      {/* ── MOBILE MENU ── */}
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
              background:         'rgba(3,7,18,0.97)',
              backdropFilter:     'blur(28px) saturate(180%)',
              WebkitBackdropFilter: 'blur(28px) saturate(180%)',
              borderBottom:       '1px solid rgba(255,255,255,0.07)',
              boxShadow:          '0 20px 60px rgba(0,0,0,0.7)',
            }}
          >
            <div className="px-5 pt-4 pb-6 flex flex-col gap-1.5">

              {/* Nav items — stagger in */}
              {NAV.map(link => {
                const isActive = active === link.id
                return (
                  <motion.button
                    key={link.id}
                    variants={itemVariants}
                    onClick={() => { scrollTo(link.id); setMobileOpen(false) }}
                    className="relative text-left px-4 py-3 rounded-xl text-sm font-medium cursor-pointer border w-full text-start transition-colors"
                    style={{
                      background:  isActive ? 'rgba(0,102,255,0.15)' : 'transparent',
                      borderColor: isActive ? 'rgba(56,189,248,0.35)' : 'transparent',
                      color:       isActive ? '#38bdf8' : '#94a3b8',
                    }}
                    whileHover={{
                      background:  'rgba(255,255,255,0.05)',
                      borderColor: 'rgba(255,255,255,0.1)',
                      color:       '#e2e8f0',
                      x: 4,
                    }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                  >
                    <span className="flex items-center gap-3">
                      {/* Active indicator dot */}
                      <motion.span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        animate={{
                          background: isActive ? '#38bdf8' : 'rgba(148,163,184,0.3)',
                          boxShadow:  isActive ? '0 0 8px rgba(56,189,248,0.8)' : 'none',
                        }}
                        transition={{ duration: 0.2 }}
                      />
                      {link.label}
                      {isActive && (
                        <motion.span
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="ml-auto text-[10px] font-bold tracking-widest text-cyan-400 uppercase"
                        >
                          Active
                        </motion.span>
                      )}
                    </span>
                  </motion.button>
                )
              })}

              {/* Divider */}
              <motion.div
                variants={itemVariants}
                className="my-1 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.2), rgba(139,92,246,0.2), transparent)' }}
              />

              {/* Mobile CTA */}
              <motion.button
                variants={itemVariants}
                onClick={() => { scrollTo('contact'); setMobileOpen(false) }}
                className="w-full flex items-center justify-center gap-2 text-white text-sm font-semibold py-3.5 rounded-xl cursor-pointer border"
                style={{
                  background:  'linear-gradient(135deg, #0066ff 0%, #0044cc 100%)',
                  borderColor: 'rgba(56,189,248,0.3)',
                  boxShadow:   '0 0 24px rgba(0,102,255,0.4)',
                }}
                whileHover={{ boxShadow: '0 0 36px rgba(0,102,255,0.7)', scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                  className="-rotate-12"
                >
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
                <span>Connect With Me</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
