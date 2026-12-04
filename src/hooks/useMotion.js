import { useEffect, useState } from 'react'
const q = (s) => typeof window !== 'undefined' && window.matchMedia(s).matches
export const prefersReducedMotion = () => q('(prefers-reduced-motion: reduce)')
export const isTouch = () => q('(hover: none), (pointer: coarse)')
export function useMedia(query) {
  const [m, setM] = useState(() => q(query))
  useEffect(() => { const mq = window.matchMedia(query); const f = () => setM(mq.matches); mq.addEventListener('change', f); return () => mq.removeEventListener('change', f) }, [query])
  return m
}
export function hasWebGL() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false }
}
