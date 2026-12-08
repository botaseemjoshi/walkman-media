import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, isMobile, prefersReducedMotion } from '../animations/gsap'
import { services, showcases, type Showcase } from '../content'

const BASELINE = 300
/** Where drips leave each letter, as fractions of that glyph's width. */
const DRIP_ANCHORS: Record<number, number[]> = { 0: [0.24, 0.5, 0.78], 1: [0.32, 0.62], 2: [0.16, 0.86], 3: [0.15, 0.88] }

type Drip = { x: number; w: number; h: number; fall: number; r: number; delay: number }

function seeded(n: number) {
  const x = Math.sin(n * 91.17) * 43758.5453
  return x - Math.floor(x)
}

/** Giant gold "WORK" whose letters ooze when scrolled (reference ~86–90s). */
function WorkWord({ onDrips }: { onDrips: (d: Drip[]) => void }) {
  const text = useRef<SVGTextElement>(null)

  useLayoutEffect(() => {
    const build = () => {
      const t = text.current
      if (!t) return
      const drips: Drip[] = []
      let k = 1
      for (let i = 0; i < 4; i++) {
        const box = t.getExtentOfChar(i)
        for (const f of DRIP_ANCHORS[i]) {
          const r = seeded(k++)
          drips.push({
            x: box.x + box.width * f,
            w: 14 + r * 14,
            h: 40 + seeded(k++) * 130,
            fall: 80 + seeded(k++) * 160,
            r: 9 + seeded(k++) * 10,
            delay: seeded(k++) * 0.35,
          })
        }
      }
      onDrips(drips)
    }
    build()
    document.fonts?.ready.then(build)
  }, [onDrips])

  return (
    <text
      ref={text}
      x="500"
      y={BASELINE}
      textAnchor="middle"
      textLength="960"
      lengthAdjust="spacingAndGlyphs"
      fontFamily="'Manrope Variable', Manrope, sans-serif"
      fontWeight="800"
      fontSize="330"
      letterSpacing="-8"
      fill="currentColor"
    >
      WORK
    </text>
  )
}

function ShowcaseCard({ item, index }: { item: Showcase; index: number }) {
  const palette = {
    ink: { bg: '#161413', type: '#342e2a', disc: '#ccb07b' },
    wine: { bg: '#2a0c16', type: '#561a2e', disc: '#ccb07b' },
    sand: { bg: '#2e2519', type: '#5a4830', disc: '#8b1538' },
    smoke: { bg: '#1c1c1e', type: '#3b3a3e', disc: '#e2cfa6' },
  }[item.tone]

  return (
    <article
      className="work-card group relative h-full w-full overflow-hidden rounded-[4px] border border-white/[.06]"
      style={{ background: palette.bg }}
      data-cursor="Soon"
      aria-label={`${item.title}: showcase placeholder ${item.slot}`}
    >
      <div className="work-poster absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover:scale-[1.04]">
        {/* Poster typography, like the dimmed project screenshots in the reference */}
        <div
          className="absolute left-[4%] top-[6%] origin-top-left font-display uppercase leading-[0.82]"
          style={{ color: palette.type, fontSize: 'clamp(70px, 11.5vw, 210px)', transform: 'scaleY(1.18)' }}
          aria-hidden="true"
        >
          <span className="block">{item.poster[0]}</span>
          <span className="block text-transparent" style={{ WebkitTextStroke: `2px ${palette.type}` }}>
            {item.poster[1]}
          </span>
          <span className="block">{item.poster[2]}</span>
        </div>
        <div
          className="absolute right-[7%] top-1/2 aspect-square w-[34%] -translate-y-1/2 rounded-full opacity-90"
          style={{ background: `radial-gradient(circle at 35% 30%, ${palette.disc}, ${palette.disc}00 72%)` }}
          aria-hidden="true"
        />
        <div
          className="absolute right-[12%] top-1/2 aspect-square w-[22%] -translate-y-1/2 rounded-full border border-white/15"
          aria-hidden="true"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/35 to-transparent" aria-hidden="true" />

      <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full border border-dashed border-white/25 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-cream/60 md:right-7 md:top-7">
        Placeholder · add case study
      </div>

      <div className="absolute inset-x-5 bottom-6 md:inset-x-10 md:bottom-10">
        <p className="eyebrow flex items-center gap-3 text-cream/70">
          <span className="block h-px w-8 bg-cream/50" aria-hidden="true" />
          {item.area} · {item.slot}
        </p>
        <h3 className="mt-3 text-[clamp(38px,6vw,104px)] font-semibold leading-[0.95] tracking-[-0.04em] text-cream">
          {item.title}
        </h3>
        <p className="mt-4 max-w-[46ch] text-[14px] leading-relaxed text-cream/65 md:text-[15px]">{item.description}</p>
      </div>
      <span className="absolute bottom-6 right-6 font-display text-[clamp(40px,5vw,80px)] leading-none text-cream/10 md:bottom-9 md:right-10">
        {String(index + 1).padStart(2, '0')}
      </span>
    </article>
  )
}

export default function Work() {
  const root = useRef<HTMLElement>(null)
  const [drips, setDrips] = useState<Drip[]>([])
  const [ticker, setTicker] = useState(0)
  const dripKey = drips.map((d) => d.x.toFixed(0)).join(',')

  useLayoutEffect(() => {
    const reduced = prefersReducedMotion()
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set('.drip', { autoAlpha: 0 })
        return
      }
      const mobile = isMobile()
      // Pinned intro: the word rises into frame, then melts.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.work-intro',
          start: 'top top',
          end: mobile ? '+=90%' : '+=140%',
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => setTicker(Math.min(services.length - 1, Math.floor(self.progress * services.length))),
        },
      })
      tl.fromTo('.work-svg', { yPercent: 34, scale: 0.94 }, { yPercent: 0, scale: 1, ease: 'power2.out', duration: 1 })
        .to('.work-hint', { autoAlpha: 0, y: -40, duration: 0.5 }, 0.55)
        .to('.work-svg', { yPercent: -6, duration: 0.6, ease: 'none' }, 1)

      gsap.utils.toArray<SVGGElement>('.drip').forEach((d) => {
        const delay = Number(d.dataset.delay)
        const h = Number(d.dataset.h)
        const fall = Number(d.dataset.fall)
        const stem = d.querySelector('rect')!
        const ball = d.querySelector('circle')!
        tl.fromTo(stem, { attr: { height: 0 } }, { attr: { height: h }, ease: 'power1.in', duration: 0.6 }, 0.6 + delay)
          .fromTo(
            ball,
            { attr: { cy: BASELINE - 10, r: 0 } },
            { attr: { cy: BASELINE + h + fall, r: Number(ball.dataset.r) }, ease: 'power2.in', duration: 0.9 },
            0.65 + delay,
          )
      })

      gsap.from('.work-title', {
        yPercent: 100,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.work-title', start: 'top 92%' },
      })

      // Stacked cards: each one settles back as the next slides over it.
      const cards = gsap.utils.toArray<HTMLElement>('.work-stack')
      cards.forEach((card, i) => {
        const next = cards[i + 1]
        if (!next) return
        gsap.to(card.querySelector('.work-card'), {
          scale: 0.92,
          filter: 'brightness(0.55)',
          ease: 'none',
          scrollTrigger: { trigger: next, start: 'top 70%', end: 'top 12%', scrub: true },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [dripKey])

  useLayoutEffect(() => {
    // Drip positions arrive after fonts load; refresh pins/measurements.
    if (dripKey) ScrollTrigger.refresh()
  }, [dripKey])

  return (
    <section
      ref={root}
      id="work"
      aria-labelledby="work-heading"
      className="grid-lines relative z-10 overflow-x-clip bg-coal text-cream outline-none"
    >
      <div className="work-intro relative flex h-[100svh] flex-col overflow-hidden">
        {/* Service ticker with the active item highlighted (reference: tech stack ticker) */}
        <div className="relative mt-6 overflow-hidden md:mt-8" aria-hidden="true">
          <div className="marquee-track flex w-max gap-10 whitespace-nowrap" style={{ ['--marquee-speed' as string]: '50s' }}>
            {[...services, ...services].map((s, i) => (
              <span
                key={i}
                className={`text-[11px] font-bold transition-colors duration-500 md:text-[12px] ${
                  i % services.length === ticker ? 'text-cream' : 'text-gold/35'
                }`}
              >
                {s.short}
              </span>
            ))}
          </div>
        </div>

        <div className="work-hint mt-[9svh] flex flex-col items-center gap-3 md:mt-[8svh]">
          <p className="text-[clamp(17px,1.6vw,26px)] font-light uppercase tracking-[-0.01em] text-gold-2">
            Scroll to explore our
          </p>
          <span className="relative block h-8 w-px bg-gold-2/70" aria-hidden="true">
            <span className="absolute -bottom-2 left-1/2 block h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-gold-2/70" />
          </span>
        </div>

        <h2 id="work-heading" className="sr-only">
          Work
        </h2>
        <svg
          className="work-svg absolute inset-x-0 bottom-[-6%] w-full origin-bottom text-gold md:bottom-[-10%]"
          viewBox="0 0 1000 560"
          aria-hidden="true"
        >
          <defs>
            <filter id="goo" x="-20%" y="-20%" width="140%" height="160%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b" />
              <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" result="g" />
              <feComposite in="SourceGraphic" in2="g" operator="atop" />
            </filter>
          </defs>
          <WorkWord onDrips={setDrips} />
          <g filter="url(#goo)" fill="currentColor">
            {drips.map((d, i) => (
              <g key={i} className="drip" data-delay={d.delay} data-h={d.h} data-fall={d.fall}>
                <rect x={d.x - d.w / 2} y={BASELINE - 24} width={d.w} height={0} rx={d.w / 2} />
                <circle cx={d.x} cy={BASELINE - 10} r={0} data-r={d.r} />
              </g>
            ))}
          </g>
        </svg>
      </div>

      {/* Discipline band + title */}
      <div className="relative z-10 border-y border-white/10 bg-coal py-4" aria-hidden="true">
        <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap" style={{ ['--marquee-speed' as string]: '40s' }}>
          {Array.from({ length: 2 }).flatMap((_, k) =>
            ['AI content', 'Social', 'Video', 'Paid ads', 'Identity', 'Growth'].map((w, i) => (
              <span key={`${k}-${i}`} className="flex items-center gap-8 text-[12px] font-extrabold uppercase tracking-[0.02em]">
                {w}
                <span className="text-gold">+</span>
              </span>
            )),
          )}
        </div>
      </div>

      <div className="relative px-4 pb-24 pt-16 md:px-8 md:pb-40 md:pt-24">
        <div className="overflow-hidden text-center">
          <p className="work-title font-display text-[clamp(38px,4.2vw,72px)] uppercase leading-none text-gold" style={{ transform: 'scaleY(1.2)' }}>
            Selected work
          </p>
        </div>
        <p className="mx-auto mt-5 max-w-[56ch] text-center text-[13px] leading-relaxed text-cream/50">
          Case studies are on their way. Until then, these slots show the kind of work we make, one for each core
          service.
        </p>

        <div className="mt-12 md:mt-16">
          {showcases.map((item, i) => (
            <div
              key={item.slot}
              className="work-stack sticky top-[9svh] mx-auto mb-[22svh] h-[78svh] max-h-[760px] w-full max-w-[1500px] md:top-[11svh]"
              style={{ zIndex: i + 1 }}
            >
              <ShowcaseCard item={item} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
