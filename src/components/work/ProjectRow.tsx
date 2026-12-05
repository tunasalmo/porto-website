import { Link } from 'react-router-dom'
import type { Project } from '../../data/projects'

type Props = {
  project: Project
  onHover: (project: Project | null, anchor?: { x: number; y: number }) => void
}

export function ProjectRow({ project, onHover }: Props) {
  const handleFocus = (e: React.FocusEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    onHover(project, { x: rect.right - 420, y: rect.top - 40 })
  }

  return (
    <Link
      to={`/work/${project.slug}`}
      className="work-row group"
      data-cursor="view"
      onMouseEnter={() => onHover(project)}
      onMouseLeave={() => onHover(null)}
      onFocus={handleFocus}
      onBlur={() => onHover(null)}
      aria-label={`${project.title}, ${project.tagline}, ${project.year}`}
    >
      <span className="label text-stone">{project.index}</span>

      <span className="min-w-0">
        <span className="work-row__title block font-display text-[clamp(2rem,4.4vw,4rem)] leading-[1.02] tracking-tight">
          {project.title}
          <span className="ml-2 hidden italic text-stone sm:inline">— {project.tagline}</span>
        </span>
        <span className="mt-1 block text-[13px] text-stone sm:hidden">{project.tagline}</span>
      </span>

      <span className="label hidden text-stone md:block">{project.tech.slice(0, 3).join(' · ')}</span>

      <span className="flex items-center justify-end gap-3">
        <span className="label hidden text-stone md:block">{project.year}</span>
        <svg
          className="work-row__arrow shrink-0"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path d="M5 19 19 5M8 5h11v11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>

      <span className="col-span-3 mt-4 block md:hidden">
        <span className="shot block">
          <img
            src={project.shots[0].src}
            alt={project.shots[0].alt}
            width={project.shots[0].width}
            height={project.shots[0].height}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover object-top"
          />
        </span>
      </span>
    </Link>
  )
}
