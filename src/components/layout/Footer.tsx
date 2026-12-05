import { site } from '../../data/site'

export function Footer() {
  return (
    <footer className="footer-reveal fixed inset-x-0 bottom-0 z-0 bg-bone" aria-label="Footer">
      <div className="page-shell gutter flex h-full flex-col justify-between pb-6 pt-14">
        <div>
          <p className="label text-stone">Saddam Muhammad — Portfolio 2026</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 inline-block font-display text-[clamp(2rem,5vw,4rem)] leading-none tracking-tight underline-offset-4 hover:underline"
          >
            {site.email}
          </a>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <a href={site.github} target="_blank" rel="noreferrer" className="link-sweep" data-cursor="open">
              GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="link-sweep" data-cursor="open">
              LinkedIn
            </a>
            <a href={site.cv} download className="link-sweep" data-cursor="link">
              Download CV
            </a>
            <a href={`mailto:${site.email}`} className="link-sweep">
              Email
            </a>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-4">
            <p className="text-xs text-stone">
              {site.location} · Built with React, Vite, and Motion. No trackers.
            </p>
            <p className="label text-stone">© 2026</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
