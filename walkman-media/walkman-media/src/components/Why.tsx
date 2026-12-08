import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../animations/gsap'
import { reasons } from '../content'

export default function Why() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.why-line', {
        yPercent: 105,
        duration: 1.3,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.why-title', start: 'top 80%' },
      })
      gsap.from('.why-lead', {
        y: 30,
        autoAlpha: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.why-lead', start: 'top 90%' },
      })
      // Count up the figures (10× / 1 team)
      gsap.utils.toArray<HTMLElement>('.why-num').forEach((el) => {
        const end = Number(el.dataset.to)
        const o = { v: end > 1 ? 1 : 0 }
        gsap.to(o, {
          v: end,
          duration: 1.6,
          ease: 'power3.out',
          onUpdate: () => (el.textContent = String(Math.max(1, Math.round(o.v)))),
          scrollTrigger: { trigger: el, start: 'top 85%' },
        })
      })
      gsap.from('.why-stat', {
        y: 60,
        autoAlpha: 0,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '.why-stats', start: 'top 85%' },
      })
      gsap.from('.why-row', {
        y: 40,
        autoAlpha: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.why-rows', start: 'top 88%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={root}
      id="why"
      aria-labelledby="why-heading"
      className="relative z-10 bg-cream px-5 py-20 text-ink outline-none md:px-8 md:py-32"
    >
      <p className="eyebrow flex items-center gap-4 text-ink/50">
        <span className="text-ink">04</span>
        <span className="block h-px w-14 bg-ink/30" aria-hidden="true" />
        Why WalkMan
      </p>

      <div className="mt-8 grid items-end gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <h2
          id="why-heading"
          className="why-title font-display uppercase leading-[0.86] tracking-[-0.005em]"
          aria-label={reasons.title}
        >
          <span className="line-mask pt-[0.16em]" aria-hidden="true">
            <span className="why-line line-inner text-[clamp(58px,9.4vw,180px)]">
              <span className="inline-block origin-bottom" style={{ transform: 'scaleY(1.18)' }}>Why brands</span>
            </span>
          </span>
          <span className="line-mask pt-[0.16em]" aria-hidden="true">
            <span className="why-line line-inner text-[clamp(58px,9.4vw,180px)]">
              <span className="inline-block origin-bottom" style={{ transform: 'scaleY(1.18)' }}>
                pick{' '}
                <span className="outline-text" style={{ ['--stroke' as string]: '#0b0b0b', ['--stroke-w' as string]: '2px' }}>
                  WalkMan
                </span>
                <span className="text-wine">.</span>
              </span>
            </span>
          </span>
        </h2>
        <p className="why-lead max-w-[34ch] text-[clamp(18px,1.5vw,24px)] font-medium leading-snug lg:justify-self-end lg:pb-4">
          {reasons.lead}
        </p>
      </div>

      <div className="why-stats mt-16 grid border-t border-ink/15 md:mt-24 md:grid-cols-2">
        {reasons.stats.map((s, i) => {
          const isTeam = s.value.includes('team')
          return (
            <div
              key={s.label}
              className={`why-stat flex flex-col gap-6 py-10 md:py-14 ${i === 0 ? 'md:border-r md:border-ink/15 md:pr-10' : 'md:pl-10'}`}
            >
              <div className="flex items-end gap-3 font-display leading-[0.8]" aria-label={s.value}>
                <span
                  className="why-num origin-bottom text-[clamp(120px,17vw,300px)]"
                  data-to={isTeam ? 1 : 10}
                  style={{ display: 'inline-block', transform: 'scaleY(1.15)' }}
                  aria-hidden="true"
                >
                  {isTeam ? 1 : 10}
                </span>
                <span className="mb-[0.08em] text-[clamp(44px,5.5vw,96px)] text-wine" aria-hidden="true">
                  {isTeam ? 'TEAM' : '×'}
                </span>
              </div>
              <div>
                <h3 className="text-[13px] font-extrabold uppercase tracking-[0.12em]">{s.label}</h3>
                <p className="mt-2 max-w-[40ch] text-[15px] leading-relaxed text-ink/70 md:text-[16px]">{s.text}</p>
              </div>
            </div>
          )
        })}
      </div>

      <ul className="why-rows border-t border-ink/15">
        {reasons.principles.map((p, i) => (
          <li
            key={p.label}
            className="why-row group relative grid grid-cols-[44px_minmax(0,1fr)] gap-x-4 gap-y-2 overflow-hidden border-b border-ink/15 py-7 md:grid-cols-[80px_minmax(0,1fr)_minmax(0,1fr)] md:items-center md:py-9"
          >
            <span
              className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-y-100"
              aria-hidden="true"
            />
            <span className="relative text-[12px] font-extrabold text-ink/40 transition-colors duration-500 group-hover:text-gold">
              0{i + 1}
            </span>
            <h3 className="relative text-[clamp(26px,3.2vw,56px)] font-extrabold uppercase leading-none tracking-[-0.035em] transition-colors duration-500 group-hover:text-cream">
              {p.label}
            </h3>
            <p className="relative col-start-2 text-[15px] leading-relaxed text-ink/70 transition-colors duration-500 group-hover:text-cream/75 md:col-start-auto md:text-[17px]">
              {p.text}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
