import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'

function Word({ progress, range }: { progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return (
    <motion.span style={{ opacity }} className="inline-block">
      &nbsp;
    </motion.span>
  )
}

function WordText({
  progress,
  range,
  children,
}: {
  progress: MotionValue<number>
  range: [number, number]
  children: string
}) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {children}
    </motion.span>
  )
}

export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.55'],
  })

  const words = text.split(' ')
  const total = words.length

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => {
        const start = i / total
        const end = (i + 1) / total
        return (
          <span key={`${word}-${i}`}>
            <WordText progress={scrollYProgress} range={[start, end]}>
              {word}
            </WordText>
            {i < total - 1 ? <span className="inline-block">&nbsp;</span> : null}
          </span>
        )
      })}
    </p>
  )
}

export { Word }
