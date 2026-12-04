import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
export default function Preloader({ onDone }) {
  const root = useRef(null), [pct, setPct] = useState(0)
  useGSAP(() => {
    const n = { v: 0 }
    gsap.timeline({ onComplete: onDone })
      .from('.pre-title span', { yPercent: 110, stagger: 0.12, duration: 1, ease: 'power4.out' })
      .to(n, { v: 100, duration: 2.4, ease: 'power2.inOut', onUpdate: () => setPct(Math.round(n.v)) }, 0.2)
      .to('.pre-cyl', { rotation: 720, duration: 2.4, ease: 'power2.inOut', transformOrigin: '50% 50%' }, 0.2)
      .to('.pre-inner', { opacity: 0, y: -30, duration: 0.5 })
      .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut' })
  }, { scope: root })
  return (
    <div ref={root} className="preloader" role="status" aria-label={`Loading ${pct} percent`}>
      <div className="pre-inner">
        <svg className="pre-cyl" viewBox="0 0 100 100" width="96" height="96" aria-hidden="true">
          <circle cx="50" cy="50" r="46" fill="none" stroke="#a97a42" strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={50 + 28 * Math.cos(i * Math.PI / 3)} cy={50 + 28 * Math.sin(i * Math.PI / 3)} r="9" fill="none" stroke="#a97a42" strokeWidth="2" />)}
          <circle cx="50" cy="50" r="5" fill="#a97a42" />
        </svg>
        <h1 className="pre-title"><span>Ride</span> <span>Into</span> <span>the</span> <span>Frontier</span></h1>
        <p className="pre-pct">{String(pct).padStart(3, '0')}%</p>
      </div>
    </div>
  )
}
