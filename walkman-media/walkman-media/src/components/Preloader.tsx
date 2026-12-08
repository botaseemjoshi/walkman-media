import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../animations/gsap'

/** Monoline cursive "hello", drawn as a single stroke. */
const HELLO_PATH =
  'M22 168 C52 150 92 104 104 64 C112 36 100 18 86 24 C70 31 66 70 64 104 C62 132 60 152 58 170 ' +
  'C66 142 80 116 100 114 C120 112 120 140 118 168 ' +
  'C130 176 152 164 168 146 C184 128 186 108 170 108 C150 108 140 148 152 164 C164 180 196 168 214 142 ' +
  'C234 112 256 70 256 44 C256 22 236 22 232 50 C226 90 222 136 232 162 C240 180 262 168 278 140 ' +
  'C298 110 318 70 318 44 C318 22 298 22 294 50 C288 90 284 136 294 162 C302 180 322 168 338 146 ' +
  'C350 128 362 114 378 114 C360 114 350 130 352 146 C354 162 366 170 378 168 C394 166 400 148 398 134 ' +
  'C396 120 386 112 378 114 C392 122 414 124 446 108'

const COLS = 9

type Props = { onReveal: () => void; onDone: () => void }

export default function Preloader({ onReveal, onDone }: Props) {
  const root = useRef<HTMLDivElement>(null)
  // Returning visitors in the same session get a quicker intro.
  const [repeat] = useState(() => sessionStorage.getItem('wm-intro') === '1')

  useLayoutEffect(() => {
    const el = root.current!
    const reduced = prefersReducedMotion()
    let cancelled = false

    const ctx = gsap.context(() => {
      const path = el.querySelector<SVGPathElement>('.hello-path')!
      const len = path.getTotalLength()
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
      gsap.set('.pl-col', { scaleY: 0 })
      gsap.set('.pl-line', { scaleX: 0 })
      gsap.set('.pl-hello', { autoAlpha: 0 })

      if (reduced) {
        gsap.set('.pl-count-wrap', { autoAlpha: 0 })
        const tl = gsap.timeline({ onComplete: onDone })
        tl.call(onReveal).to(el, { autoAlpha: 0, duration: 0.4 })
        return
      }

      const counter = { v: 0 }
      const num = el.querySelector<HTMLSpanElement>('.pl-num')!
      const ring = el.querySelector<SVGCircleElement>('.pl-ring')!
      const C = 2 * Math.PI * 18
      const render = () => {
        num.textContent = `${Math.round(counter.v)}%`
        ring.style.strokeDasharray = `${Math.max(4, (counter.v / 100) * C * 0.82)} ${C}`
      }

      const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve()
      const speed = repeat ? 0.45 : 1

      const tl = gsap.timeline({
        paused: true,
        onComplete: () => {
          sessionStorage.setItem('wm-intro', '1')
          onDone()
        },
      })
      tl.to(counter, { v: 100, duration: 1.5 * speed, ease: 'power2.inOut', onUpdate: render })
        .to('.pl-count-wrap', { yPercent: -40, autoAlpha: 0, duration: 0.45, ease: 'power3.in' }, '+=0.1')
        .set('.pl-hello', { autoAlpha: 1 }, '-=0.05')
        .to(path, { strokeDashoffset: 0, duration: 1.35 * speed, ease: 'power1.inOut' }, '<')
        .to('.pl-hello', { y: -18, duration: 0.6, ease: 'power3.inOut' }, '-=0.15')
        .to('.pl-hello', { autoAlpha: 0, duration: 0.3 }, '-=0.25')
        .to('.pl-line', { scaleX: 1, duration: 0.5, ease: 'expo.inOut' }, '-=0.35')
        .to('.pl-col', {
          scaleY: 1,
          duration: 0.75,
          ease: 'expo.inOut',
          stagger: { each: 0.055, from: 'center' },
        }, '-=0.1')
        .set('.pl-line', { autoAlpha: 0 })
        .call(onReveal)
        .to(el, { autoAlpha: 0, duration: 0.01 }, '+=0.05')

      gsap.to(ring, { rotate: 360, transformOrigin: '50% 50%', duration: 1.1, repeat: -1, ease: 'none' })
      // Don't start the counter until the display fonts are ready: no FOUT on the hero.
      Promise.race([fontsReady, new Promise((r) => setTimeout(r, 2500))]).then(() => {
        if (!cancelled) tl.play()
      })
    }, el)

    return () => {
      cancelled = true
      ctx.revert()
    }
  }, [onReveal, onDone, repeat])

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[200] overflow-hidden bg-ink text-gold"
      role="status"
      aria-live="polite"
      aria-label="Loading WalkMan Media"
    >
      <div className="pl-count-wrap absolute inset-0 flex flex-col items-center justify-center gap-5">
        <span className="pl-num font-display text-[clamp(44px,5vw,76px)] leading-none tracking-tight text-gold-2">
          0%
        </span>
        <svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true">
          <circle
            className="pl-ring"
            cx="23"
            cy="23"
            r="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
        <span className="eyebrow mt-2 text-mute">WalkMan Media</span>
      </div>

      <div className="pl-hello absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 470 200" className="w-[min(58vw,420px)]" aria-hidden="true">
          <path
            className="hello-path"
            d={HELLO_PATH}
            fill="none"
            stroke="currentColor"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="pl-line absolute left-[6%] right-[6%] top-1/2 h-px origin-center bg-cream" />
      <div className="absolute inset-0 flex">
        {Array.from({ length: COLS }).map((_, i) => (
          <div key={i} className="pl-col h-full flex-1 origin-center bg-cream" style={{ marginLeft: -1 }} />
        ))}
      </div>
    </div>
  )
}
