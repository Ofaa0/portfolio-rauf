import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import SplitReveal from '../../components/common/SplitReveal'
import Img from '../../components/common/Img'
import { images } from '../../data/images'
import { projects } from '../../data/content'
import { prefersReducedMotion, useMedia } from '../../hooks/useMotion'
function Chapter({ p, i }) {
  return (
    <article className="project">
      <div className="project-visual" data-cursor="view">
        <div className="project-art"><Img img={images[p.image]} eager position={p.image === 'arthurTown' ? '50% 70%' : '50% 40%'} /></div>
        <span className="project-num">0{i + 1}</span>
      </div>
      <div className="project-body">
        <p className="eyebrow">{p.tag} · {p.year}</p>
        <h3>{p.title}</h3><p>{p.desc}</p>
        <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="links"><a href={p.demo} target="_blank" rel="noopener noreferrer">Live demo ↗</a><a href={p.repo} target="_blank" rel="noopener noreferrer">GitHub ↗</a></div>
      </div>
    </article>
  )
}
export default function Projects() {
  const root = useRef(null), track = useRef(null), wide = useMedia('(min-width: 900px)')
  useGSAP(() => {
    if (!wide || prefersReducedMotion()) return
    const dist = () => track.current.scrollWidth - innerWidth
    const st = { trigger: root.current, start: 'top top', end: () => `+=${dist()}`, scrub: 1, invalidateOnRefresh: true }
    gsap.to(track.current, { x: () => -dist(), ease: 'none', scrollTrigger: { ...st, pin: true } })
    gsap.to('.pbar', { scaleX: 1, ease: 'none', scrollTrigger: { ...st, scrub: true } })
  }, { scope: root, dependencies: [wide], revertOnUpdate: true })
  return (
    <section id="projects" ref={root} className="projects">
      <div className="projects-head"><p className="eyebrow">Chapter Three</p><SplitReveal as="h2" className="h2" text="The Journey" scroll /><i className="pbar" /></div>
      <div ref={track} className="track">{projects.map((p, i) => <Chapter key={p.title} p={p} i={i} />)}</div>
    </section>
  )
}
