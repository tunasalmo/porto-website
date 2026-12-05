import { motion, useReducedMotion, useSpring } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import { useFinePointer } from '../../hooks/usePointer'

type Props = {
  children: ReactNode
  className?: string
  strength?: number
}

export function Magnetic({ children, className, strength = 12 }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const x = useSpring(0, { stiffness: 220, damping: 18, mass: 0.4 })
  const y = useSpring(0, { stiffness: 220, damping: 18, mass: 0.4 })

  const enabled = fine && !reduced

  const onMove = (e: React.MouseEvent) => {
    if (!enabled || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const dx = e.clientX - (rect.left + rect.width / 2)
    const dy = e.clientY - (rect.top + rect.height / 2)
    x.set(Math.max(-strength, Math.min(strength, dx * 0.22)))
    y.set(Math.max(-strength, Math.min(strength, dy * 0.22)))
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.span
      ref={ref}
      className={`inline-block ${className ?? ''}`}
      style={{ x, y }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      onBlur={reset}
    >
      {children}
    </motion.span>
  )
}
