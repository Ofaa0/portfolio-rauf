import { useState } from 'react'
/** Image with intrinsic size (no layout shift), lazy loading and an error fallback. `img` comes from data/images.js. */
export default function Img({ img, className = '', priority = false, eager = false, position, alt }) {
  const [failed, setFailed] = useState(false)
  const text = alt ?? img.alt
  return (
    <img className={`${className}${failed ? ' is-failed' : ''}`} src={img.src} width={img.w} height={img.h}
      alt={text} aria-hidden={text ? undefined : true} loading={priority || eager ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined}
      decoding="async" style={position ? { objectPosition: position } : undefined} onError={() => setFailed(true)} />
  )
}
