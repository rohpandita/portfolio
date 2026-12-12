import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Line, Stars } from '@react-three/drei'
import * as THREE from 'three'

export type SceneKind = 'home' | 'resume' | 'projects' | 'contact'

/** Moves the camera gently toward the pointer for a parallax feel. */
function Parallax({ strength = 1.2 }: { strength?: number }) {
  useFrame((s) => {
    s.camera.position.x += (s.pointer.x * strength - s.camera.position.x) * 0.04
    s.camera.position.y += (s.pointer.y * strength - s.camera.position.y) * 0.04
    s.camera.lookAt(0, 0, 0)
  })
  return null
}

/* HOME: a large constellation of stars joined by lines, spread across the whole background */
function NeuralNet() {
  const group = useRef<THREE.Group>(null)
  const { points, lines } = useMemo(() => {
    const n = 260
    const pts: THREE.Vector3[] = []
    for (let i = 0; i < n; i++)
      pts.push(new THREE.Vector3((Math.random() - 0.5) * 30, (Math.random() - 0.5) * 18, -2 - Math.random() * 10))
    const seg: number[] = []
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++) if (pts[i].distanceTo(pts[j]) < 2.7) seg.push(...pts[i].toArray(), ...pts[j].toArray())
    const pg = new THREE.BufferGeometry().setFromPoints(pts)
    const lg = new THREE.BufferGeometry()
    lg.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3))
    return { points: pg, lines: lg }
  }, [])
  useFrame((s) => {
    if (!group.current) return
    const t = s.clock.elapsedTime
    group.current.rotation.z = Math.sin(t * 0.05) * 0.08
    group.current.rotation.y = Math.sin(t * 0.07) * 0.12
    group.current.position.y = Math.sin(t * 0.2) * 0.3
  })
  return (
    <group ref={group}>
      <points geometry={points}>
        <pointsMaterial size={0.16} color="#67e8f9" transparent opacity={0.95} sizeAttenuation />
      </points>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color="#a855f7" transparent opacity={0.38} />
      </lineSegments>
    </group>
  )
}

/* RESUME: a rotating double helix of data */
function Helix() {
  const g = useRef<THREE.Group>(null)
  const { a, b, rungs } = useMemo(() => {
    const A: number[] = []
    const B: number[] = []
    const R: number[] = []
    for (let i = 0; i < 220; i++) {
      const t = i * 0.16
      const y = (i - 110) * 0.07
      const p1 = [Math.cos(t) * 1.4, y, Math.sin(t) * 1.4]
      const p2 = [Math.cos(t + Math.PI) * 1.4, y, Math.sin(t + Math.PI) * 1.4]
      A.push(...p1)
      B.push(...p2)
      if (i % 4 === 0) R.push(...p1, ...p2)
    }
    const mk = (arr: number[]) => {
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3))
      return geo
    }
    return { a: mk(A), b: mk(B), rungs: mk(R) }
  }, [])
  useFrame((s, d) => {
    if (!g.current) return
    g.current.rotation.y += d * 0.35
    g.current.position.y = Math.sin(s.clock.elapsedTime * 0.4) * 0.4
  })
  return (
    <group ref={g} position={[3.6, 0, -1]} rotation={[0, 0, 0.35]}>
      <points geometry={a}>
        <pointsMaterial size={0.08} color="#22d3ee" />
      </points>
      <points geometry={b}>
        <pointsMaterial size={0.08} color="#e879f9" />
      </points>
      <lineSegments geometry={rungs}>
        <lineBasicMaterial color="#a3e635" transparent opacity={0.35} />
      </lineSegments>
    </group>
  )
}
function Floor() {
  return <gridHelper args={[60, 60, '#22d3ee', '#1e293b']} position={[0, -4, 0]} />
}

/* PROJECTS: hyperspace warp tunnel */
function Warp() {
  const ref = useRef<THREE.LineSegments>(null)
  const count = 700
  const { geo, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 6)
    const sp = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      const r = 1.5 + Math.random() * 8
      const a = Math.random() * Math.PI * 2
      const x = Math.cos(a) * r
      const y = Math.sin(a) * r
      const z = -Math.random() * 80
      pos.set([x, y, z, x, y, z - 1], i * 6)
      sp[i] = 0.2 + Math.random() * 0.6
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return { geo: g, speeds: sp }
  }, [])
  useFrame((s) => {
    const attr = geo.getAttribute('position') as THREE.BufferAttribute
    const arr = attr.array as Float32Array
    const boost = 1 + Math.abs(s.pointer.y) * 2
    for (let i = 0; i < count; i++) {
      const v = speeds[i] * boost
      arr[i * 6 + 2] += v
      arr[i * 6 + 5] = arr[i * 6 + 2] - v * 6
      if (arr[i * 6 + 2] > 6) {
        arr[i * 6 + 2] = -80
        arr[i * 6 + 5] = -81
      }
    }
    attr.needsUpdate = true
    if (ref.current) ref.current.rotation.z += 0.0015
  })
  return (
    <lineSegments ref={ref} geometry={geo}>
      <lineBasicMaterial color="#93c5fd" transparent opacity={0.65} />
    </lineSegments>
  )
}

/* CONTACT: a dotted globe with data arcs flying between cities, pulsing landing rings and orbiting satellites */
const R = 2.6

function fibonacciSphere(n: number, r: number) {
  const pos = new Float32Array(n * 3)
  const col = new Float32Array(n * 3)
  const c1 = new THREE.Color('#22d3ee')
  const c2 = new THREE.Color('#e879f9')
  const tmp = new THREE.Color()
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const rad = Math.sqrt(1 - y * y)
    const th = golden * i
    pos.set([Math.cos(th) * rad * r, y * r, Math.sin(th) * rad * r], i * 3)
    tmp.copy(c1).lerp(c2, (y + 1) / 2)
    col.set([tmp.r, tmp.g, tmp.b], i * 3)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  g.setAttribute('color', new THREE.BufferAttribute(col, 3))
  return g
}

const atmosphereMat = new THREE.ShaderMaterial({
  transparent: true,
  side: THREE.BackSide,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
  uniforms: { uColor: { value: new THREE.Color('#38bdf8') } },
  vertexShader: `varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `uniform vec3 uColor; varying vec3 vN; void main(){ float i = pow(0.72 - dot(vN, vec3(0,0,1.0)), 3.0); gl_FragColor = vec4(uColor, 1.0) * i; }`,
})

type Arc = { pts: THREE.Vector3[]; head: THREE.BufferGeometry; curve: THREE.QuadraticBezierCurve3; speed: number; offset: number; end: THREE.Vector3; color: string }
const SEG = 80

function makeArcs(count: number): Arc[] {
  const arcs: Arc[] = []
  const palette = ['#22d3ee', '#e879f9', '#a3e635', '#f472b6', '#60a5fa']
  for (let i = 0; i < count; i++) {
    const a = new THREE.Vector3().randomDirection().multiplyScalar(R)
    const b = new THREE.Vector3().randomDirection().multiplyScalar(R)
    const dist = a.distanceTo(b)
    const mid = a.clone().add(b).normalize().multiplyScalar(R + 0.35 + dist * 0.35)
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b)
    const pts = curve.getPoints(SEG)
    const head = new THREE.BufferGeometry().setFromPoints(pts)
    arcs.push({ pts, head, curve, speed: 0.18 + Math.random() * 0.25, offset: Math.random(), end: b, color: palette[i % palette.length] })
  }
  return arcs
}

function Pulse({ at, color, delay }: { at: THREE.Vector3; color: string; delay: number }) {
  const m = useRef<THREE.Mesh>(null)
  const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), at.clone().normalize()), [at])
  useFrame((s) => {
    if (!m.current) return
    const t = (s.clock.elapsedTime * 0.6 + delay) % 1
    m.current.scale.setScalar(0.2 + t * 1.6)
    ;(m.current.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.9
  })
  return (
    <mesh ref={m} position={at.clone().multiplyScalar(1.005)} quaternion={q}>
      <ringGeometry args={[0.08, 0.11, 32]} />
      <meshBasicMaterial color={color} transparent side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  )
}

function Satellite({ radius, tilt, speed, color }: { radius: number; tilt: [number, number, number]; speed: number; color: string }) {
  const sat = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    if (!sat.current) return
    const t = s.clock.elapsedTime * speed
    sat.current.position.set(Math.cos(t) * radius, 0, Math.sin(t) * radius)
  })
  return (
    <group rotation={tilt}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.006, 8, 180]} />
        <meshBasicMaterial color={color} transparent opacity={0.35} />
      </mesh>
      <mesh ref={sat}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  )
}

function Globe() {
  const group = useRef<THREE.Group>(null)
  const packets = useRef<(THREE.Group | null)[]>([])
  // Sit beside the text on wide screens; center it (and push it back) on narrow ones.
  const aspect = useThree((s) => s.viewport.aspect)
  const pos: [number, number, number] = aspect < 1 ? [0, 0.6, -5] : [-3.6, 0.3, -2.5]
  const dots = useMemo(() => fibonacciSphere(2600, R), [])
  const arcs = useMemo(() => makeArcs(16), [])
  useFrame((s, d) => {
    if (group.current) {
      group.current.rotation.y += d * 0.12
      group.current.rotation.x += (s.pointer.y * 0.35 - group.current.rotation.x) * 0.03
      group.current.rotation.z += (-s.pointer.x * 0.15 - group.current.rotation.z) * 0.03
    }
    const t = s.clock.elapsedTime
    arcs.forEach((a, i) => {
      // A bright packet slides along each arc; the arc fades in behind it.
      const p = (t * a.speed + a.offset) % 1.4
      const len = 18
      const start = Math.max(0, Math.min(SEG, Math.floor(p * SEG) - len))
      const end = Math.min(SEG + 1, Math.floor(p * SEG))
      a.head.setDrawRange(start, Math.max(0, end - start))
      const pk = packets.current[i]
      if (pk) {
        pk.visible = p <= 1
        if (p <= 1) pk.position.copy(a.curve.getPoint(p))
      }
    })
  })
  return (
    <group ref={group} position={pos} rotation={[0.35, 0, 0.12]}>
      {/* solid dark core so back-side dots read as depth */}
      <mesh>
        <sphereGeometry args={[R * 0.985, 64, 64]} />
        <meshBasicMaterial color="#07051a" transparent opacity={0.7} />
      </mesh>
      <points geometry={dots}>
        <pointsMaterial size={0.045} vertexColors transparent opacity={0.95} sizeAttenuation depthWrite={false} />
      </points>
      <mesh scale={1.22} material={atmosphereMat}>
        <sphereGeometry args={[R, 64, 64]} />
      </mesh>
      {arcs.map((a, i) => (
        <group key={i}>
          <Line points={a.pts} color={a.color} lineWidth={2.2} transparent opacity={0.6} />
          <line>
            <primitive object={a.head} attach="geometry" />
            <lineBasicMaterial color={a.color} transparent opacity={1} blending={THREE.AdditiveBlending} />
          </line>
          <group ref={(el) => { packets.current[i] = el }}>
            <mesh>
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.13, 16, 16]} />
              <meshBasicMaterial color={a.color} transparent opacity={0.35} blending={THREE.AdditiveBlending} depthWrite={false} />
            </mesh>
          </group>
          <Pulse at={a.end} color={a.color} delay={i * 0.13} />
        </group>
      ))}
      <Satellite radius={R * 1.45} tilt={[0.4, 0, 0.3]} speed={0.5} color="#22d3ee" />
      <Satellite radius={R * 1.7} tilt={[-0.6, 0, -0.2]} speed={-0.35} color="#e879f9" />
      <Satellite radius={R * 1.3} tilt={[1.2, 0, 0.5]} speed={0.7} color="#a3e635" />
    </group>
  )
}

const TINT: Record<SceneKind, string> = {
  home: 'from-void/30 via-void/40 to-void',
  resume: 'from-indigo-950/40 via-void/60 to-void',
  projects: 'from-blue-950/30 via-void/50 to-void',
  contact: 'from-fuchsia-950/30 via-void/50 to-void',
}

export default function SceneBackground({ kind }: { kind: SceneKind }) {
  const bg = { home: '#05060f', resume: '#060716', projects: '#03040b', contact: '#0a0512' }[kind]
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 7], fov: 60 }} dpr={[1, 1.75]} gl={{ antialias: true, powerPreference: 'high-performance' }}>
        <color attach="background" args={[bg]} />
        <fog attach="fog" args={[bg, 8, kind === 'projects' ? 60 : 30]} />
        <Parallax strength={kind === 'projects' ? 0.6 : 1.2} />
        {kind === 'home' && (
          <>
            <Stars radius={60} depth={40} count={4000} factor={5} fade speed={1} />
            <NeuralNet />
          </>
        )}
        {kind === 'resume' && (
          <>
            <Stars radius={60} depth={30} count={1200} factor={2} fade speed={0.5} />
            <Helix />
            <Floor />
          </>
        )}
        {kind === 'projects' && <Warp />}
        {kind === 'contact' && (
          <>
            <Stars radius={60} depth={40} count={3000} factor={4} fade speed={0.8} />
            <Globe />
          </>
        )}
      </Canvas>
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${TINT[kind]}`} />
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      <div className="scanlines pointer-events-none absolute inset-0 opacity-60" />
    </div>
  )
}
