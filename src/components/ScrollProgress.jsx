import { useScroll, motion } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return (
    <motion.div
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: 2, zIndex: 999,
        scaleX: scrollYProgress,
        transformOrigin: 'left',
        background: 'linear-gradient(90deg, #00D4FF, #8B5CF6, #00D4FF)',
        backgroundSize: '200%',
        boxShadow: '0 0 10px rgba(0,212,255,0.6)',
      }}
    />
  )
}
