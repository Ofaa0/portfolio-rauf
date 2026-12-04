import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import SplitReveal from '../../components/common/SplitReveal'
import { skills } from '../../data/content'
import { prefersReducedMotion, isTouch } from '../../hooks/useMotion'
export default function Skills() {
  const root = useRef(null)
  useGSAP(() => {
    if (prefersReducedMotion()) return
    gsap.from('.skill', { opacity: 0, y: 80, stagger: 0.08, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.skills-grid', start: 'top 80%' } })
    if (isTouch()) return
    const off = gsap.utils.toArray('.skill').map((el) => {
      const rx = gsap.quickTo(el, 'rotationX', { duration: 0.5 }), ry = gsap.quickTo(el, 'rotationY', { duration: 0.5 })
      const mv = (e) => { const r = el.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 18); rx(-((e.clientY - r.top) / r.height - 0.5) * 18) }
      const lv = () => { rx(0); ry(0) }
      el.addEventListener('mousemove', mv); el.addEventListener('mouseleave', lv)
      return () => { el.removeEventListener('mousemove', mv); el.removeEventListener('mouseleave', lv) }
    })
    return () => off.forEach((f) => f())
  }, { scope: root })
  return (
    <section id="skills" ref={root} className="section skills">
      <p className="eyebrow">Chapter Two</p>
      <SplitReveal as="h2" className="h2" text="The Arsenal" scroll />
      <ul className="skills-grid">
        {skills.map((s) => (
          <li key={s.name} className="skill" tabIndex={0}>
            <span className="glyph" aria-hidden="true">{s.glyph}</span>
            <h3>{s.name}</h3><p>{s.note}</p>
          </li>))}
      </ul>
    </section>
  )
}
