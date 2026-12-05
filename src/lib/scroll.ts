import Lenis from 'lenis'

let lenis: Lenis | null = null

export const getLenis = () => lenis

export function initLenis() {
  if (typeof window === 'undefined') return () => {}
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  if (lenis) return () => {}

  lenis = new Lenis({
    duration: 1.05,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.4,
  })

  let raf = 0
  const loop = (time: number) => {
    lenis?.raf(time)
    raf = requestAnimationFrame(loop)
  }
  raf = requestAnimationFrame(loop)

  return () => {
    cancelAnimationFrame(raf)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const offset = -64
  if (lenis) {
    lenis.scrollTo(el, { offset, duration: 1.1 })
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

export function scrollToTop(instant = true) {
  if (lenis) {
    lenis.scrollTo(0, { immediate: instant })
  } else {
    window.scrollTo({ top: 0, behavior: instant ? 'auto' : 'smooth' })
  }
}
