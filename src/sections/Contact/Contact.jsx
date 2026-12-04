import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Img from '../../components/common/Img'
import { images } from '../../data/images'
import SplitReveal from '../../components/common/SplitReveal'
import Magnetic from '../../components/common/Magnetic'
import { profile } from '../../data/content'
import { prefersReducedMotion } from '../../hooks/useMotion'
export default function Contact() {
  const root = useRef(null)
  useGSAP(() => {
    if (prefersReducedMotion()) return
    gsap.fromTo('.contact-bg', { yPercent: -15, scale: 1.2 }, { yPercent: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true } })
    gsap.from('.contact-inner > :not(h2)', { opacity: 0, y: 30, stagger: 0.12, duration: 1, scrollTrigger: { trigger: root.current, start: 'top 50%' } })
  }, { scope: root })
  return (
    <footer id="contact" ref={root} className="contact">
      <div className="contact-bg"><Img img={images.silhouettes} className="fill" position="50% 100%" /></div><div className="vignette" />
      <div className="contact-inner">
        <p className="eyebrow">The Last Chapter</p>
        <SplitReveal as="h2" className="contact-title" text="Let's ride together." scroll />
        <p className="lead">Have a project in mind? I'm open to new work and collaborations.</p>
        <Magnetic href={`mailto:${profile.email}`} className="btn big">{profile.email}</Magnetic>
        <ul className="socials">{profile.socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label} ↗</a></li>)}</ul>
        <small>© {new Date().getFullYear()} {profile.name}. Western-inspired design. Game-art imagery belongs to its respective owners.</small>
      </div>
    </footer>
  )
}
