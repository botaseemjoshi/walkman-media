import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { gsap, ScrollTrigger, lockScroll, prefersReducedMotion, scrollToTarget } from '../animations/gsap'
import { brand, navLinks } from '../content'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-1.5 leading-none ${className}`}>
      <span className="font-script text-[30px] leading-none md:text-[34px]">WalkMan</span>
      <span className="text-[9px] font-extrabold tracking-[0.3em]">MEDIA</span>
    </span>
  )
}

export default function Navbar({ ready }: { ready: boolean }) {
  const [open, setOpen] = useState(false)
  const bar = useRef<HTMLElement>(null)
  const pill = useRef<HTMLButtonElement>(null)
  const overlay = useRef<HTMLDivElement>(null)
  const menuBtn = useRef<HTMLButtonElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)

  // Entrance after the preloader, then a floating menu pill once the hero is gone.
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.nav-item', { yPercent: -120, autoAlpha: 0 })
      gsap.set(pill.current, { autoAlpha: 0, scale: 0.6 })
      ScrollTrigger.create({
        start: () => window.innerHeight * 0.8,
        end: 'max',
        onToggle: (self) =>
          gsap.to(pill.current, {
            autoAlpha: self.isActive ? 1 : 0,
            scale: self.isActive ? 1 : 0.6,
            duration: 0.45,
            ease: 'back.out(2)',
          }),
      })
    }, bar)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!ready) return
    gsap.to('.nav-item', {
      yPercent: 0,
      autoAlpha: 1,
      duration: 1,
      ease: 'expo.out',
      stagger: 0.06,
      delay: 0.55,
    })
  }, [ready])

  // Menu overlay timeline
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(overlay.current, { autoAlpha: 0 })
      tl.current = gsap
        .timeline({ paused: true })
        .set(overlay.current, { autoAlpha: 1 })
        .fromTo('.menu-bg', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'expo.inOut' })
        .fromTo('.menu-link', { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06 }, '-=0.35')
        .fromTo('.menu-meta', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.05 }, '-=0.7')
    }, overlay)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!tl.current) return
    if (open) {
      lockScroll(true)
      if (prefersReducedMotion()) tl.current.progress(1)
      else tl.current.timeScale(1).play()
      overlay.current?.querySelector<HTMLElement>('.menu-close')?.focus()
    } else if (tl.current.progress() > 0) {
      tl.current.timeScale(1.6).reverse()
      lockScroll(false)
    }
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        menuBtn.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id: string) => {
    const wasOpen = open
    setOpen(false)
    // Let the overlay start closing (and unlock scroll) before travelling.
    window.setTimeout(() => scrollToTarget(id), wasOpen ? 450 : 0)
  }

  return (
    <>
      <header ref={bar} className="absolute inset-x-0 top-0 z-50 text-ink">
        <div className="flex items-center justify-between px-5 pt-5 md:px-8 md:pt-6">
          <a
            href="#top"
            className="nav-item"
            aria-label="WalkMan Media, back to top"
            onClick={(e) => {
              e.preventDefault()
              scrollToTarget(0)
            }}
          >
            <Logo />
          </a>

          <nav aria-label="Primary" className="absolute left-1/2 hidden -translate-x-1/2 md:block">
            <ul className="flex items-center gap-9">
              {navLinks.map((l) => (
                <li key={l.id} className="nav-item overflow-hidden">
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      go(l.id)
                    }}
                    className="group relative block text-[11px] font-extrabold uppercase tracking-[0.06em]"
                  >
                    <span className="block transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-full">
                      {l.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0"
                    >
                      {l.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={menuBtn}
            type="button"
            className="nav-item label flex items-center gap-2"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
          >
            <span className="hidden sm:inline">Menu</span>
            <span className="flex flex-col gap-[5px]" aria-hidden="true">
              <i className="block h-[2px] w-6 bg-current" />
              <i className="block h-[2px] w-4 self-end bg-current" />
            </span>
            <span className="sr-only sm:hidden">Open menu</span>
          </button>
        </div>
      </header>

      {/* Floating pill once the hero is scrolled away */}
      <button
        ref={pill}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="site-menu"
        className="fixed right-4 top-4 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-cream text-ink shadow-[0_10px_30px_rgba(0,0,0,.25)] md:right-7 md:top-6"
      >
        <span className="flex flex-col gap-[5px]" aria-hidden="true">
          <i className="block h-[2px] w-6 bg-current" />
          <i className="block h-[2px] w-4 self-end bg-current" />
        </span>
      </button>

      <div
        ref={overlay}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="fixed inset-0 z-[100]"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="menu-bg absolute inset-0 bg-ink grain" />
        <div className="relative flex h-full flex-col px-5 pb-8 pt-5 md:px-8 md:pt-6">
          <div className="flex items-center justify-between text-cream">
            <span className="menu-meta">
              <Logo />
            </span>
            <button
              type="button"
              className="menu-close menu-meta label flex items-center gap-3"
              onClick={() => {
                setOpen(false)
                menuBtn.current?.focus()
              }}
            >
              Close
              <span className="relative block h-5 w-5" aria-hidden="true">
                <i className="absolute left-0 top-1/2 h-[2px] w-5 rotate-45 bg-current" />
                <i className="absolute left-0 top-1/2 h-[2px] w-5 -rotate-45 bg-current" />
              </span>
            </button>
          </div>

          <nav aria-label="Menu" className="flex flex-1 items-center justify-center">
            <ul className="text-center">
              {navLinks.map((l, i) => (
                <li key={l.id} className="overflow-hidden">
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      go(l.id)
                    }}
                    className="menu-link group relative block py-1 text-[clamp(44px,8.5vw,118px)] font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-cream transition-colors duration-300 hover:text-gold"
                  >
                    <span className="mr-4 inline-block -translate-y-[0.9em] align-middle text-[11px] font-bold tracking-[0.2em] text-mute md:text-[12px]">
                      0{i + 1}
                    </span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-3 text-cream md:flex-row md:items-end md:justify-between">
            <a href={brand.emailHref} className="menu-meta link-underline w-fit text-lg font-semibold md:text-xl">
              {brand.email}
            </a>
            <span className="menu-meta eyebrow text-mute">{brand.positioning}</span>
            <a
              href={brand.website}
              target="_blank"
              rel="noreferrer"
              className="menu-meta eyebrow inline-flex items-center gap-1 text-mute hover:text-cream"
            >
              walkmanmedia.in <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
