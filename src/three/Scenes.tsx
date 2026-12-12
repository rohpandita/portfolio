import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars } from '@react-three/drei'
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

/* CONTACT: undulating signal waves with a floating torus knot */
function Waves() {
  const ref = useRef<THREE.Points>(null)
  const geo = useMemo(() => new THREE.PlaneGeometry(40, 40, 110, 110), [])
  const base = useMemo(() => Float32Array.from(geo.getAttribute('position').array), [geo])
  useFrame((s) => {
    const t = s.clock.elapsedTime
    const attr = geo.getAttribute('position') as THREE.BufferAttribute
    const arr = attr.array as Float32Array
    const mx = s.pointer.x * 10
    const my = s.pointer.y * 10
    for (let i = 0; i < arr.length; i += 3) {
      const x = base[i]
      const y = base[i + 1]
      const d = Math.hypot(x - mx, y - my)
      arr[i + 2] = Math.sin(x * 0.35 + t) * 0.5 + Math.cos(y * 0.3 + t * 0.8) * 0.5 + Math.sin(d * 0.8 - t * 3) * Math.max(0, 1.4 - d * 0.1)
    }
    attr.needsUpdate = true
  })
  return (
    <points ref={ref} geometry={geo} rotation={[-Math.PI / 2.4, 0, 0]} position={[0, -3, -4]}>
      <pointsMaterial size={0.05} color="#f472b6" transparent opacity={0.8} />
    </points>
  )
}
function Knot() {
  const m = useRef<THREE.Mesh>(null)
  useFrame((_, d) => {
    if (!m.current) return
    m.current.rotation.x += d * 0.2
    m.current.rotation.y += d * 0.3
  })
  return (
    <Float speed={2} floatIntensity={1.5}>
      <mesh ref={m} position={[6.5, -2.6, -4]}>
        <torusKnotGeometry args={[1, 0.3, 140, 16]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.35} />
      </mesh>
    </Float>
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
            <Waves />
            <Knot />
          </>
        )}
      </Canvas>
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${TINT[kind]}`} />
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      <div className="scanlines pointer-events-none absolute inset-0 opacity-60" />
    </div>
  )
}
