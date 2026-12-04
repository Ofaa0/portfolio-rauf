import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Img from '../../components/common/Img'
import SplitReveal from '../../components/common/SplitReveal'
import Magnetic from '../../components/common/Magnetic'
import { images } from '../../data/images'
import { profile } from '../../data/content'
import { prefersReducedMotion, isTouch } from '../../hooks/useMotion'
export default function Hero({ ready }) {
  const root = useRef(null)
  useGSAP(() => {
    if (!ready || prefersReducedMotion()) return
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from('.hero-bg img', { scale: 1.25, duration: 2.4, ease: 'expo.out' }, 0)
      .from('.hero-portrait', { opacity: 0, yPercent: 8, duration: 1.8 }, 0.4)
      .from('.hero-meta', { opacity: 0, y: 24, stagger: 0.1, duration: 1 }, 0.9)
      .from('.hero-cta > *', { opacity: 0, y: 24, stagger: 0.1, duration: 0.9 }, 1.3)
    gsap.to('.hero-bg', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
    if (isTouch()) return
    const layers = gsap.utils.toArray('.hero [data-depth]').map((l) => ({ x: gsap.quickTo(l, 'x', { duration: 1.2 }), y: gsap.quickTo(l, 'y', { duration: 1.2 }), d: +l.dataset.depth }))
    const mv = (e) => { const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5; layers.forEach(({ x, y, d }) => { x(-nx * 50 * d); y(-ny * 24 * d) }) }
    window.addEventListener('mousemove', mv)
    return () => window.removeEventListener('mousemove', mv)
  }, { scope: root, dependencies: [ready] })
  return (
    <header id="top" ref={root} className="hero">
      <div className="hero-bg" data-depth="0.3"><Img img={images.street} className="fill" priority position="50% 60%" /></div>
      <div className="vignette" />
      <div className="hero-portrait" data-depth="0.8"><Img img={images.portrait} priority /></div>
      <div className="hero-inner">
        <p className="eyebrow hero-meta">{profile.name} — {profile.role}</p>
        <h2 className="hero-title">{profile.headline.map((l, i) => <span className="line" key={i}><SplitReveal text={l} ready={ready} as="span" /></span>)}</h2>
        <p className="lead hero-meta">{profile.intro}</p>
        <div className="hero-cta"><Magnetic href="#projects">Explore Portfolio</Magnetic><Magnetic href="#contact" className="btn ghost">Contact Me</Magnetic></div>
      </div>
      <a href="#about" className="scroll-ind" aria-label="Scroll to about section"><span>Scroll</span><i /></a>
    </header>
  )
}
