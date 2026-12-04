import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '../../hooks/useMotion'
gsap.registerPlugin(ScrollTrigger, useGSAP)
/** Masked word-by-word reveal. `scroll` triggers on viewport entry; otherwise runs when `ready` is true. */
export default function SplitReveal({ as: Tag = 'div', text, className = '', ready = true, scroll = false }) {
  const ref = useRef(null)
  useGSAP(() => {
    if (!ready || prefersReducedMotion()) return
    const words = ref.current.querySelectorAll('.w > span')
    gsap.fromTo(words, { yPercent: 110, rotate: 4 }, { yPercent: 0, rotate: 0, duration: 1.1, ease: 'power4.out', stagger: 0.07,
      scrollTrigger: scroll ? { trigger: ref.current, start: 'top 85%' } : undefined })
  }, { scope: ref, dependencies: [ready] })
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((w, i) => <span key={i} className="w" aria-hidden="true"><span>{w}</span></span>)}
    </Tag>
  )
}
