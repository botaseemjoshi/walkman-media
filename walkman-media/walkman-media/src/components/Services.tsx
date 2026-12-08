import { useLayoutEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  ChartColumn,
  Clapperboard,
  Handshake,
  MessageCircle,
  Palette,
  Rocket,
  Search,
  Smartphone,
  Sparkles,
  UserRound,
  type LucideIcon,
} from 'lucide-react'
import { gsap, isFinePointer, prefersReducedMotion, scrollToTarget } from '../animations/gsap'
import { services } from '../content'
import SplitWords from './SplitWords'

const ICONS: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  smartphone: Smartphone,
  clapperboard: Clapperboard,
  rocket: Rocket,
  'user-round': UserRound,
  search: Search,
  'message-circle': MessageCircle,
  handshake: Handshake,
  palette: Palette,
  'bar-chart': ChartColumn,
}

const PREVIEW_TONES = ['#8b1538', '#ccb07b', '#f1ebe3', '#2a2321', '#5a0f26']

export default function Services() {
  const root = useRef<HTMLElement>(null)
  const preview = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.svc-head .split-word', {
        yPercent: 110,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.svc-head', start: 'top 82%' },
      })
      gsap.from('.svc-lead', {
        y: 30,
        autoAlpha: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.svc-lead', start: 'top 90%' },
      })
      gsap.utils.toArray<HTMLElement>('.svc-row').forEach((row) => {
        gsap.from(row, {
          y: 50,
          autoAlpha: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 92%' },
        })
        gsap.from(row.querySelector('.svc-line'), {
          scaleX: 0,
          duration: 1.4,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: row, start: 'top 92%' },
        })
      })
      // Stickers drift against the scroll for depth
      gsap.utils.toArray<HTMLElement>('.svc-sticker').forEach((s, i) => {
        gsap.to(s, {
          y: i ? 50 : -90,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  // Hover preview that follows the pointer (reference: image card trailing the cursor)
  useLayoutEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) return
    const p = preview.current!
    const list = root.current!.querySelector<HTMLElement>('.svc-list')!
    gsap.set(p, { xPercent: -50, yPercent: -50, scale: 0.6, autoAlpha: 0, rotate: -6 })
    const xTo = gsap.quickTo(p, 'x', { duration: 0.6, ease: 'power3' })
    const yTo = gsap.quickTo(p, 'y', { duration: 0.6, ease: 'power3' })
    const rTo = gsap.quickTo(p, 'rotate', { duration: 0.8, ease: 'power3' })
    let lastX = 0
    const move = (e: PointerEvent) => {
      xTo(e.clientX + 40)
      yTo(e.clientY - 10)
      rTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6))
      lastX = e.clientX
    }
    const enter = () => gsap.to(p, { scale: 1, autoAlpha: 1, duration: 0.5, ease: 'expo.out' })
    const leave = () => gsap.to(p, { scale: 0.6, autoAlpha: 0, duration: 0.35, ease: 'power3.in' })
    list.addEventListener('pointermove', move)
    list.addEventListener('pointerenter', enter)
    list.addEventListener('pointerleave', leave)
    return () => {
      list.removeEventListener('pointermove', move)
      list.removeEventListener('pointerenter', enter)
      list.removeEventListener('pointerleave', leave)
    }
  }, [])

  const s = services[active]
  const tone = PREVIEW_TONES[active % PREVIEW_TONES.length]
  const darkText = tone === '#ccb07b' || tone === '#f1ebe3'

  return (
    <section
      ref={root}
      id="services"
      aria-labelledby="services-heading"
      className="grid-lines relative z-10 overflow-x-clip bg-coal px-5 py-20 text-cream outline-none md:px-8 md:py-32"
    >
      <p className="eyebrow flex items-center gap-3 text-mute">
        <span className="text-cream">03</span> — Expertise
      </p>

      <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
        {/* Left: sticky heading */}
        <div className="relative lg:sticky lg:top-[14vh] lg:h-fit">
          <h2
            id="services-heading"
            className="svc-head text-[clamp(54px,7.2vw,128px)] font-extrabold uppercase leading-[0.9] tracking-[-0.045em]"
            aria-label="Our expertise"
          >
            <SplitWords segments={[{ text: 'Our', className: 'text-[#7a7570]' }]} />
            <br />
            <SplitWords segments={[{ text: 'Expertise' }]} />
          </h2>
          <p className="svc-lead mt-7 max-w-[30ch] text-[clamp(19px,1.7vw,28px)] font-medium leading-snug text-cream/90">
            Everything your brand needs to be seen. <span className="font-bold text-gold">Ten services, one team.</span>{' '}
            Built around <span className="font-bold text-gold">AI speed</span> and{' '}
            <span className="font-bold text-gold">human taste</span>.
          </p>
          <button
            type="button"
            onClick={() => scrollToTarget('contact')}
            className="svc-lead group mt-9 inline-flex items-center gap-3 rounded-full border border-cream/25 px-6 py-3.5 text-[12px] font-extrabold uppercase tracking-[0.08em] transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-ink"
          >
            Book a free strategy call
            <ArrowUpRight size={15} className="transition-transform duration-500 group-hover:rotate-45" />
          </button>

          {/* Floating stickers (reference: 3D badges) carrying real figures from the official site */}
          <div
            className="svc-sticker pointer-events-none absolute right-[2%] top-[-9%] hidden lg:block"
            aria-hidden="true"
          >
            <div
              className="float-y flex h-[118px] w-[118px] flex-col items-center justify-center rounded-full bg-gold text-ink shadow-[0_20px_50px_rgba(0,0,0,.45)]"
              style={{ ['--r' as string]: '-10deg' }}
            >
              <span className="font-display text-[44px] leading-none">10×</span>
              <span className="mt-1 text-[8px] font-extrabold uppercase tracking-[0.2em]">faster</span>
            </div>
          </div>
          <div
            className="svc-sticker pointer-events-none absolute -bottom-8 right-[2%] hidden xl:block"
            aria-hidden="true"
          >
            <div
              className="float-y rounded-md bg-wine px-4 py-3 text-cream shadow-[0_20px_50px_rgba(0,0,0,.45)]"
              style={{ ['--r' as string]: '8deg', animationDelay: '-2s' }}
            >
              <span className="block text-[9px] font-extrabold uppercase tracking-[0.25em] text-gold-2">1 team</span>
              <span className="block font-display text-[26px] uppercase leading-none">Content → conversion</span>
            </div>
          </div>
        </div>

        {/* Right: service list */}
        <ol className="svc-list border-t border-white/10">
          {services.map((svc, i) => {
            const Icon = ICONS[svc.icon]
            const n = String(i + 1).padStart(2, '0')
            return (
              <li
                key={svc.title}
                className="svc-row group relative grid grid-cols-[28px_46px_minmax(0,1fr)_20px] items-start gap-4 py-6 md:grid-cols-[40px_56px_minmax(0,1fr)_24px] md:gap-6 md:py-8"
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                tabIndex={0}
              >
                <span className="svc-line absolute inset-x-0 bottom-0 h-px origin-left bg-white/10" aria-hidden="true" />
                <span
                  className="absolute -left-3 top-0 h-full w-[2px] origin-top scale-y-0 bg-gold transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-y-100 group-focus:scale-y-100 md:-left-5"
                  aria-hidden="true"
                />
                <span className="pt-4 text-[11px] font-bold text-mute">{n}</span>
                <span className="flex aspect-square items-center justify-center rounded-md border border-white/10 bg-white/[.02] text-gold transition-colors duration-300 group-hover:border-gold/60 group-hover:bg-gold/10">
                  <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-2">
                  <span className="text-[9px] font-extrabold uppercase tracking-[0.24em] text-mute">
                    {n} / {svc.short}
                  </span>
                  <h3 className="mt-1 text-[clamp(20px,1.9vw,32px)] font-semibold leading-tight first-letter:uppercase tracking-[-0.02em]">
                    {svc.title}
                  </h3>
                  <p className="mt-2 max-w-[52ch] text-[14px] leading-relaxed text-cream/55 transition-colors duration-300 group-hover:text-cream/80 md:text-[15px]">
                    {svc.description}
                  </p>
                  <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-cream/40">
                    {svc.tags.join('  /  ')}
                  </p>
                </div>
                <ArrowUpRight
                  size={18}
                  className="mt-4 text-cream/40 transition-all duration-500 group-hover:rotate-45 group-hover:text-gold"
                  aria-hidden="true"
                />
              </li>
            )
          })}
        </ol>
      </div>

      {/* Cursor-trailing preview card */}
      <div
        ref={preview}
        aria-hidden="true"
        className="pointer-events-none invisible fixed left-0 top-0 z-40 hidden h-[170px] w-[250px] overflow-hidden rounded-md p-4 opacity-0 shadow-[0_30px_60px_rgba(0,0,0,.5)] lg:block"
        style={{ background: tone, color: darkText ? '#0b0b0b' : '#f1ebe3' }}
      >
        <span className="text-[9px] font-extrabold uppercase tracking-[0.24em] opacity-70">
          {String(active + 1).padStart(2, '0')} / 10
        </span>
        <span
          className="absolute -bottom-3 left-3 block origin-bottom-left font-display uppercase leading-[0.8]"
          style={{ fontSize: s.short.length > 8 ? 54 : 72, transform: 'scaleY(1.35)' }}
        >
          {s.short}
        </span>
        <span className="absolute right-4 top-4 text-[9px] font-bold uppercase tracking-[0.16em] opacity-70">
          {s.tags[0]}
        </span>
      </div>
    </section>
  )
}
