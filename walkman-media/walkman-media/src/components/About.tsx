import { useLayoutEffect, useRef } from 'react'
import { gsap, isFinePointer, prefersReducedMotion } from '../animations/gsap'
import { brand } from '../content'
import SplitWords, { plain, type Segment } from './SplitWords'

const heading: Segment[] = [
  { text: 'Your' },
  { text: 'brand,', className: 'text-gold' },
  { text: 'in the' },
  { text: 'right light.', className: 'text-gold' },
]

// Every value below is a phrase from walkmanmedia.in.
const facts = [
  ['Focus', 'AI content · Social · Video · Growth'],
  ['Approach', 'AI speed + human taste'],
  ['Services', 'Ten services, one team'],
  ['Languages', 'English, Hindi and more'],
  ['Quality', 'Every asset reviewed by a person'],
  ['Reply time', 'Within one working day'],
]

/** Placeholder for a studio/team photo: a spotlight that follows the cursor. */
function SpotlightFrame() {
  const frame = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) return
    const el = frame.current!
    const xTo = gsap.quickTo(el, '--lx', { duration: 0.9, ease: 'power3' })
    const yTo = gsap.quickTo(el, '--ly', { duration: 0.9, ease: 'power3' })
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      xTo(((e.clientX - r.left) / r.width) * 100)
      yTo(((e.clientY - r.top) / r.height) * 100)
    }
    const leave = () => {
      xTo(38)
      yTo(30)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div
      ref={frame}
      data-cursor="Light"
      className="about-img relative aspect-[4/5] w-full overflow-hidden border border-white/5 bg-[#0d0809]"
      style={{ ['--lx' as string]: 38, ['--ly' as string]: 30 }}
    >
      <div className="about-img-inner absolute inset-[-8%]">
        {/* the light */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at calc(var(--lx) * 1%) calc(var(--ly) * 1%), rgba(226,207,166,.55) 0%, rgba(139,21,56,.35) 22%, rgba(13,8,9,0) 55%)',
          }}
        />
        {/* the subject: monogram lit by the beam */}
        <div
          className="absolute inset-0 flex items-center justify-center font-display leading-none text-transparent"
          style={{
            fontSize: 'min(34vw, 300px)',
            WebkitTextStroke: '1px rgba(241,235,227,.22)',
            transform: 'scaleY(1.5)',
          }}
          aria-hidden="true"
        >
          WM
        </div>
        <div
          className="absolute inset-0 flex items-center justify-center font-display leading-none"
          style={{
            fontSize: 'min(34vw, 300px)',
            transform: 'scaleY(1.5)',
            color: '#f1ebe3',
            WebkitMaskImage:
              'radial-gradient(circle at calc(var(--lx) * 1%) calc(var(--ly) * 1%), #000 0%, transparent 42%)',
            maskImage:
              'radial-gradient(circle at calc(var(--lx) * 1%) calc(var(--ly) * 1%), #000 0%, transparent 42%)',
          }}
          aria-hidden="true"
        >
          WM
        </div>
      </div>
      <span className="absolute left-4 top-4 text-[11px] font-bold uppercase tracking-[0.04em] text-cream">
        WalkMan Media
      </span>
      <span className="absolute bottom-3 left-4 right-4 flex justify-between text-[9px] font-bold uppercase tracking-[0.2em] text-cream/45">
        <span>Placeholder · studio photo</span>
        <span>4:5</span>
      </span>
    </div>
  )
}

export default function About() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.about-head > *', {
        yPercent: 100,
        autoAlpha: 0,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.about-head', start: 'top 85%' },
      })
      gsap.from('.about-rule', {
        scaleX: 0,
        duration: 1.6,
        ease: 'expo.inOut',
        scrollTrigger: { trigger: '.about-rule', start: 'top 90%' },
      })
      gsap.from('.about-img', {
        clipPath: 'inset(100% 0 0 0)',
        duration: 1.5,
        ease: 'expo.inOut',
        scrollTrigger: { trigger: '.about-img', start: 'top 85%' },
      })
      gsap.fromTo(
        '.about-img-inner',
        { yPercent: -6 },
        { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.about-img', start: 'top bottom', end: 'bottom top', scrub: true } },
      )
      gsap.from('.about-title .split-word', {
        yPercent: 110,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.045,
        scrollTrigger: { trigger: '.about-title', start: 'top 85%' },
      })
      gsap.from('.about-copy > *', {
        y: 30,
        autoAlpha: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.about-copy', start: 'top 88%' },
      })
      gsap.from('.about-fact', {
        y: 24,
        autoAlpha: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.06,
        scrollTrigger: { trigger: '.about-facts', start: 'top 92%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={root}
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 bg-ink px-5 pb-24 pt-20 text-cream outline-none md:px-8 md:pb-36 md:pt-28"
    >
      <div className="about-head flex flex-col items-center overflow-hidden text-center">
        <p className="eyebrow flex items-center gap-4 text-mute">
          <span className="text-cream">02</span>
          <span className="block h-px w-14 bg-mute/60" aria-hidden="true" />
          The studio behind the work
        </p>
        <h2
          id="about-heading"
          className="mt-3 text-[clamp(40px,4.8vw,84px)] font-extrabold uppercase leading-none tracking-[-0.035em] text-gold"
        >
          About us
        </h2>
      </div>
      <div className="about-rule mx-auto mt-8 h-px w-[min(52%,760px)] origin-center bg-gold/70" />

      <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-[minmax(0,0.85fr)_minmax(0,2fr)] md:gap-14 lg:gap-20">
        <div className="mx-auto w-full max-w-[420px] md:max-w-none">
          <SpotlightFrame />
        </div>

        <div className="flex flex-col justify-center">
          <p className="eyebrow flex items-center gap-4 text-mute">
            <span className="block h-px w-10 bg-mute/60" aria-hidden="true" />
            Who are we?
          </p>
          <h3
            className="about-title mt-5 text-[clamp(32px,4.1vw,74px)] font-bold uppercase leading-[1.02] tracking-[-0.035em]"
            aria-label={plain(heading)}
          >
            <SplitWords segments={heading} />
          </h3>

          <div className="about-copy mt-8 grid gap-6 text-[15px] leading-relaxed text-cream/80 md:grid-cols-2 md:gap-10 md:text-[16px]">
            <p>
              <span className="text-gold">{brand.name}</span> is an AI-native marketing studio. We create, edit and
              grow your content with AI and human taste, from the first idea to the thousandth view.
            </p>
            <p>{brand.pairing} Creative, ads, DMs and reporting under one roof, so you get volume without the generic look.</p>
          </div>

          <dl className="about-facts mt-12 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-white/10 pt-8 md:grid-cols-3">
            {facts.map(([k, v]) => (
              <div key={k} className="about-fact">
                <dt className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-cream">{k}</dt>
                <dd className="mt-1.5 text-[12px] font-bold uppercase tracking-[0.04em] text-gold md:text-[13px]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
