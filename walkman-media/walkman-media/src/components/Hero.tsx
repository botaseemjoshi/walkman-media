import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { gsap, prefersReducedMotion, scrollToTarget } from '../animations/gsap'
import { brand } from '../content'
import LiquidText from './LiquidText'

const WORD = 'WALKMAN'

/** Badge with text on a circular path, rotating slowly (reference: "LET'S WORK TOGETHER"). */
export function RoundBadge({ text, onClick, href, className = '' }: { text: string; onClick?: () => void; href?: string; className?: string }) {
  const id = `badge-${text.replace(/\W/g, '').toLowerCase()}`
  return (
    <a
      href={href ?? '#contact'}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault()
          onClick()
        }
      }}
      className={`group relative block aspect-square rounded-full ${className}`}
      aria-label={text.replace(/[•·]/g, '').trim()}
      data-cursor="Talk"
    >
      <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id={id} d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <circle cx="60" cy="60" r="58" fill="none" stroke="currentColor" strokeOpacity=".9" strokeWidth="1" />
        <text fontSize="10" fontWeight="700" fill="currentColor">
          <textPath href={`#${id}`} textLength="286" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[var(--ease-expo)] group-hover:rotate-45">
        <ArrowUpRight className="h-[26%] w-[26%]" strokeWidth={1.6} />
      </span>
    </a>
  )
}

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null)
  const word = useRef<HTMLSpanElement>(null)
  const [fit, setFit] = useState({ size: 200, scaleY: 1.9, h: 0, mobile: false })

  // Width-fit the word, then stretch it vertically to the reference's proportions.
  useLayoutEffect(() => {
    const measure = () => {
      const vw = window.innerWidth
      const vh = window.innerHeight
      // Phones and portrait tablets: wider word, sub-block stacked right under it.
      const mobile = vw < 768 || vh / vw > 1.2
      const targetW = mobile ? vw * (vw < 768 ? 0.92 : 0.84) : Math.min(vw * 0.64, 1500)
      const c = document.createElement('canvas').getContext('2d')!
      c.font = `400 100px Anton`
      const m = c.measureText(WORD)
      const size = (targetW / m.width) * 100
      const cap = (m.actualBoundingBoxAscent || 73) * (size / 100)
      // Leave ~250px under the word for MEDIA, keywords and the scroll cue.
      const targetH = mobile
        ? Math.min(vh * 0.47, targetW * 0.95, vh * 0.83 - 250)
        : Math.min(vh * 0.5, targetW * 0.55, vh * 0.9 - 290)
      const scaleY = Math.max(1, Math.min(mobile ? 3.2 : 2.6, targetH / cap))
      setFit({ size, scaleY, h: cap * scaleY, mobile })
    }
    measure()
    document.fonts?.ready.then(measure)
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.hero-letter', { yPercent: 105 })
      gsap.set('.hero-fade', { autoAlpha: 0, y: 24 })
      gsap.set('.hero-sub', { yPercent: 110 })
    }, root)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!ready) return
    const reduced = prefersReducedMotion()
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.to('.hero-letter', { yPercent: 0, duration: reduced ? 0.01 : 1.5, stagger: reduced ? 0 : 0.055 })
        .to('.hero-sub', { yPercent: 0, duration: 1.1 }, '-=1.0')
        .to('.hero-fade', { autoAlpha: 1, y: 0, duration: 1, stagger: 0.07 }, '-=0.85')

      if (!reduced) {
        // Hero drifts up and dims slightly as the dark About section rolls over it.
        gsap.to('.hero-parallax', {
          yPercent: -18,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
      }
    }, root)
    return () => ctx.revert()
  }, [ready])

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-title"
      className="relative h-[100svh] min-h-[560px] overflow-hidden bg-cream text-ink"
    >
      <h1 id="hero-title" className="sr-only">
        {brand.name}: {brand.headline} An {brand.positioning}.
      </h1>

      <div className="hero-parallax absolute inset-0">
        {/* Giant wordmark */}
        <div className="absolute inset-x-0 flex justify-center" style={{ top: fit.mobile ? '17svh' : '10svh' }}>
          <LiquidText className="relative" strength={80}>
            <span
              ref={word}
              aria-hidden="true"
              className="block origin-top whitespace-nowrap font-display leading-[0.8] tracking-[-0.005em]"
              style={{ fontSize: `${fit.size}px`, transform: `scaleY(${fit.scaleY})` }}
            >
              <span className="flex overflow-hidden pt-[0.06em]">
                {WORD.split('').map((ch, i) => (
                  <span key={i} className="hero-letter inline-block will-change-transform">
                    {ch}
                  </span>
                ))}
              </span>
            </span>
          </LiquidText>
        </div>

        {/* Secondary line + keyword arc, as in the reference ("DEVELOPER / VISUALS • CODE • EXPERIENCE") */}
        <div
          className="absolute inset-x-0 bottom-[19svh] flex flex-col items-center md:bottom-[17svh]"
          // The block sits right under the measured wordmark, so it never collides on short screens.
          style={fit.h ? { top: `calc(${fit.mobile ? 17 : 10}svh + ${Math.round(fit.h + (fit.mobile ? 34 : 18))}px)`, bottom: 'auto' } : undefined}
        >
          <span className="overflow-hidden">
            <span
              aria-hidden="true"
              className="hero-sub block font-display text-[clamp(48px,6vw,108px)] leading-[0.9] tracking-[0.005em]"
              style={{ transform: 'scaleY(1.25)' }}
            >
              MEDIA
            </span>
          </span>
          <div className="hero-fade relative mt-3 flex items-end gap-5 text-[11px] font-extrabold tracking-[0.04em] md:mt-3 md:gap-9 md:text-[13px]">
            <span className="translate-y-3">CREATE</span>
            <i className="mb-[2px] block h-[6px] w-[6px] translate-y-1.5 rounded-full bg-ink" aria-hidden="true" />
            <span>EDIT</span>
            <i className="mb-[2px] block h-[6px] w-[6px] translate-y-1.5 rounded-full bg-ink" aria-hidden="true" />
            <span className="translate-y-3">GROW</span>
          </div>
          <button
            type="button"
            onClick={() => scrollToTarget('about')}
            className="hero-fade mt-7 flex flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.04em] md:text-[12px]"
          >
            Scroll to explore
            <span className="relative block h-6 w-px bg-ink" aria-hidden="true">
              <span className="absolute -bottom-1.5 left-1/2 block h-2.5 w-2.5 -translate-x-1/2 animate-bounce rounded-full border border-ink" />
            </span>
          </button>
        </div>

        {/* Bottom corners */}
        <div className="hero-fade absolute bottom-6 left-5 flex items-end gap-2 md:bottom-9 md:left-8">
          <span className="text-[12px] font-extrabold md:text-[14px]">{brand.year}</span>
          <span className="font-script text-[28px] leading-[0.6] text-ink/80 md:text-[34px]">WalkMan</span>
        </div>
        <div className="hero-fade absolute bottom-5 right-5 flex flex-col items-center gap-2 md:bottom-8 md:right-8">
          <RoundBadge
            text="LET'S WORK TOGETHER • LET'S WORK TOGETHER • "
            onClick={() => scrollToTarget('contact')}
            className="w-[84px] md:w-[118px]"
          />
          <span className="hidden text-[11px] font-extrabold uppercase tracking-[0.04em] md:block">
            {brand.positioning}
          </span>
        </div>
      </div>
    </section>
  )
}
