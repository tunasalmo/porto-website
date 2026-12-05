import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Nav } from './components/layout/Nav'
import { Cursor } from './components/cursor/Cursor'
import { ScrollProgress } from './components/ScrollProgress'
import { Preloader } from './components/Preloader'
import { Home } from './pages/Home'
import { ProjectPage } from './pages/Project'
import { useScrollRestoration } from './hooks/useScrollRestoration'
import { initLenis } from './lib/scroll'

function Shell() {
  const location = useLocation()
  useScrollRestoration()

  useEffect(() => initLenis(), [])

  return (
    <>
      <Nav />
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/work/:slug" element={<ProjectPage />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <ScrollProgress />
      <Cursor />
      <Preloader />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <Shell />
      </MotionConfig>
    </BrowserRouter>
  )
}
