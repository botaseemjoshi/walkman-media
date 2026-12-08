import { useLayoutEffect, useRef } from 'react'
import { ArrowUp } from 'lucide-react'
import { gsap, prefersReducedMotion, scrollToTarget } from '../animations/gsap'
import { brand, navLinks } from '../content'

export default function Footer() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      // Reveal-from-under: the footer content trails the scroll as it comes into view.
      gsap.fromTo(
        '.footer-inner',
        { yPercent: -35 },
        {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true },
        },
      )
      gsap.from('.footer-word svg', {
        yPercent: 100,
        duration: 1.4,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.footer-word', start: 'top 95%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <footer ref={root} className="relative overflow-hidden bg-cream text-ink" aria-label="Footer">
      <div className="footer-inner px-5 pt-16 md:px-8 md:pt-20">
        <div className="grid gap-10 border-b border-ink/15 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-script text-[44px] leading-none">WalkMan</p>
            <p className="mt-3 max-w-[30ch] text-[14px] leading-relaxed text-ink/70">{brand.description}</p>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow text-ink/45">Navigate</p>
            <ul className="mt-4 space-y-2">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToTarget(l.id)
                    }}
                    className="link-underline text-[15px] font-bold uppercase tracking-[0.02em]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow text-ink/45">Contact</p>
            <a href={brand.emailHref} className="link-underline mt-4 inline-block text-[15px] font-bold">
              {brand.email}
            </a>
            <p className="mt-2 text-[13px] text-ink/60">Reply within one working day.</p>
          </div>
          <div className="flex flex-col items-start justify-between gap-6">
            <div>
              <p className="eyebrow text-ink/45">Studio</p>
              <p className="mt-4 text-[15px] font-bold uppercase">{brand.positioning}</p>
              <p className="mt-1 text-[13px] text-ink/60">{brand.tagline}</p>
            </div>
            <button
              type="button"
              onClick={() => scrollToTarget(0)}
              className="group inline-flex items-center gap-3 text-[12px] font-extrabold uppercase tracking-[0.08em]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/25 transition-colors duration-300 group-hover:bg-ink group-hover:text-cream">
                <ArrowUp size={16} aria-hidden="true" />
              </span>
              Back to top
            </button>
          </div>
        </div>

        <div className="footer-word overflow-hidden pt-6" aria-hidden="true">
          <svg viewBox="0 0 1000 205" className="block w-full">
            <text
              x="0"
              y="198"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              fontFamily="Anton, Impact, sans-serif"
              fontSize="262"
              fill="currentColor"
            >
              WALKMAN
            </text>
          </svg>
        </div>

        <div className="flex flex-col gap-2 py-6 text-[11px] font-bold uppercase tracking-[0.12em] text-ink/55 sm:flex-row sm:items-center sm:justify-between">
          <span>© {brand.year} {brand.name}</span>
          <span>{brand.tagline}</span>
          <a href={brand.website} target="_blank" rel="noreferrer" className="link-underline w-fit">
            walkmanmedia.in ↗
          </a>
        </div>
      </div>
    </footer>
  )
}
