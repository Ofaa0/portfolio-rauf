import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import SplitReveal from '../../components/common/SplitReveal'
import Img from '../../components/common/Img'
import { images } from '../../data/images'
import { timeline } from '../../data/content'
import { prefersReducedMotion } from '../../hooks/useMotion'
export default function Experience() {
  const root = useRef(null)
  useGSAP(() => {
    if (prefersReducedMotion()) return
    gsap.utils.toArray('.doc').forEach((d, i) => gsap.from(d, { opacity: 0, y: 60, rotate: i % 2 ? 2 : -2, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: d, start: 'top 85%' } }))
    gsap.fromTo('.strip', { clipPath: 'inset(0 50% 0 50%)' }, { clipPath: 'inset(0 0% 0 0%)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.strip', start: 'top 85%' } })
    gsap.from('.trail', { scaleY: 0, transformOrigin: 'top', ease: 'none', scrollTrigger: { trigger: '.docs', start: 'top 70%', end: 'bottom 70%', scrub: true } })
  }, { scope: root })
  return (
    <section id="experience" ref={root} className="section experience">
      <p className="eyebrow">Chapter Four</p>
      <SplitReveal as="h2" className="h2" text="The Record" scroll />
      <figure className="strip"><Img img={images.banner} /></figure>
      <ol className="docs"><span className="trail" />
        {timeline.map((t) => (
          <li className="doc" key={t.year + t.title}>
            <time>{t.year}</time><h3>{t.title}</h3><p className="place">{t.place}</p><p>{t.text}</p>
          </li>))}
      </ol>
    </section>
  )
}
