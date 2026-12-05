import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { scrollToTop } from '../lib/scroll'

const KEY = 'porto:scroll:'

export function useScrollRestoration() {
  const location = useLocation()
  const navType = useNavigationType()

  useEffect(() => {
    if (navType === 'POP') {
      const saved = sessionStorage.getItem(KEY + location.pathname)
      if (saved) {
        const y = Number(saved)
        requestAnimationFrame(() => {
          scrollToTop(true)
          window.scrollTo(0, y)
        })
      }
    } else {
      scrollToTop(true)
    }
  }, [location.pathname, navType])

  useEffect(() => {
    const onScroll = () => {
      sessionStorage.setItem(KEY + location.pathname, String(window.scrollY))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      onScroll()
      window.removeEventListener('scroll', onScroll)
    }
  }, [location.pathname])
}
