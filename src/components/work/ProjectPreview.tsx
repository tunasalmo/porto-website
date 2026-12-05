import { AnimatePresence, motion, useReducedMotion, useSpring, useTransform, useVelocity } from 'framer-motion'
import { useEffect, useState } from 'react'
import type { Project } from '../../data/projects'

type Props = {
  project: Project | null
  anchor: { x: number; y: number } | null
}

export function ProjectPreview({ project, anchor }: Props) {
  const reduced = useReducedMotion()
  const x = useSpring(0, { stiffness: 150, damping: 24, mass: 0.5 })
  const y = useSpring(0, { stiffness: 150, damping: 24, mass: 0.5 })
  const rawRotate = useTransform(useVelocity(x), [-2500, 0, 2500], [-5, 0, 5])
  const rotate = useSpring(rawRotate, { stiffness: 180, damping: 26 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!project) {
      setVisible(false)
      return
    }
    if (anchor) {
      x.set(Math.min(anchor.x, window.innerWidth - 440))
      y.set(anchor.y)
      setVisible(true)
    }
  }, [project, anchor, x, y])

  useEffect(() => {
    if (!project) return
    const onMove = (e: MouseEvent) => {
      x.set(Math.min(e.clientX + 28, window.innerWidth - 440))
      y.set(Math.min(e.clientY - 150, window.innerHeight - 320))
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [project, x, y])

  if (reduced) return null

  return (
    <AnimatePresence>
      {project && visible && (
        <motion.div
          key={project.slug}
          className="pointer-events-none fixed left-0 top-0 z-[60] hidden md:block"
          style={{ x, y, rotate }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-[400px] overflow-hidden rounded-[4px] border border-line bg-bone shadow-[0_24px_60px_-30px_rgba(18,18,18,0.45)]">
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={project.shots[0].src}
                alt=""
                width={project.shots[0].width}
                height={project.shots[0].height}
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </div>
            <div className="flex items-center justify-between px-3 py-2">
              <span className="label text-stone">{project.tagline}</span>
              <span className="label text-stone">{project.year}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
