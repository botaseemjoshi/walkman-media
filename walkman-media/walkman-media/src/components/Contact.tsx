import { useLayoutEffect, useRef } from 'react'
import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import { gsap, isFinePointer, prefersReducedMotion } from '../animations/gsap'
import { brand } from '../content'
import LiquidText from './LiquidText'
import { RoundBadge } from './Hero'

/** Round CTA that leans towards the pointer. */
function MagneticButton() {
  const btn = useRef<HTMLAnchorElement>(null)
  useLayoutEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) return
    const el = btn.current!
    const xTo = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.4)' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.4)' })
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      xTo((e.clientX - (r.left + r.width / 2)) * 0.35)
      yTo((e.clientY - (r.top + r.height / 2)) * 0.35)
    }
    const leave = () => {
      xTo(0)
      yTo(0)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [])
  return (
    <a
      ref={btn}
      href={brand.emailHref}
      data-cursor="Write"
      className="contact-fade group relative flex aspect-square w-[150px] shrink-0 flex-col items-center justify-center gap-1 overflow-hidden rounded-full bg-gold text-center text-ink md:w-[190px]"
    >
      <span className="absolute inset-0 translate-y-full rounded-full bg-cream transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-y-0" aria-hidden="true" />
      <Mail size={20} className="relative" aria-hidden="true" />
      <span className="relative text-[12px] font-extrabold uppercase tracking-[0.06em] md:text-[13px]">
        Email the team
      </span>
    </a>
  )
}

export default function Contact() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.contact-line', {
        yPercent: 105,
        duration: 1.4,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.contact-title', start: 'top 78%' },
      })
      gsap.from('.contact-fade', {
        y: 40,
        autoAlpha: 0,
        duration: 1.1,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.contact-body', start: 'top 90%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const lines = [
    { text: "Let's make", cls: '' },
    { text: 'something', cls: 'outline-text [--stroke:#ccb07b] [--stroke-w:2px]' },
    { text: 'people feel.', cls: '' },
  ]

  return (
    <section
      ref={root}
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 overflow-x-clip bg-ink px-5 pb-20 pt-24 text-cream outline-none md:px-8 md:pb-28 md:pt-36"
    >
      <p className="eyebrow flex items-center gap-4 text-mute">
        <span className="text-cream">06</span>
        <span className="block h-px w-14 bg-mute/60" aria-hidden="true" />
        Your move
      </p>

      <h2 id="contact-heading" className="sr-only">
        Let’s make something people feel.
      </h2>
      <LiquidText className="contact-title relative mt-6" strength={60}>
        <div aria-hidden="true" className="font-display uppercase leading-[0.84] tracking-[-0.005em]">
          {lines.map((l) => (
            <span key={l.text} className="line-mask pt-[0.12em]">
              <span className="contact-line line-inner">
                <span
                  className={`inline-block origin-bottom text-[clamp(64px,13.2vw,250px)] ${l.cls}`}
                  style={{ transform: 'scaleY(1.12)' }}
                >
                  {l.text}
                </span>
              </span>
            </span>
          ))}
        </div>
      </LiquidText>

      <div className="contact-body mt-14 grid gap-12 md:mt-20 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <p className="contact-fade max-w-[40ch] text-[clamp(18px,1.6vw,24px)] font-medium leading-snug text-cream/85">
            Tell us about your brand. We’ll reply within one working day with{' '}
            <span className="text-gold">ideas, not a sales pitch.</span>
          </p>
          <a
            href={brand.emailHref}
            className="contact-fade group mt-8 inline-flex max-w-full items-center gap-3 border-b border-cream/25 pb-2 text-[clamp(22px,3.6vw,58px)] font-semibold tracking-[-0.03em] transition-colors duration-300 hover:border-gold hover:text-gold"
          >
            <span className="truncate">{brand.email}</span>
            <ArrowUpRight className="h-[0.8em] w-[0.8em] shrink-0 transition-transform duration-500 group-hover:rotate-45" />
          </a>

          <ul className="contact-fade mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[12px] font-extrabold uppercase tracking-[0.08em] text-cream/60">
            {brand.phone && (
              <li>
                <a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="link-underline inline-flex items-center gap-2 hover:text-cream">
                  <Phone size={13} aria-hidden="true" /> {brand.phone}
                </a>
              </li>
            )}
            {brand.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noreferrer" className="link-underline hover:text-cream">
                  {s.label} ↗
                </a>
              </li>
            ))}
            <li>
              <a href={brand.website} target="_blank" rel="noreferrer" className="link-underline hover:text-cream">
                walkmanmedia.in ↗
              </a>
            </li>
          </ul>
        </div>

        <div className="flex items-end gap-6">
          <MagneticButton />
          <RoundBadge
            text="START A PROJECT • START A PROJECT • "
            href={brand.emailHref}
            className="contact-fade hidden w-[118px] text-cream lg:block"
          />
        </div>
      </div>
    </section>
  )
}
