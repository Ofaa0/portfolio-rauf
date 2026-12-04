import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import SplitReveal from '../../components/common/SplitReveal'
import Img from '../../components/common/Img'
import { images } from '../../data/images'
import { chapters, philosophy } from '../../data/content'
import { prefersReducedMotion } from '../../hooks/useMotion'
export default function About() {
  const root = useRef(null)
  useGSAP(() => {
    if (prefersReducedMotion()) return
    gsap.fromTo('.about-img', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.about-img', start: 'top 80%' } })
    gsap.to('.about-img img', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.about-img', scrub: true } })
    gsap.utils.toArray('.chapter').forEach((c) => gsap.from(c, { opacity: 0, x: 60, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 85%' } }))
    gsap.from('.chapter-line', { scaleY: 0, transformOrigin: 'top', ease: 'none', scrollTrigger: { trigger: '.chapters', start: 'top 70%', end: 'bottom 70%', scrub: true } })
  }, { scope: root })
  return (
    <section id="about" ref={root} className="section about">
      <p className="eyebrow">Chapter One</p>
      <SplitReveal as="h2" className="h2" text="The Story So Far" scroll />
      <div className="about-grid">
        <figure className="about-img"><Img img={images.about} position="50% 25%" /></figure>
        <div className="about-text">
          <p className="lead">A frontend developer who treats every page like a film: pacing, framing, and a little bit of weather.</p>
          <ul className="creed">{philosophy.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      </div>
      <ol className="chapters"><span className="chapter-line" />
        {chapters.map((c) => <li className="chapter" key={c.n}><b>{c.n}</b><div><h3>{c.title}</h3><p>{c.text}</p></div></li>)}
      </ol>
    </section>
  )
}
