import { useEffect, useRef } from 'react'

type Props = {
  items: string[]
  speed?: number
  className?: string
}

export function Marquee({ items, speed = 46, className = '' }: Props) {
  const trackRef = useRef<HTMLDivElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    const wrap = wrapRef.current
    if (!track || !wrap) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let x = 0
    let paused = false
    let last = performance.now()
    let lastScroll = window.scrollY
    let boost = 0
    let raf = 0

    const onScroll = () => {
      const now = window.scrollY
      boost = Math.min(Math.abs(now - lastScroll) * 0.35, 260)
      lastScroll = now
    }

    const loop = (time: number) => {
      const dt = Math.min((time - last) / 1000, 0.05)
      last = time
      if (!paused) {
        x -= (speed + boost) * dt
        boost *= 0.92
        const width = track.scrollWidth / 2
        if (width > 0 && Math.abs(x) >= width) x += width
        track.style.transform = `translate3d(${x}px,0,0)`
      }
      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    const enter = () => (paused = true)
    const leave = () => (paused = false)

    wrap.addEventListener('mouseenter', enter)
    wrap.addEventListener('mouseleave', leave)
    wrap.addEventListener('focusin', enter)
    wrap.addEventListener('focusout', leave)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      wrap.removeEventListener('mouseenter', enter)
      wrap.removeEventListener('mouseleave', leave)
      wrap.removeEventListener('focusin', enter)
      wrap.removeEventListener('focusout', leave)
      window.removeEventListener('scroll', onScroll)
    }
  }, [speed])

  const row = (key: string, hidden = false) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined} key={key}>
      {items.map((item, i) => (
        <span key={`${key}-${i}`} className="flex items-center whitespace-nowrap">
          <span className="label px-6 text-stone">{item}</span>
          <span className="h-1 w-1 rounded-full bg-signal/70" aria-hidden="true" />
        </span>
      ))}
    </div>
  )

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${className}`}>
      <div ref={trackRef} className="flex w-max">
        {row('a')}
        {row('b', true)}
      </div>
    </div>
  )
}
