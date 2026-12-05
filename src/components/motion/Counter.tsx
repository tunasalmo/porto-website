import { animate, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { EASE } from './Reveal'

type Props = {
  value: number
  suffix?: string
  duration?: number
  className?: string
}

export function Counter({ value, suffix = '', duration = 1.2, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration,
      ease: EASE,
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, value, duration])

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  )
}
