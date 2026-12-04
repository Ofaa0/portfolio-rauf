import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
/** Fixed atmospheric layer: drifting dust + a revolver cylinder that turns with scroll progress. */
function Dust({ count }) {
  const ref = useRef()
  const pos = useMemo(() => { const a = new Float32Array(count * 3); for (let i = 0; i < a.length; i++) a[i] = (Math.random() - 0.5) * (i % 3 === 2 ? 8 : 16); return a }, [count])
  useFrame((s, dt) => {
    const p = ref.current.geometry.attributes.position
    for (let i = 0; i < count; i++) { p.array[i * 3] += dt * 0.15; p.array[i * 3 + 1] += Math.sin(s.clock.elapsedTime + i) * dt * 0.02; if (p.array[i * 3] > 8) p.array[i * 3] = -8 }
    p.needsUpdate = true
  })
  return <points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" array={pos} count={count} itemSize={3} /></bufferGeometry>
    <pointsMaterial size={0.03} color="#e7b57a" transparent opacity={0.55} depthWrite={false} sizeAttenuation /></points>
}
function Cylinder() {
  const g = useRef()
  const holes = useMemo(() => Array.from({ length: 6 }, (_, i) => [Math.cos((i / 6) * Math.PI * 2) * 0.55, Math.sin((i / 6) * Math.PI * 2) * 0.55]), [])
  useFrame((s) => {
    const max = document.documentElement.scrollHeight - innerHeight || 1, p = scrollY / max
    g.current.rotation.set(1.1 + s.pointer.y * 0.2, -0.5 + s.pointer.x * 0.3, p * Math.PI * 6)
    g.current.position.set(Math.min(3.2, innerWidth / 380), -0.2 - p * 0.6, 0)
  })
  return (
    <group ref={g}>
      <mesh><cylinderGeometry args={[1, 1, 1.3, 48]} /><meshStandardMaterial color="#6d4a2c" metalness={0.9} roughness={0.35} /></mesh>
      {holes.map(([x, z], i) => <mesh key={i} position={[x, 0, z]}><cylinderGeometry args={[0.2, 0.2, 1.32, 24]} /><meshStandardMaterial color="#050303" /></mesh>)}
      <mesh><cylinderGeometry args={[0.22, 0.22, 1.6, 24]} /><meshStandardMaterial color="#a97a42" metalness={1} roughness={0.25} /></mesh>
    </group>
  )
}
export default function DustScene({ lite }) {
  return (
    <div className="gl" aria-hidden="true">
      <Canvas dpr={[1, lite ? 1 : 1.5]} camera={{ position: [0, 0, 5], fov: 45 }} gl={{ antialias: !lite, powerPreference: 'low-power' }}
        onCreated={({ gl }) => { gl.toneMapping = THREE.ACESFilmicToneMapping }}>
        <ambientLight intensity={0.35} /><directionalLight position={[-3, 2, 4]} intensity={2.2} color="#ffb067" />
        <Dust count={lite ? 120 : 400} />{!lite && <Cylinder />}
      </Canvas>
    </div>
  )
}
