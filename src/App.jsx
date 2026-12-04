import { lazy, Suspense, useEffect, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Nav from './components/layout/Nav'
import Cursor from './components/common/Cursor'
import Preloader from './sections/Preloader/Preloader'
import Hero from './sections/Hero/Hero'
import About from './sections/About/About'
import Skills from './sections/Skills/Skills'
import Projects from './sections/Projects/Projects'
import Featured from './sections/Projects/Featured'
import Experience from './sections/Experience/Experience'
import Contact from './sections/Contact/Contact'
import { hasWebGL, isTouch, prefersReducedMotion, useMedia } from './hooks/useMotion'
const DustScene = lazy(() => import('./components/three/DustScene'))
gsap.registerPlugin(ScrollTrigger)
export default function App() {
  const [ready, setReady] = useState(false)
  const small = useMedia('(max-width: 800px)')
  const [gl] = useState(() => hasWebGL() && !prefersReducedMotion())
  useEffect(() => { // late-loading images can shift pin positions: recalculate once everything has loaded
    const r = () => ScrollTrigger.refresh()
    window.addEventListener('load', r); return () => window.removeEventListener('load', r)
  }, [])
  useEffect(() => {
    if (!ready || prefersReducedMotion()) return
    const lenis = new Lenis({ lerp: 0.09 })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); lenis.destroy() }
  }, [ready])
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      {!isTouch() && <Cursor />}
      {!ready && <Preloader onDone={() => setReady(true)} />}
      {gl && <Suspense fallback={null}><DustScene lite={small} /></Suspense>}
      <Nav />
      <main><Hero ready={ready} /><About /><Skills /><Projects /><Featured /><Experience /><Contact /></main>
    </>
  )
}
