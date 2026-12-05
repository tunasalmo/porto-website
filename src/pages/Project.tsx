import { motion } from 'framer-motion'
import { Link, Navigate, useParams } from 'react-router-dom'
import { getNeighbours, getProject } from '../data/projects'
import { site } from '../data/site'
import { useSeo } from '../hooks/useSeo'
import { Reveal, EASE } from '../components/motion/Reveal'

export function ProjectPage() {
  const { slug = '' } = useParams()
  const project = getProject(slug)

  useSeo({
    title: project ? `${project.title} — ${project.tagline} | Saddam Muhammad` : 'Project | Saddam Muhammad',
    description: project?.summary ?? 'Project detail.',
    path: `/work/${slug}`,
  })

  if (!project) return <Navigate to="/" replace />

  const { prev, next } = getNeighbours(project.slug)
  const [hero, ...rest] = project.shots

  return (
    <>
      <main id="main" className="relative z-10 bg-bone pt-16">
        <div className="page-shell gutter flex items-center justify-between py-6">
          <Link to="/" className="label flex items-center gap-2 text-stone transition-colors hover:text-ink">
            <span aria-hidden="true">←</span> All work
          </Link>
          <span className="label text-stone">
            {project.index} / 04
          </span>
        </div>

        <header className="page-shell gutter pb-10 md:pb-14">
          <div className="grid grid-cols-12 gap-x-6 gap-y-8">
            <div className="col-span-12 lg:col-span-9">
              <p className="label mb-4 text-stone">{project.tagline}</p>
              <motion.h1
                layoutId={`project-title-${project.slug}`}
                className="text-hero text-balance"
                style={{ fontStyle: 'normal' }}
              >
                {project.title}
              </motion.h1>
            </div>
            <div className="col-span-12 self-end lg:col-span-3">
              <Reveal delay={0.15}>
                <p className="text-lead max-w-[38ch]">{project.summary}</p>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.2}>
            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 md:grid-cols-4">
              <div>
                <dt className="label text-stone">Year</dt>
                <dd className="mt-1 text-sm">{project.year}</dd>
              </div>
              <div>
                <dt className="label text-stone">Role</dt>
                <dd className="mt-1 text-sm">{project.role}</dd>
              </div>
              <div>
                <dt className="label text-stone">Stack</dt>
                <dd className="mt-1 text-sm">{project.tech.slice(0, 3).join(', ')}</dd>
              </div>
              <div>
                <dt className="label text-stone">Links</dt>
                <dd className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  <a href={project.repo} target="_blank" rel="noreferrer" className="link-sweep" data-cursor="open">
                    Code ↗
                  </a>
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer" className="link-sweep" data-cursor="open">
                      Live demo ↗
                    </a>
                  )}
                </dd>
              </div>
            </dl>
          </Reveal>
        </header>

        <motion.figure
          className="page-shell px-[var(--gutter)]"
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1, ease: EASE, delay: 0.1 }}
        >
          <div className="shot">
            <img
              src={hero.src}
              alt={hero.alt}
              width={hero.width}
              height={hero.height}
              fetchPriority="high"
              className="w-full"
            />
          </div>
        </motion.figure>

        <div className="page-shell gutter grid grid-cols-12 gap-x-6 gap-y-12 py-16 md:py-24">
          <div className="col-span-12 md:col-span-3">
            <h2 className="label text-stone">01 / Problem</h2>
          </div>
          <div className="col-span-12 md:col-span-9">
            <p className="max-w-[62ch] font-display text-[clamp(1.5rem,2.4vw,2.25rem)] leading-[1.25] tracking-tight">
              {project.problem}
            </p>
          </div>

          <div className="col-span-12 md:col-span-3">
            <h2 className="label text-stone">02 / Solution</h2>
          </div>
          <div className="col-span-12 md:col-span-9">
            <p className="max-w-[62ch] text-[17px] leading-[1.65] text-ink/80">{project.solution}</p>
          </div>

          <div className="col-span-12 md:col-span-3">
            <h2 className="label text-stone">03 / Evidence</h2>
          </div>
          <div className="col-span-12 md:col-span-9">
            <ul className="divide-y divide-line border-t border-line">
              {project.evidence.map((item, i) => (
                <Reveal key={item} delay={i * 0.04}>
                  <li className="flex gap-6 py-5">
                    <span className="label pt-1 text-stone">{String(i + 1).padStart(2, '0')}</span>
                    <span className="max-w-[64ch] text-[15px] leading-relaxed text-ink/85">{item}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="col-span-12 md:col-span-3">
            <h2 className="label text-stone">04 / Technology</h2>
          </div>
          <div className="col-span-12 md:col-span-9">
            <ul className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li key={t} className="rounded-full border border-line px-3 py-1.5 text-[13px] text-ink/80">
                  {t}
                </li>
              ))}
            </ul>
            {project.note && <p className="mt-6 max-w-[52ch] text-sm text-stone">{project.note}</p>}
          </div>
        </div>

        {rest.length > 0 && (
          <section className="page-shell gutter pb-20" aria-label="Screenshots">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {rest.map((shot, i) => (
                <motion.figure
                  key={shot.src}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-8%' }}
                  transition={{ duration: 0.7, ease: EASE, delay: (i % 2) * 0.08 }}
                >
                  <div className="shot">
                    <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" />
                  </div>
                </motion.figure>
              ))}
            </div>
          </section>
        )}

        <section className="rule" aria-label="Project navigation">
          <div className="page-shell gutter grid grid-cols-1 gap-8 py-12 md:grid-cols-2">
            {prev && (
              <Link
                to={`/work/${prev.slug}`}
                className="group flex items-center gap-4"
                data-cursor="view"
              >
                <span className="label text-stone">← Previous</span>
                <span className="font-display text-3xl transition-transform duration-500 group-hover:-translate-x-1 md:text-4xl">
                  {prev.title}
                </span>
              </Link>
            )}
            {next && (
              <Link
                to={`/work/${next.slug}`}
                className="group flex items-center justify-start gap-4 md:justify-end"
                data-cursor="view"
              >
                <span className="order-2 font-display text-3xl transition-transform duration-500 group-hover:translate-x-1 md:order-1 md:text-4xl">
                  {next.title}
                </span>
                <span className="label order-1 text-stone md:order-2">Next →</span>
              </Link>
            )}
          </div>
        </section>

        <section className="bg-ink text-bone">
          <div className="page-shell gutter flex flex-col justify-between gap-6 py-14 md:flex-row md:items-end">
            <div>
              <p className="label text-bone/50">Contact</p>
              <a href={`mailto:${site.email}`} className="mt-3 block font-display text-[clamp(1.75rem,3.4vw,3rem)] leading-none" data-cursor="link">
                {site.email}
              </a>
            </div>
            <div className="flex flex-wrap gap-6 text-sm">
              <a href={site.github} target="_blank" rel="noreferrer" className="link-sweep" data-cursor="open">
                GitHub ↗
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="link-sweep" data-cursor="open">
                LinkedIn ↗
              </a>
              <a href={site.cv} download className="link-sweep" data-cursor="link">
                CV ↓
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
