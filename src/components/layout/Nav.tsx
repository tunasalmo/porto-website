import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { site } from '../../data/site'
import { scrollToSection, scrollToTop } from '../../lib/scroll'

const links = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export function Nav() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [menu, setMenu] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const onHome = location.pathname === '/'

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    if (y > 80 && y > prev) setHidden(true)
    else setHidden(false)
  })

  useEffect(() => {
    if (menu) document.documentElement.style.overflow = 'hidden'
    else document.documentElement.style.overflow = ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [menu])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const go = (id: string) => {
    setMenu(false)
    if (onHome) {
      scrollToSection(id)
      history.replaceState(null, '', `#${id}`)
    } else {
      navigate('/')
      window.setTimeout(() => scrollToSection(id), 260)
    }
  }

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[80] border-b border-line bg-bone"
        animate={{ y: hidden && !menu ? '-100%' : '0%' }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="page-shell gutter flex h-16 items-center justify-between">
          <Link
            to="/"
            onClick={() => {
              if (onHome) scrollToTop(false)
            }}
            className="flex items-baseline gap-3"
            aria-label="Saddam Muhammad — home"
          >
            <span className="text-[15px] font-medium tracking-tight">{site.name}</span>
            <span className="label hidden text-stone sm:block">Portfolio 2026</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="nav-link text-[13px] font-medium text-ink/80 hover:text-ink"
                data-label={l.label}
              >
                <span className="nav-link__inner">{l.label}</span>
              </button>
            ))}
            <a
              href={site.cv}
              download
              className="group inline-flex items-center gap-2 rounded-full border border-ink px-4 py-2 text-[12px] font-medium transition-colors hover:bg-ink hover:text-bone"
              data-cursor="link"
            >
              CV
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M6 1v8M2.5 5.5 6 9l3.5-3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </nav>

          <button
            className="md:hidden flex items-center gap-2 text-[13px] font-medium"
            onClick={() => setMenu((v) => !v)}
            aria-expanded={menu}
            aria-controls="mobile-menu"
          >
            {menu ? 'Close' : 'Menu'}
          </button>
        </div>
      </motion.header>

      {menu && (
        <div id="mobile-menu" className="fixed inset-0 z-[75] bg-ink text-bone md:hidden">
          <div className="gutter flex h-full flex-col justify-between pb-10 pt-24">
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {links.map((l, i) => (
                <button
                  key={l.id}
                  onClick={() => go(l.id)}
                  className="flex items-baseline gap-4 border-b border-white/10 py-4 text-left"
                >
                  <span className="label text-white/40">0{i + 1}</span>
                  <span className="font-display text-5xl leading-none">{l.label}</span>
                </button>
              ))}
            </nav>
            <a href={site.cv} download className="btn border-white/30 text-bone" data-cursor="link">
              <span className="sweep bg-white/10" />
              Download CV (PDF)
            </a>
          </div>
        </div>
      )}
    </>
  )
}
