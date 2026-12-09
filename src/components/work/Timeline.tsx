import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import type { TimelineItem } from '../../data/site'
import { Reveal } from '../motion/Reveal'

const kindLabel: Record<TimelineItem['kind'], string> = {
  work: 'Work',
  education: 'Education',
  certificate: 'Certificate',
}

export function Timeline({ items }: { items: TimelineItem[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.85'],
  })
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <div ref={ref} className="relative pl-6 md:pl-0">
      <div className="absolute bottom-0 left-0 top-0 w-px bg-line md:left-[11.5rem]" aria-hidden="true">
        <motion.div
          className="h-full w-full origin-top bg-ink"
          style={{ scaleY }}
        />
      </div>

      <ol className="space-y-10 md:space-y-14">
        {items.map((item, i) => (
          <li key={`${item.title}-${i}`} className="relative md:grid md:grid-cols-[9rem_1fr] md:gap-14">
            <div className="mb-2 md:mb-0 md:pr-6 md:text-right">
              <span className="label text-stone">{item.period}</span>
            </div>
            <span
              className="absolute -left-6 top-1.5 h-2 w-2 rounded-full border border-ink bg-bone md:left-[calc(11.5rem-4px)]"
              aria-hidden="true"
            />
            <Reveal y={18} delay={0.04}>
              <div className="md:pl-8">
                <span className="label text-signal">{kindLabel[item.kind]}</span>
                <h3 className="mt-2 text-xl font-medium tracking-tight md:text-2xl">{item.title}</h3>
                <p className="mt-1 text-sm text-stone">{item.org}</p>
                <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-ink/80">{item.detail}</p>
                {item.credential && (
                  <div className="mt-4 max-w-[52ch] border-t border-line pt-4">
                    <dl className="grid grid-cols-2 gap-x-6 gap-y-3">
                      <div>
                        <dt className="label text-stone">Issued</dt>
                        <dd className="mt-1 text-sm">{item.credential.issueDate}</dd>
                      </div>
                      <div>
                        <dt className="label text-stone">Expires</dt>
                        <dd className="mt-1 text-sm">{item.credential.expirationDate}</dd>
                      </div>
                      <div className="col-span-2">
                        <dt className="label text-stone">Credential ID</dt>
                        <dd className="mt-1 font-mono text-sm">{item.credential.id}</dd>
                      </div>
                      <div className="col-span-2">
                        <dt className="label text-stone">Skills</dt>
                        <dd className="mt-2 flex flex-wrap gap-2">
                          {item.credential.skills.map((skill) => (
                            <span key={skill} className="rounded-full border border-line px-3 py-1 text-[13px] text-ink/80">
                              {skill}
                            </span>
                          ))}
                        </dd>
                      </div>
                    </dl>
                  </div>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  )
}
