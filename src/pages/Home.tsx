import { useState } from 'react'
import { Link } from 'react-router-dom'
import { site, about, metrics, skillGroups, timeline, marqueeSkills } from '../data/site'
import { projects, type Project } from '../data/projects'
import { useSeo } from '../hooks/useSeo'
import { Section } from '../components/layout/Section'
import { Footer } from '../components/layout/Footer'
import { EmailLink } from '../components/layout/EmailLink'
import { SplitLines } from '../components/motion/SplitLines'
import { Reveal } from '../components/motion/Reveal'
import { Marquee } from '../components/motion/Marquee'
import { ScrollWords } from '../components/motion/ScrollWords'
import { Counter } from '../components/motion/Counter'
import { Magnetic } from '../components/cursor/Magnetic'
import { ProjectRow } from '../components/work/ProjectRow'
import { ProjectPreview } from '../components/work/ProjectPreview'
import { Timeline } from '../components/work/Timeline'

export function Home() {
  const [hovered, setHovered] = useState<Project | null>(null)
  const [anchor, setAnchor] = useState<{ x: number; y: number } | null>(null)

  useSeo({
    title: 'Saddam Muhammad | Web Developer Portfolio',
    description:
      'Informatics Engineering graduate building web apps with Laravel, Next.js, and PostgreSQL. Four shipped projects: shared finance, sales prediction, pre-order, and product recommendations.',
    path: '/',
  })

  const onHover = (project: Project | null, a?: { x: number; y: number }) => {
    setHovered(project)
    setAnchor(a ?? null)
  }

  return (
    <>
      <main id="main" className="page-main relative z-10 bg-bone">
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-bone"
        >
          Skip to content
        </a>

        {/* ---------------- hero ---------------- */}
        <section className="relative flex min-h-[100svh] flex-col justify-between pt-16">
          <div className="page-shell gutter flex flex-1 items-center py-16">
            <div className="grid w-full grid-cols-12 gap-x-6 gap-y-10">
              <div className="col-span-12 lg:col-span-9">
                <Reveal y={10} delay={0.05}>
                  <p className="label mb-6 flex items-center gap-3 text-stone">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                    {site.role} · {site.location.split(',')[0]}
                  </p>
                </Reveal>
                <SplitLines
                  as="h1"
                  lines={['I build web apps', 'that handle data,', 'money, and orders.']}
                  className="text-hero text-balance"
                  delay={0.1}
                  stagger={0.08}
                />
              </div>

              <div className="col-span-12 flex flex-col justify-end gap-8 md:col-span-7 lg:col-span-3">
                <Reveal delay={0.35}>
                  <p className="text-lead max-w-[36ch]">{site.support}</p>
                </Reveal>

                <Reveal delay={0.45}>
                  <div className="flex flex-wrap items-center gap-3">
                    <Magnetic strength={10}>
                      <a href="#work" className="btn btn--solid" data-cursor="link">
                        <span className="sweep" />
                        Selected work
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                          <path d="M3 9 9 3M4.5 3H9v4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </a>
                    </Magnetic>
                    <Magnetic strength={10}>
                      <a href={site.cv} download className="btn btn--ghost" data-cursor="link">
                        <span className="sweep" />
                        Download CV
                      </a>
                    </Magnetic>
                  </div>
                </Reveal>

                <Reveal delay={0.55}>
                  <div className="flex items-center gap-3 border-t border-line pt-4">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
                    </span>
                    <span className="label text-stone">{site.status}</span>
                    <span className="ml-auto label text-stone">2026</span>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>

          <div className="rule">
            <Marquee items={marqueeSkills} className="py-4" />
          </div>
        </section>

        {/* ---------------- work ---------------- */}
        <Section id="work" index="01" label="Selected Work">
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
              <h3 className="text-section text-balance">Four projects, shipped end to end.</h3>
              <p className="max-w-[34ch] text-sm text-stone">
                Each one solves a specific problem, with the rules enforced on the server and evidence you
                can open in the repo.
              </p>
            </div>
          </Reveal>

          <div className="work-list">
            {projects.map((project) => (
              <ProjectRow key={project.slug} project={project} onHover={onHover} />
            ))}
          </div>
          <div className="rule-b" aria-hidden="true" />

          <Reveal>
            <div className="mt-8 flex items-center justify-between">
              <p className="text-sm text-stone">All repositories are public.</p>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="link-sweep text-sm"
                data-cursor="open"
              >
                {site.githubLabel} ↗
              </a>
            </div>
          </Reveal>
        </Section>

        <ProjectPreview project={hovered} anchor={anchor} />

        {/* ---------------- about ---------------- */}
        <Section id="about" index="02" label="About">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10">
            <div className="col-span-12 lg:col-span-8">
              <ScrollWords
                text={about[0]}
                className="font-display text-[clamp(1.8rem,3.4vw,3.25rem)] leading-[1.15] tracking-tight"
              />
            </div>
            <div className="col-span-12 flex flex-col gap-6 lg:col-span-4 lg:pt-2">
              {about.slice(1).map((p) => (
                <Reveal key={p.slice(0, 24)}>
                  <p className="max-w-[42ch] text-[15px] leading-[1.65] text-ink/75">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-8 border-t border-line pt-8 md:grid-cols-4">
            {metrics.map((m, i) => (
              <Reveal key={m.label} delay={i * 0.06}>
                <div>
                  <span className="font-display text-[clamp(2.5rem,4vw,3.75rem)] leading-none">
                    <Counter value={m.value} suffix={m.suffix} />
                  </span>
                  <p className="label mt-2 text-stone">{m.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ---------------- skills ---------------- */}
        <Section id="skills" index="03" label="Skills">
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group, i) => (
              <Reveal key={group.title} delay={i * 0.05}>
                <div className="border-t border-line pt-4">
                  <h3 className="label mb-4 text-ink">{group.title}</h3>
                  <ul className="space-y-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="text-[15px] text-ink/75">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ---------------- experience ---------------- */}
        <Section id="experience" index="04" label="Experience & Education">
          <div className="mb-12 grid grid-cols-12 gap-6">
            <h3 className="col-span-12 text-section md:col-span-8">
              Warehouse shifts, a degree, and the certificates in between.
            </h3>
            <p className="col-span-12 self-end text-sm text-stone md:col-span-3 md:col-start-10">
              Accuracy from checking orders, patience from debugging them.
            </p>
          </div>
          <Timeline items={timeline} />
        </Section>

        {/* ---------------- contact ---------------- */}
        <section id="contact" className="scroll-mt-16 bg-ink text-bone">
          <div className="page-shell gutter pb-24 pt-16 md:pb-32 md:pt-24">
            <Reveal y={12}>
              <div className="mb-16 flex items-baseline justify-between">
                <span className="label text-bone/50">05 / Contact</span>
                <span className="label text-bone/50">{site.status}</span>
              </div>
            </Reveal>

            <Reveal>
              <h2 className="max-w-[18ch] font-display text-[clamp(2.5rem,5.5vw,5.25rem)] leading-[0.98] tracking-tight">
                Hiring for a junior role? <span className="italic text-bone/60">Tell me what needs building.</span>
              </h2>
            </Reveal>

            <div className="mt-12">
              <EmailLink className="text-[clamp(1.5rem,5.6vw,4.75rem)]" />
            </div>

            <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/15 pt-8 md:grid-cols-12">
              <div className="md:col-span-4">
                <p className="label mb-2 text-bone/40">Elsewhere</p>
                <ul className="space-y-2 text-[15px]">
                  <li>
                    <a href={site.github} target="_blank" rel="noreferrer" className="link-sweep" data-cursor="open">
                      GitHub ↗
                    </a>
                  </li>
                  <li>
                    <a href={site.linkedin} target="_blank" rel="noreferrer" className="link-sweep" data-cursor="open">
                      LinkedIn ↗
                    </a>
                  </li>
                  <li>
                    <a href={site.cv} download className="link-sweep" data-cursor="link">
                      CV (PDF) ↓
                    </a>
                  </li>
                </ul>
              </div>
              <div className="md:col-span-4">
                <p className="label mb-2 text-bone/40">Based in</p>
                <p className="text-[15px] text-bone/80">{site.location}</p>
                <p className="mt-1 text-[15px] text-bone/50">Open to relocate and remote.</p>
              </div>
              <div className="md:col-span-4">
                <p className="label mb-2 text-bone/40">Response</p>
                <p className="text-[15px] text-bone/80">
                  I reply to email within one working day, usually with a link to something I have built.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="bg-bone px-[var(--gutter)] py-6">
          <div className="page-shell flex items-center justify-between">
            <Link to="/" className="label text-stone">
              Saddam Muhammad
            </Link>
            <a href="#work" className="label text-stone hover:text-ink">
              Back to top ↑
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
