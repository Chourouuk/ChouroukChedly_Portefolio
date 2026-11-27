import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Line, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import Globe from './Globe'

/* ── Shield ─────────────────────────────────────────────── */
function shieldShape(s = 1) {
  const p = new THREE.Shape()
  p.moveTo(0, 1.22 * s)
  p.bezierCurveTo(0.32 * s, 1.06 * s, 0.68 * s, 1.0 * s, 0.98 * s, 1.0 * s)
  p.lineTo(0.98 * s, 0.18 * s)
  p.bezierCurveTo(0.98 * s, -0.55 * s, 0.5 * s, -0.98 * s, 0, -1.28 * s)
  p.bezierCurveTo(-0.5 * s, -0.98 * s, -0.98 * s, -0.55 * s, -0.98 * s, 0.18 * s)
  p.lineTo(-0.98 * s, 1.0 * s)
  p.bezierCurveTo(-0.68 * s, 1.0 * s, -0.32 * s, 1.06 * s, 0, 1.22 * s)
  return p
}

function Shield() {
  const ring = useRef<THREE.Mesh>(null)
  const scan = useRef<THREE.Mesh>(null)
  const geo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(shieldShape(1), {
      depth: 0.16,
      bevelEnabled: true,
      bevelSize: 0.05,
      bevelThickness: 0.05,
      bevelSegments: 4,
      curveSegments: 32,
    })
    g.center()
    return g
  }, [])
  const outline = useMemo(() => shieldShape(1.07).getPoints(80).map((p) => new THREE.Vector3(p.x, p.y + 0.03, 0.17)), [])
  const inner = useMemo(() => shieldShape(0.8).getPoints(80).map((p) => new THREE.Vector3(p.x, p.y + 0.03, 0.17)), [])
  const keyhole = useMemo(() => {
    const k = new THREE.Shape()
    k.absarc(0, 0.16, 0.17, 0, Math.PI * 2, false)
    const body = new THREE.Shape()
    body.moveTo(-0.07, 0.1)
    body.lineTo(0.07, 0.1)
    body.lineTo(0.12, -0.32)
    body.lineTo(-0.12, -0.32)
    body.closePath()
    return [k, body]
  }, [])

  useFrame((s) => {
    const t = s.clock.elapsedTime
    if (ring.current) ring.current.rotation.z = t * 0.5
    if (scan.current) {
      scan.current.position.y = Math.sin(t * 0.9) * 1.05
      ;(scan.current.material as THREE.MeshBasicMaterial).opacity = 0.18 + 0.12 * Math.cos(t * 0.9)
    }
  })

  return (
    <group>
      <mesh geometry={geo}>
        <meshPhysicalMaterial
          color="#0b1730"
          metalness={0.55}
          roughness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.15}
          emissive="#0a2a55"
          emissiveIntensity={0.55}
          transparent
          opacity={0.92}
        />
      </mesh>
      <Line points={outline} color="#00E5FF" lineWidth={2.2} transparent opacity={0.95} />
      <Line points={inner} color="#477BFF" lineWidth={1} transparent opacity={0.6} dashed dashSize={0.06} gapSize={0.04} />
      <group position={[0, 0.05, 0.19]}>
        {keyhole.map((s, i) => (
          <mesh key={i}>
            <shapeGeometry args={[s, 32]} />
            <meshBasicMaterial color="#7CF3FF" toneMapped={false} />
          </mesh>
        ))}
      </group>
      {/* horizontal scan line */}
      <mesh ref={scan} position={[0, 0, 0.2]}>
        <planeGeometry args={[1.9, 0.02]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.25} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh ref={ring}>
        <torusGeometry args={[1.62, 0.006, 8, 160, Math.PI * 1.6]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.7} toneMapped={false} />
      </mesh>
    </group>
  )
}

/* ── Orbiting cloud infrastructure ──────────────────────── */
function ServerNode({ color }: { color: string }) {
  return (
    <group>
      {[0, 1, 2].map((i) => (
        <group key={i} position={[0, i * 0.075 - 0.075, 0]}>
          <mesh>
            <boxGeometry args={[0.26, 0.055, 0.17]} />
            <meshStandardMaterial color="#0f1b33" metalness={0.6} roughness={0.35} emissive="#081226" />
          </mesh>
          <mesh position={[0.09, 0, 0.086]}>
            <boxGeometry args={[0.03, 0.012, 0.002]} />
            <meshBasicMaterial color={color} toneMapped={false} />
          </mesh>
        </group>
      ))}
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(0.28, 0.24, 0.19)]} />
        <lineBasicMaterial color={color} transparent opacity={0.55} />
      </lineSegments>
    </group>
  )
}

function CloudRing({ radius = 2.65, count = 9 }) {
  const g = useRef<THREE.Group>(null)
  const ringPts = useMemo(
    () => Array.from({ length: 161 }, (_, i) => new THREE.Vector3(Math.cos((i / 160) * Math.PI * 2) * radius, 0, Math.sin((i / 160) * Math.PI * 2) * radius)),
    [radius],
  )
  const colors = ['#00E5FF', '#477BFF', '#8067FF']
  useFrame((_, dt) => {
    if (g.current) g.current.rotation.y += dt * 0.12
  })
  return (
    <group rotation={[0.42, 0, -0.18]}>
      <Line points={ringPts} color="#477BFF" lineWidth={1} transparent opacity={0.35} />
      <group ref={g}>
        {Array.from({ length: count }).map((_, i) => {
          const a = (i / count) * Math.PI * 2
          const p = new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius)
          return (
            <group key={i}>
              <group position={p} rotation={[0, -a + Math.PI / 2, 0]}>
                <ServerNode color={colors[i % 3]} />
              </group>
              <Line points={[p.clone().multiplyScalar(0.94), p.clone().multiplyScalar(0.7)]} color="#477BFF" lineWidth={0.8} transparent opacity={0.3} />
            </group>
          )
        })}
      </group>
    </group>
  )
}

/* ── Encrypted data streams (falling particles) ──────────── */
const streamVert = /* glsl */ `
  attribute float aSpeed;
  attribute float aSeed;
  uniform float uTime;
  uniform float uH;
  varying float vA;
  void main() {
    vec3 p = position;
    p.y = mod(p.y - uTime * aSpeed, uH) - uH * 0.5;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float edge = 1.0 - smoothstep(uH * 0.3, uH * 0.5, abs(p.y));
    vA = edge * (0.35 + 0.65 * step(0.82, fract(aSeed * 13.0 + uTime * 0.6)));
    gl_PointSize = (aSeed > 0.92 ? 3.2 : 1.8) * (10.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`
const streamFrag = /* glsl */ `
  varying float vA;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    if (abs(c.x) > 0.22) discard;
    gl_FragColor = vec4(0.0, 0.9, 1.0, vA * 0.55);
  }
`
function DataStreams({ count = 700 }) {
  const { geo, mat } = useMemo(() => {
    const H = 14
    const pos: number[] = []
    const sp: number[] = []
    const sd: number[] = []
    const cols = 46
    for (let i = 0; i < count; i++) {
      const col = i % cols
      const x = (col / cols) * 22 - 11 + (Math.random() - 0.5) * 0.1
      pos.push(x, Math.random() * H, -6 - (col % 5) * 1.3)
      sp.push(0.4 + (col % 7) * 0.12)
      sd.push(Math.random())
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    g.setAttribute('aSpeed', new THREE.Float32BufferAttribute(sp, 1))
    g.setAttribute('aSeed', new THREE.Float32BufferAttribute(sd, 1))
    const m = new THREE.ShaderMaterial({
      vertexShader: streamVert,
      fragmentShader: streamFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uH: { value: H } },
    })
    return { geo: g, mat: m }
  }, [count])
  useFrame((s) => (mat.uniforms.uTime.value = s.clock.elapsedTime))
  return <points geometry={geo} material={mat} frustumCulled={false} />
}

/* ── Volumetric glow ─────────────────────────────────────── */
const glowFrag = /* glsl */ `
  uniform vec3 uA; uniform vec3 uB; uniform float uI;
  varying vec2 vUv;
  void main() {
    float d = distance(vUv, vec2(0.5));
    float g = smoothstep(0.5, 0.0, d);
    vec3 c = mix(uB, uA, g);
    gl_FragColor = vec4(c, g * g * uI);
  }
`
const beamFrag = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    float fall = smoothstep(0.0, 0.9, vUv.y);
    float flick = 0.85 + 0.15 * sin(uTime * 0.7);
    float side = smoothstep(0.0, 0.5, vUv.x) * smoothstep(1.0, 0.5, vUv.x);
    gl_FragColor = vec4(0.2, 0.6, 1.0, fall * side * 0.08 * flick);
  }
`
const uvVert = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);} `

function VolumetricLight() {
  const glow = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: uvVert,
        fragmentShader: glowFrag,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uA: { value: new THREE.Color('#2b6dff') }, uB: { value: new THREE.Color('#6a4dff') }, uI: { value: 0.55 } },
      }),
    [],
  )
  const beam = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: uvVert,
        fragmentShader: beamFrag,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 } },
      }),
    [],
  )
  useFrame((s) => (beam.uniforms.uTime.value = s.clock.elapsedTime))
  return (
    <group>
      <mesh position={[0, 0, -2.5]}>
        <planeGeometry args={[11, 11]} />
        <primitive object={glow} attach="material" />
      </mesh>
      <mesh position={[0.4, 3.2, -1.5]} rotation={[0, 0, 0.18]}>
        <coneGeometry args={[3.2, 9, 48, 1, true]} />
        <primitive object={beam} attach="material" />
      </mesh>
    </group>
  )
}

/* ── Rig: mouse + scroll response ────────────────────────── */
function Rig({ children, mobile }: { children: React.ReactNode; mobile: boolean }) {
  const g = useRef<THREE.Group>(null)
  const base = mobile ? new THREE.Vector3(0, 1.75, 0) : new THREE.Vector3(2.05, 0.05, 0)
  const scale = mobile ? 0.52 : 1
  useFrame((state, dt) => {
    if (!g.current) return
    const sy = Math.min(window.scrollY / window.innerHeight, 1.4)
    const k = 1 - Math.exp(-dt * 3)
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, state.pointer.x * 0.28 + sy * 0.6, k)
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, -state.pointer.y * 0.16 + sy * 0.15, k)
    g.current.position.x = THREE.MathUtils.lerp(g.current.position.x, base.x + state.pointer.x * 0.12, k)
    g.current.position.y = THREE.MathUtils.lerp(g.current.position.y, base.y + sy * 1.8, k)
    const sc = scale * (1 - sy * 0.12)
    g.current.scale.setScalar(THREE.MathUtils.lerp(g.current.scale.x, sc, k))
  })
  return (
    <group ref={g} position={base} scale={scale}>
      {children}
    </group>
  )
}

export default function HeroScene({ active, mobile }: { active: boolean; mobile: boolean }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, mobile ? 1.5 : 1.75]}
      camera={{ position: [0, 0, 9], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      aria-hidden
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 3, 5]} intensity={40} color="#00E5FF" />
      <pointLight position={[-4, -2, 4]} intensity={28} color="#8067FF" />
      <directionalLight position={[0, 5, 5]} intensity={0.6} />
      <DataStreams count={mobile ? 320 : 700} />
      <Rig mobile={mobile}>
        <VolumetricLight />
        <Globe radius={1.75} density={mobile ? 1600 : 3000} arcs={mobile ? 8 : 14} />
        <CloudRing />
        <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.5}>
          <group position={[0.15, -0.15, 2.4]} scale={0.42}>
            <Shield />
          </group>
        </Float>
        <Sparkles count={mobile ? 40 : 90} scale={[7, 6, 4]} size={1.6} speed={0.25} color="#7CF3FF" opacity={0.6} />
      </Rig>
    </Canvas>
  )
}
