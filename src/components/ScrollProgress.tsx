import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 34, mass: 0.3 })
  const reduced = useReducedMotion()

  if (reduced) return null

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 top-0 z-[90] h-[2px] w-full origin-left bg-signal"
      style={{ scaleX }}
    />
  )
}
