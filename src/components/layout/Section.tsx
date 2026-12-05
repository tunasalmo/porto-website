import type { ReactNode } from 'react'
import { Reveal } from '../motion/Reveal'

type Props = {
  id: string
  index: string
  label: string
  children: ReactNode
  className?: string
}

export function Section({ id, index, label, children, className = '' }: Props) {
  return (
    <section id={id} className={`rule scroll-mt-16 ${className}`} aria-labelledby={`${id}-title`}>
      <div className="page-shell gutter py-16 md:py-24">
        <Reveal y={12}>
          <div className="mb-10 flex items-baseline justify-between md:mb-16">
            <span className="label text-stone">
              {index} / {label}
            </span>
            <span className="hidden h-px flex-1 bg-line md:mx-8 md:block" aria-hidden="true" />
          </div>
        </Reveal>
        <h2 id={`${id}-title`} className="sr-only">
          {label}
        </h2>
        {children}
      </div>
    </section>
  )
}
