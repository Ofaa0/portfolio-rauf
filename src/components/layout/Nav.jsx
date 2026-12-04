import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { prefersReducedMotion } from '../../hooks/useMotion'
import { profile } from '../../data/content'
const LINKS = ['about', 'skills', 'projects', 'experience', 'contact']
/** Desktop: inline links. Mobile (<=700px): burger button opening a full-screen GSAP menu. */
export default function Nav() {
  const root = useRef(null), tl = useRef(null), [open, setOpen] = useState(false)
  useGSAP(() => {
    tl.current = gsap.timeline({ paused: true, onReverseComplete: () => gsap.set('.menu', { visibility: 'hidden' }) })
      .set('.menu', { visibility: 'visible' })
      .fromTo('.menu', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'expo.inOut' })
      .from('.menu li > a', { yPercent: 110, stagger: 0.07, duration: 0.7, ease: 'power4.out' }, '-=0.35')
      .from('.menu-foot', { opacity: 0, y: 16, duration: 0.5 }, '-=0.3')
    if (prefersReducedMotion()) tl.current.timeScale(50)
  }, { scope: root })
  useEffect(() => {
    open ? tl.current?.play() : tl.current?.reverse()
    document.documentElement.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    const grow = () => innerWidth > 700 && setOpen(false)
    window.addEventListener('keydown', esc); window.addEventListener('resize', grow)
    return () => { window.removeEventListener('keydown', esc); window.removeEventListener('resize', grow); document.documentElement.style.overflow = '' }
  }, [open])
  return (
    <div ref={root}>
      <nav className="nav" aria-label="Primary">
        <a href="#top" className="logo" onClick={() => setOpen(false)}>{profile.name}</a>
        <ul className="nav-links">{LINKS.map((s) => <li key={s}><a href={`#${s}`}>{s}</a></li>)}</ul>
        <button type="button" className="burger" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          <span className="sr">{open ? 'Close menu' : 'Open menu'}</span><i /><i />
        </button>
      </nav>
      <div id="mobile-menu" className="menu" role="dialog" aria-label="Menu">
        <ul>{LINKS.map((s, i) => <li key={s}><a href={`#${s}`} onClick={() => setOpen(false)}><small>0{i + 1}</small>{s}</a></li>)}</ul>
        <p className="menu-foot">{profile.role}</p>
      </div>
    </div>
  )
}
