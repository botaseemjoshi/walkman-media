import { useEffect, useId, useRef, type ReactNode } from 'react'
import { gsap, isFinePointer, prefersReducedMotion } from '../animations/gsap'

type Props = {
  children: ReactNode
  className?: string
  /** Max displacement in px at full pointer speed. */
  strength?: number
}

/**
 * Wraps oversized type with the reference's "melting ink" hover: fractal noise
 * stretched vertically drives a displacement map, so letter edges ripple in
 * wavy columns. Its strength follows pointer speed and eases back to rest.
 */
export default function LiquidText({ children, className = '', strength = 70 }: Props) {
  const raw = useId().replace(/:/g, '')
  const id = `liquid-${raw}`
  const wrap = useRef<HTMLDivElement>(null)
  const turb = useRef<SVGFETurbulenceElement>(null)
  const disp = useRef<SVGFEDisplacementMapElement>(null)

  useEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) return
    const el = wrap.current!
    const state = { scale: 0, t: 0 }
    let lastX = 0
    let lastY = 0
    let lastT = 0
    let active = false

    const apply = () => {
      disp.current!.setAttribute('scale', state.scale.toFixed(2))
      state.t += 0.012
      const fx = 0.004 + Math.sin(state.t) * 0.0015
      const fy = 0.045 + Math.cos(state.t * 0.8) * 0.012
      turb.current!.setAttribute('baseFrequency', `${fx.toFixed(4)} ${fy.toFixed(4)}`)
      if (state.scale < 0.4 && active) {
        active = false
        el.style.filter = ''
        gsap.ticker.remove(apply)
      }
    }

    const onMove = (e: PointerEvent) => {
      const now = performance.now()
      const dt = Math.max(16, now - lastT)
      const v = Math.hypot(e.clientX - lastX, e.clientY - lastY) / dt
      lastX = e.clientX
      lastY = e.clientY
      lastT = now
      const target = Math.min(strength, 18 + v * strength * 0.9)
      if (!active) {
        active = true
        el.style.filter = `url(#${id})`
        gsap.ticker.add(apply)
      }
      gsap.to(state, {
        scale: target,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: true,
        onComplete: () => {
          gsap.to(state, { scale: 0, duration: 1.4, ease: 'power3.out' })
        },
      })
    }
    const onLeave = () => gsap.to(state, { scale: 0, duration: 1, ease: 'power3.out', overwrite: true })

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      gsap.ticker.remove(apply)
    }
  }, [id, strength])

  return (
    <>
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true" focusable="false">
        <filter id={id} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          <feTurbulence ref={turb} type="fractalNoise" baseFrequency="0.004 0.045" numOctaves="2" seed="4" result="noise" />
          <feDisplacementMap ref={disp} in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div ref={wrap} className={className}>
        {children}
      </div>
    </>
  )
}
