import { site } from '../../data/site'

export function EmailLink({ className = '' }: { className?: string }) {
  const chars = site.email.split('')

  return (
    <a
      href={`mailto:${site.email}`}
      className={`email-link group relative inline-block break-all font-display leading-[0.95] tracking-tight ${className}`}
      data-cursor="link"
      aria-label={`Email ${site.email}`}
    >
      {chars.map((c, i) => (
        <span
          key={i}
          className="email-letter inline-block transition-transform duration-500 group-hover:-translate-y-[0.08em] group-focus-visible:-translate-y-[0.08em]"
          style={{ transitionDelay: `${(i % 12) * 18}ms` }}
        >
          {c === '@' ? <span className="text-signal/90">@</span> : c}
        </span>
      ))}
      <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100 group-focus-visible:scale-x-100" />
    </a>
  )
}
