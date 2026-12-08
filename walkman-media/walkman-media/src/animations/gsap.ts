import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

export const isMobile = () => typeof window !== 'undefined' && window.innerWidth < 768

let lenis: Lenis | null = null

/**
 * One Lenis instance driven by GSAP's ticker, so ScrollTrigger and Lenis
 * read the same scroll position on the same frame (no jitter, no double RAF).
 */
export function initSmoothScroll() {
  if (lenis || prefersReducedMotion()) return lenis
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    // Native touch scrolling on phones/tablets: smoother and no scroll-jacking.
    syncTouch: false,
  })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis?.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
  return lenis
}

export const getLenis = () => lenis

export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

/** Smooth-scroll to a section id (or 0 for the top), respecting reduced motion. */
export function scrollToTarget(target: string | number) {
  const el = typeof target === 'string' ? document.getElementById(target) : null
  if (lenis) {
    lenis.scrollTo(el ?? (typeof target === 'number' ? target : 0), {
      duration: 1.6,
      easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    })
  } else if (el) {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  } else {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }
  if (el) {
    // Move focus for keyboard and screen-reader users without a second jump.
    el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }
}

export { gsap, ScrollTrigger }
