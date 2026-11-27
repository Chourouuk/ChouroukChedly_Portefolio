import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import Globe from './Globe'

function Tilt({ children }: { children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null)
  useFrame((s, dt) => {
    if (!g.current) return
    const k = 1 - Math.exp(-dt * 2.5)
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, 0.35 - s.pointer.y * 0.15, k)
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, s.pointer.x * 0.3, k)
  })
  return <group ref={g}>{children}</group>
}

export default function ContactScene({ active }: { active: boolean }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.2], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
      aria-hidden
    >
      <Tilt>
        <Globe radius={1.7} density={3200} arcs={18} pointSize={2.4} />
      </Tilt>
    </Canvas>
  )
}
