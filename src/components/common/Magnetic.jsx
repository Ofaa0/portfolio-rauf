import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { isTouch } from '../../hooks/useMotion'
/** Magnetic link/button: pulls toward the pointer and springs back. */
export default function Magnetic({ href, onClick, children, className = 'btn', ...rest }) {
  const ref = useRef(null)
  useGSAP(() => {
    if (isTouch()) return
    const el = ref.current
    const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1,0.4)' })
    const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1,0.4)' })
    const move = (e) => { const r = el.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.35); y((e.clientY - r.top - r.height / 2) * 0.35) }
    const leave = () => { x(0); y(0) }
    el.addEventListener('mousemove', move); el.addEventListener('mouseleave', leave)
    return () => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave) }
  }, { scope: ref })
  const Tag = href ? 'a' : 'button'
  return <Tag ref={ref} href={href} onClick={onClick} className={className} {...rest}>{children}</Tag>
}
