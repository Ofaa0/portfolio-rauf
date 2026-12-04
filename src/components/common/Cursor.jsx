import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { isTouch } from '../../hooks/useMotion'
export default function Cursor() {
  const ref = useRef(null)
  useGSAP(() => {
    if (isTouch()) return
    const el = ref.current
    const x = gsap.quickTo(el, 'x', { duration: 0.25, ease: 'power3' }), y = gsap.quickTo(el, 'y', { duration: 0.25, ease: 'power3' })
    const move = (e) => { x(e.clientX); y(e.clientY); el.classList.toggle('is-hover', !!e.target.closest('a,button,[data-cursor]')) }
    gsap.set(el, { opacity: 1 })
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, { scope: ref })
  return <div ref={ref} className="cursor" aria-hidden="true"><i /></div>
}
