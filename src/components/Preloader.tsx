import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { getLenis } from '../lib/scroll'
import { EASE } from './motion/Reveal'

const KEY = 'porto:loaded'

export function Preloader() {
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    return !sessionStorage.getItem(KEY) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [count, setCount] = useState(0)
  const [exit, setExit] = useState(false)
  const raf = useRef(0)

  useEffect(() => {
    if (!visible) return
    document.documentElement.style.overflow = 'hidden'
    getLenis()?.stop()

    const start = performance.now()
    const duration = 620
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1)
      setCount(Math.round(p * 100))
      if (p < 1) {
        raf.current = requestAnimationFrame(tick)
      } else {
        setExit(true)
        window.setTimeout(() => {
          setVisible(false)
          sessionStorage.setItem(KEY, '1')
          document.documentElement.style.overflow = ''
          getLenis()?.start()
        }, 700)
      }
    }
    raf.current = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf.current)
      document.documentElement.style.overflow = ''
      getLenis()?.start()
    }
  }, [visible])

  if (!visible || reduced) return null

  return (
    <div className="fixed inset-0 z-[200]" aria-hidden="true">
      <motion.div
        className="absolute inset-0 bg-ink"
        initial={{ y: 0 }}
        animate={exit ? { y: '-100%' } : { y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <div className="flex h-full flex-col justify-between px-[var(--gutter)] py-8">
          <span className="label text-bone/60">Saddam Muhammad</span>
          <div className="flex items-end justify-between">
            <span className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-none text-bone">
              Portfolio <span className="italic">2026</span>
            </span>
            <span className="font-mono text-sm tabular-nums text-bone/70">{count}</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
