import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* deterministic pseudo-random so the globe looks the same on every visit */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

/* cheap "continent" mask on a sphere */
function landMask(v: THREE.Vector3) {
  const n =
    Math.sin(v.x * 2.6 + 1.3) * Math.cos(v.y * 3.1 - 0.4) +
    Math.sin(v.z * 3.4 + v.x * 1.2) * 0.8 +
    Math.cos(v.y * 5.2 + v.z * 2.1) * 0.35
  return n > 0.12
}

const pointsVert = /* glsl */ `
  attribute float aLand;
  attribute float aSeed;
  uniform float uTime;
  uniform float uSize;
  varying float vLand;
  varying float vFacing;
  varying float vTw;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vec3 n = normalize(normalMatrix * normalize(position));
    vFacing = n.z;
    vLand = aLand;
    vTw = 0.65 + 0.35 * sin(uTime * 1.6 + aSeed * 40.0);
    gl_PointSize = uSize * mix(0.55, 1.0, aLand) * (9.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`
const pointsFrag = /* glsl */ `
  uniform vec3 uLand;
  uniform vec3 uSea;
  varying float vLand;
  varying float vFacing;
  varying float vTw;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.1, d);
    float face = smoothstep(-0.55, 0.35, vFacing);
    vec3 col = mix(uSea, uLand, vLand);
    float alpha = a * mix(0.22, 1.0, vLand) * mix(0.12, 1.0, face) * (vLand > 0.5 ? vTw : 1.0);
    gl_FragColor = vec4(col, alpha);
  }
`

const atmoVert = /* glsl */ `
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`
const atmoFrag = /* glsl */ `
  uniform vec3 uColor;
  uniform float uPower;
  uniform float uIntensity;
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    float f = pow(1.0 - abs(dot(vN, vV)), uPower);
    gl_FragColor = vec4(uColor, f * uIntensity);
  }
`

const arcVert = /* glsl */ `
  attribute float aT;
  varying float vT;
  void main() {
    vT = aT;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
const arcFrag = /* glsl */ `
  uniform float uTime;
  uniform float uOffset;
  uniform vec3 uColor;
  varying float vT;
  void main() {
    float head = fract(uTime * 0.22 + uOffset);
    float d = vT - head;
    float trail = smoothstep(-0.28, 0.0, d) * (1.0 - step(0.0, d));
    float base = 0.22;
    gl_FragColor = vec4(uColor, base + trail * 0.95);
  }
`

type GlobeProps = { radius?: number; density?: number; arcs?: number; atmosphere?: boolean; pointSize?: number }

export default function Globe({ radius = 1.6, density = 2800, arcs = 12, atmosphere = true, pointSize = 4.2 }: GlobeProps) {
  const spin = useRef<THREE.Group>(null)

  const { geo, landPts } = useMemo(() => {
    const pos: number[] = []
    const land: number[] = []
    const seed: number[] = []
    const lp: THREE.Vector3[] = []
    const r = rng(7)
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < density; i++) {
      const y = 1 - (i / (density - 1)) * 2
      const rad = Math.sqrt(1 - y * y)
      const th = golden * i
      const v = new THREE.Vector3(Math.cos(th) * rad, y, Math.sin(th) * rad)
      const isLand = landMask(v)
      v.multiplyScalar(radius)
      pos.push(v.x, v.y, v.z)
      land.push(isLand ? 1 : 0)
      seed.push(r())
      if (isLand) lp.push(v.clone())
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    g.setAttribute('aLand', new THREE.Float32BufferAttribute(land, 1))
    g.setAttribute('aSeed', new THREE.Float32BufferAttribute(seed, 1))
    return { geo: g, landPts: lp }
  }, [density, radius])

  const pointsMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: pointsVert,
        fragmentShader: pointsFrag,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uSize: { value: pointSize * (typeof window !== 'undefined' ? Math.min(window.devicePixelRatio, 1.75) : 1) },
          uLand: { value: new THREE.Color('#00E5FF') },
          uSea: { value: new THREE.Color('#477BFF') },
        },
      }),
    [pointSize],
  )

  const arcData = useMemo(() => {
    const r = rng(42)
    const out: { line: THREE.Line; mat: THREE.ShaderMaterial; ends: THREE.Vector3[] }[] = []
    if (!landPts.length) return out
    const colors = ['#00E5FF', '#477BFF', '#8067FF', '#7CF3FF']
    for (let i = 0; i < arcs; i++) {
      const a = landPts[Math.floor(r() * landPts.length)]
      let b = landPts[Math.floor(r() * landPts.length)]
      let guard = 0
      while (a.distanceTo(b) < radius * 0.7 && guard++ < 20) b = landPts[Math.floor(r() * landPts.length)]
      const mid = a.clone().add(b).multiplyScalar(0.5)
      const lift = radius * (1.25 + a.distanceTo(b) / (radius * 4))
      mid.normalize().multiplyScalar(lift)
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b)
      const pts = curve.getPoints(72)
      const g = new THREE.BufferGeometry().setFromPoints(pts)
      g.setAttribute('aT', new THREE.Float32BufferAttribute(pts.map((_, k) => k / (pts.length - 1)), 1))
      const mat = new THREE.ShaderMaterial({
        vertexShader: arcVert,
        fragmentShader: arcFrag,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 }, uOffset: { value: r() }, uColor: { value: new THREE.Color(colors[i % colors.length]) } },
      })
      out.push({ line: new THREE.Line(g, mat), mat, ends: [a, b] })
    }
    return out
  }, [landPts, arcs, radius])

  const atmoMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: atmoVert,
        fragmentShader: atmoFrag,
        transparent: true,
        depthWrite: false,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        uniforms: { uColor: { value: new THREE.Color('#2a7bff') }, uPower: { value: 4.0 }, uIntensity: { value: 0.5 } },
      }),
    [],
  )

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    pointsMat.uniforms.uTime.value = t
    arcData.forEach((a) => (a.mat.uniforms.uTime.value = t))
    if (spin.current) spin.current.rotation.y += dt * 0.06
  })

  return (
    <group>
      <group ref={spin}>
        {/* occluder so the back of the globe is hidden softly */}
        <mesh>
          <sphereGeometry args={[radius * 0.985, 48, 48]} />
          <meshBasicMaterial color="#060a14" />
        </mesh>
        <mesh>
          <sphereGeometry args={[radius * 1.001, 36, 24]} />
          <meshBasicMaterial color="#477BFF" wireframe transparent opacity={0.045} />
        </mesh>
        <points geometry={geo} material={pointsMat} />
        {arcData.map((a, i) => (
          <primitive key={i} object={a.line} />
        ))}
        {arcData.flatMap((a, i) =>
          a.ends.map((p, j) => (
            <mesh key={`${i}-${j}`} position={p} onUpdate={(m) => m.lookAt(0, 0, 0)}>
              <ringGeometry args={[0.018, 0.034, 20]} />
              <meshBasicMaterial color="#7CF3FF" transparent opacity={0.9} side={THREE.DoubleSide} />
            </mesh>
          )),
        )}
      </group>
      {atmosphere && (
        <mesh scale={1.1}>
          <sphereGeometry args={[radius, 48, 48]} />
          <primitive object={atmoMat} attach="material" />
        </mesh>
      )}
    </group>
  )
}
