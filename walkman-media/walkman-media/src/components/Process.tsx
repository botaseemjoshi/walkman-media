import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../animations/gsap'
import { process } from '../content'

export default function Process() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const reduced = prefersReducedMotion()
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set('.step-fill', { backgroundSize: '100% 100%' })
        return
      }
      gsap.from('.proc-head > *', {
        yPercent: 100,
        autoAlpha: 0,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.proc-head', start: 'top 85%' },
      })
      gsap.utils.toArray<HTMLElement>('.step').forEach((step) => {
        // The title "fills with ink" as it crosses the middle of the screen.
        gsap.fromTo(
          step.querySelector('.step-fill'),
          { backgroundSize: '0% 100%' },
          {
            backgroundSize: '100% 100%',
            ease: 'none',
            scrollTrigger: { trigger: step, start: 'top 80%', end: 'top 35%', scrub: true },
          },
        )
        gsap.from(step.querySelectorAll('.step-fade'), {
          y: 30,
          autoAlpha: 0,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: step, start: 'top 78%' },
        })
      })
      gsap.fromTo(
        '.proc-progress',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.proc-list', start: 'top 70%', end: 'bottom 60%', scrub: true },
        },
      )
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={root}
      id="process"
      aria-labelledby="process-heading"
      className="relative z-10 bg-ink px-5 py-20 text-cream outline-none md:px-8 md:py-32 grain"
    >
      <div className="proc-head overflow-hidden">
        <p className="eyebrow flex items-center gap-4 text-mute">
          <span className="text-cream">05</span>
          <span className="block h-px w-14 bg-mute/60" aria-hidden="true" />
          The way we work
        </p>
        <h2
          id="process-heading"
          className="mt-3 text-[clamp(40px,4.8vw,84px)] font-extrabold uppercase leading-none tracking-[-0.035em] text-gold"
        >
          How we work.
        </h2>
      </div>

      <ol className="proc-list relative mt-14 md:mt-20">
        <span className="absolute bottom-0 left-[13px] top-0 w-px bg-white/10 md:left-[19px]" aria-hidden="true" />
        <span
          className="proc-progress absolute bottom-0 left-[13px] top-0 w-px origin-top bg-gold md:left-[19px]"
          aria-hidden="true"
        />
        {process.map((p, i) => (
          <li
            key={p.title}
            className="step relative grid gap-4 border-b border-white/10 py-10 pl-12 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-end md:gap-12 md:py-14 md:pl-20"
          >
            <span
              className="absolute left-0 top-12 flex h-[27px] w-[27px] items-center justify-center rounded-full border border-gold bg-ink text-[10px] font-extrabold text-gold md:top-16 md:h-[39px] md:w-[39px] md:text-[11px]"
              aria-hidden="true"
            >
              0{i + 1}
            </span>
            <h3 className="font-display uppercase leading-[0.86] text-[clamp(54px,8.4vw,156px)]">
              <span className="sr-only">Step {i + 1}: </span>
              <span
                className="step-fill inline-block bg-no-repeat text-transparent"
                style={{
                  WebkitTextStroke: '1px rgba(241,235,227,.28)',
                  backgroundImage: 'linear-gradient(90deg, #f1ebe3, #f1ebe3)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  backgroundSize: '0% 100%',
                }}
              >
                {p.title}
              </span>
            </h3>
            <p className="step-fade max-w-[34ch] text-[16px] leading-relaxed text-cream/70 md:pb-3 md:text-[19px]">
              {p.text}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
