import { useEffect, useRef, useState } from 'react'
import { gsap, isFinePointer, prefersReducedMotion } from '../animations/gsap'

/**
 * Difference-blend dot cursor from the reference: reads black on cream and
 * white on black. It grows over interactive elements and shows a label when
 * the hovered element has data-cursor="Label".
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)
  const [enabled] = useState(() => isFinePointer() && !prefersReducedMotion())

  useEffect(() => {
    if (!enabled) return
    const el = dot.current!
    document.documentElement.classList.add('has-cursor')
    gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0 })
    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' })
    let shown = false
    let mode: string | null = null

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      if (!shown) {
        gsap.set(el, { x: e.clientX, y: e.clientY })
        gsap.to(el, { scale: 1, duration: 0.3 })
        shown = true
      }
      xTo(e.clientX)
      yTo(e.clientY)

      const t = (e.target as Element | null)?.closest?.('[data-cursor], a, button, [role="button"]')
      const next = t ? (t.getAttribute('data-cursor') ?? 'link') : null
      if (next === mode) return
      mode = next
      if (!next) {
        gsap.to(el, { width: 12, height: 12, duration: 0.4, ease: 'expo.out' })
        gsap.to(label.current, { autoAlpha: 0, duration: 0.15 })
      } else if (next === 'link') {
        gsap.to(el, { width: 46, height: 46, duration: 0.45, ease: 'expo.out' })
        gsap.to(label.current, { autoAlpha: 0, duration: 0.15 })
      } else {
        label.current!.textContent = next
        gsap.to(el, { width: 92, height: 92, duration: 0.5, ease: 'expo.out' })
        gsap.to(label.current, { autoAlpha: 1, duration: 0.3, delay: 0.1 })
      }
    }
    const leave = () => {
      gsap.to(el, { scale: 0, duration: 0.25 })
      shown = false
    }
    const down = () => gsap.to(el, { scale: 0.8, duration: 0.2 })
    const up = () => gsap.to(el, { scale: 1, duration: 0.3 })

    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[300] flex h-3 w-3 items-center justify-center rounded-full bg-white mix-blend-difference"
    >
      <span
        ref={label}
        className="invisible text-[10px] font-extrabold uppercase tracking-[0.18em] text-black opacity-0"
      />
    </div>
  )
}
