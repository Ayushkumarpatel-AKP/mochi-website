import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import { MathUtils, type Group } from 'three'

// A procedural 3D Mochi: a squashed glossy rice cake with the red scarf ring from the logo, eyes, a smile and cheeks.
// Drag to turn it, click to squish it. No model file: it is built from spheres and a torus.

function Mochi({ still }: { still: boolean }) {
  const root = useRef<Group>(null)
  const squish = useRef(0)
  useFrame((state, dt) => {
    const g = root.current
    if (!g) return
    squish.current = MathUtils.damp(squish.current, 0, 5, dt)
    const t = still ? 0 : state.clock.elapsedTime
    const wob = Math.sin(t * 2) * 0.03
    const k = squish.current
    g.position.y = still ? 0 : Math.sin(t * 1.6) * 0.08
    g.scale.set(1 + k * 0.22 + wob, 1 - k * 0.3 - wob, 1 + k * 0.22 + wob)
    g.rotation.y = MathUtils.damp(g.rotation.y, still ? 0 : state.pointer.x * 0.5, 4, dt)
    g.rotation.x = MathUtils.damp(g.rotation.x, still ? 0 : -state.pointer.y * 0.2, 4, dt)
  })
  return (
    <group ref={root} onPointerDown={() => (squish.current = 1)}>
      <mesh scale={[1, 0.82, 0.95]} castShadow>
        <sphereGeometry args={[1, 64, 64]} />
        <meshPhysicalMaterial color="#ffaec4" roughness={0.42} clearcoat={0.7} clearcoatRoughness={0.25} />
      </mesh>
      <mesh position={[0, -0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.99, 0.17, 32, 96]} />
        <meshStandardMaterial color="#ff3558" roughness={0.45} />
      </mesh>
      {[-0.34, 0.34].map((x) => (
        <mesh key={x} position={[x, 0.2, 0.86]}>
          <sphereGeometry args={[0.075, 24, 24]} />
          <meshStandardMaterial color="#2a1016" roughness={0.3} />
        </mesh>
      ))}
      <mesh position={[0, 0.02, 0.955]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.1, 0.026, 16, 32, Math.PI]} />
        <meshStandardMaterial color="#2a1016" />
      </mesh>
      {[-0.6, 0.6].map((x) => (
        <mesh key={x} position={[x, 0.0, 0.75]} scale={[1, 0.7, 0.35]}>
          <sphereGeometry args={[0.13, 24, 24]} />
          <meshStandardMaterial color="#ff8aa6" roughness={0.8} />
        </mesh>
      ))}
    </group>
  )
}

export default function Mochi3D() {
  const wrap = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  const [still] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.05 })
    if (wrap.current) io.observe(wrap.current)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={wrap} className="size-full" role="img" aria-label="A 3D Mochi you can turn by dragging and squish by clicking">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0.35, 4.4], fov: 34 }} frameloop={on && !still ? 'always' : 'demand'} shadows>
        <hemisphereLight args={['#fff4f6', '#c46a82', 1.1]} />
        <directionalLight position={[3, 4, 4]} intensity={2.2} castShadow />
        <directionalLight position={[-4, 1, -2]} intensity={0.8} color="#ffb3c6" />
        <Suspense fallback={null}>
          <Mochi still={still} />
          <ContactShadows position={[0, -0.95, 0]} opacity={0.35} scale={5} blur={2.4} far={2} />
        </Suspense>
        <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.9} />
      </Canvas>
    </div>
  )
}
