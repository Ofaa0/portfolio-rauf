import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Img from '../../components/common/Img'
import { images } from '../../data/images'
import { featured } from '../../data/content'
import { prefersReducedMotion } from '../../hooks/useMotion'
export default function Featured() {
  const root = useRef(null)
  useGSAP(() => {
    if (prefersReducedMotion()) return
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: '+=120%', pin: true, scrub: 1 } })
      .fromTo('.feat-bg', { clipPath: 'inset(20% 25% 20% 25%)', scale: 1.3 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, ease: 'none' })
      .from('.feat-title', { yPercent: 40, opacity: 0 }, 0.3).from('.stat', { opacity: 0, y: 40, stagger: 0.15 }, 0.6)
  }, { scope: root })
  return (
    <section ref={root} className="featured" aria-labelledby="feat-h">
      <div className="feat-bg"><Img img={images.rider} className="fill" position="60% 50%" /></div><div className="vignette" />
      <div className="feat-inner">
        <p className="eyebrow">Featured Case Study</p>
        <h2 id="feat-h" className="feat-title">{featured.title}</h2><p className="lead">{featured.line}</p>
        <dl className="stats">{featured.stats.map(([v, l]) => <div className="stat" key={l}><dt>{v}</dt><dd>{l}</dd></div>)}</dl>
      </div>
    </section>
  )
}
