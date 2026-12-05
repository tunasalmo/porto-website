import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { EASE } from './Reveal'

type Props = {
  lines: string[]
  className?: string
  lineClassName?: string
  delay?: number
  stagger?: number
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div'
}

export function SplitLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.08,
  as = 'div',
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  const Tag = motion[as]

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className={`block overflow-hidden ${lineClassName ?? ''}`}>
          <motion.span
            className="block will-change-transform"
            initial={{ y: '110%' }}
            animate={inView ? { y: '0%' } : { y: '110%' }}
            transition={{ duration: 0.9, delay: delay + i * stagger, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
