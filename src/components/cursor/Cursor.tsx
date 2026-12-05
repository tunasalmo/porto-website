import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { useFinePointer } from '../../hooks/usePointer'

type Mode = 'default' | 'link' | 'view' | 'open' | 'text'

const sizes: Record<Mode, number> = {
  default: 36,
  link: 58,
  view: 88,
  open: 74,
  text: 2,
}

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const enabled = fine && !reduced

  useEffect(() => {
    if (!enabled) return
    const dot = dotRef.current
    const ring = ringRef.current
    const label = labelRef.current
    if (!dot || !ring || !label) return

    document.documentElement.classList.add('has-custom-cursor')

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx
    let ry = my
    let visible = false
    let mode: Mode = 'default'
    let pressed = false
    let raf = 0

    const paint = () => {
      const size = pressed ? sizes[mode] * 0.85 : sizes[mode]
      ring.style.width = `${size}px`
      ring.style.height = mode === 'text' ? '28px' : `${size}px`
      ring.style.borderRadius = mode === 'text' ? '1px' : '999px'
      ring.style.background =
        mode === 'view' ? 'rgba(255,255,255,0.95)' : mode === 'text' ? 'rgba(255,255,255,0.9)' : 'transparent'
      ring.style.borderColor = mode === 'view' || mode === 'text' ? 'transparent' : 'rgba(255,255,255,0.9)'
      label.textContent = mode === 'view' ? 'View' : mode === 'open' ? 'Open ↗' : ''
      label.style.opacity = mode === 'view' || mode === 'open' ? '1' : '0'
      dot.style.opacity = mode === 'link' || mode === 'view' || mode === 'text' || mode === 'open' ? '0' : '1'
    }

    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      if (!visible) {
        visible = true
        dot.style.opacity = '1'
        ring.style.opacity = '1'
        rx = mx
        ry = my
      }
    }

    const detect = (target: EventTarget | null): Mode => {
      const el = target as HTMLElement | null
      if (!el || !el.closest) return 'default'
      const tagged = el.closest<HTMLElement>('[data-cursor]')
      if (tagged) {
        const v = tagged.dataset.cursor
        if (v === 'view' || v === 'open' || v === 'text' || v === 'link') return v
      }
      if (el.closest('a, button, [role="button"], label, summary')) return 'link'
      return 'default'
    }

    const onOver = (e: MouseEvent) => {
      const next = detect(e.target)
      if (next !== mode) {
        mode = next
        paint()
      }
    }

    const onDown = () => {
      pressed = true
      paint()
    }
    const onUp = () => {
      pressed = false
      paint()
    }
    const onLeave = () => {
      visible = false
      dot.style.opacity = '0'
      ring.style.opacity = '0'
    }

    const loop = () => {
      rx += (mx - rx) * 0.15
      ry += (my - ry) * 0.15
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(loop)
    }

    paint()
    raf = requestAnimationFrame(loop)
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.documentElement.addEventListener('mouseleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div className="cursor-layer pointer-events-none fixed inset-0 z-[9999] mix-blend-difference" aria-hidden="true">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 border border-white/90 opacity-0 transition-[width,height,background-color,border-radius] duration-200"
        style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
      >
        <span
          ref={labelRef}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] text-black opacity-0 transition-opacity duration-150"
        />
      </div>
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-2 w-2 rounded-full bg-white opacity-0"
      />
    </div>
  )
}
