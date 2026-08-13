import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const revealVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay,
      duration: 0.75,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
}

export default function SectionReveal({
  children,
  delay = 0,
  className = '',
  as = 'div',
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px 0px' })
  const Tag = motion[as] || motion.div

  return (
    <Tag
      ref={ref}
      custom={delay}
      variants={revealVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={className}
    >
      {children}
    </Tag>
  )
}
