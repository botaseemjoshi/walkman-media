import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger, initSmoothScroll, lockScroll } from './animations/gsap'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Work from './components/Work'
import Why from './components/Why'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [ready, setReady] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    initSmoothScroll()
    lockScroll(true)
  }, [])

  const onReveal = useCallback(() => {
    setReady(true)
    lockScroll(false)
    // Layout is final once fonts are in; re-measure every trigger.
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [])
  const onDone = useCallback(() => setLoading(false), [])

  return (
    <>
      <a
        href="#about"
        className="fixed left-4 top-4 z-[400] -translate-y-24 rounded bg-gold px-4 py-2 text-sm font-bold text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      {loading && <Preloader onReveal={onReveal} onDone={onDone} />}
      <Cursor />
      <Navbar ready={ready} />
      <main>
        <Hero ready={ready} />
        <About />
        <Services />
        <Work />
        <Why />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
