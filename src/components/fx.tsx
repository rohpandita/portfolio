import { useEffect, useRef, useState, type ReactNode, type PointerEvent as RPointerEvent } from 'react'
import { motion, useInView, useSpring, animate } from 'framer-motion'
import { Link } from 'react-router-dom'

const GLYPHS = '!<>-_\\/[]{}—=+*^?#01ABCDEF$%&'

/** Text that "decrypts" from random glyphs on mount and on hover. */
export function Scramble({ text, className = '', as: Tag = 'span' }: { text: string; className?: string; as?: 'span' | 'h1' | 'h2' | 'h3' }) {
  const [out, setOut] = useState(text)
  const raf = useRef(0)
  const run = () => {
    cancelAnimationFrame(raf.current)
    let frame = 0
    const total = 26
    const step = () => {
      frame++
      const progress = frame / total
      setOut(
        text
          .split('')
          .map((c, i) => (c === ' ' ? ' ' : i / text.length < progress ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(''),
      )
      if (frame < total) raf.current = requestAnimationFrame(step)
    }
    step()
  }
  useEffect(() => {
    run()
    return () => cancelAnimationFrame(raf.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text])
  return (
    <Tag className={className} onMouseEnter={run} data-hover>
      {out}
    </Tag>
  )
}

/** Cycles through words with a typing and deleting animation. */
export function Typewriter({ words, className = '' }: { words: string[]; className?: string }) {
  const [i, setI] = useState(0)
  const [len, setLen] = useState(0)
  const [del, setDel] = useState(false)
  useEffect(() => {
    const word = words[i % words.length]
    const done = !del && len === word.length
    const empty = del && len === 0
    const id = setTimeout(
      () => {
        if (done) setDel(true)
        else if (empty) {
          setDel(false)
          setI((v) => v + 1)
        } else setLen((v) => v + (del ? -1 : 1))
      },
      done ? 1600 : del ? 35 : 70,
    )
    return () => clearTimeout(id)
  }, [len, del, i, words])
  return (
    <span className={className}>
      {words[i % words.length].slice(0, len)}
      <span className="ml-0.5 inline-block h-[1em] w-[0.55em] translate-y-[0.15em] bg-cyan-300 animate-blink" />
    </span>
  )
}

/** A card that tilts in 3D toward the pointer with a moving glare and spotlight. */
export function TiltCard({ children, className = '', max = 12 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const rx = useSpring(0, { stiffness: 200, damping: 18 })
  const ry = useSpring(0, { stiffness: 200, damping: 18 })
  const [glare, setGlare] = useState({ x: 50, y: 50, o: 0 })
  const onMove = (e: RPointerEvent) => {
    const r = ref.current!.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * max * 2)
    rx.set(-(py - 0.5) * max * 2)
    setGlare({ x: px * 100, y: py * 100, o: 1 })
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
    setGlare((g) => ({ ...g, o: 0 }))
  }
  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={`group relative [transform-style:preserve-3d] ${className}`}
      data-hover
    >
      {children}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: glare.o,
          background: `radial-gradient(420px circle at ${glare.x}% ${glare.y}%, rgba(34,211,238,0.16), rgba(168,85,247,0.08) 40%, transparent 60%)`,
        }}
      />
    </motion.div>
  )
}

/** Wrapper that pulls its child toward the pointer. */
export function Magnetic({ children, strength = 0.35, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(0, { stiffness: 250, damping: 15 })
  const y = useSpring(0, { stiffness: 250, damping: 15 })
  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className={`inline-block ${className}`}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

/** Number that counts up when scrolled into view. */
export function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.8, ease: 'easeOut', onUpdate: (n) => setV(Math.round(n)) })
    return () => c.stop()
  }, [inView, to])
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  )
}

/** A neon button with a sweeping shine and hover lift. */
export function NeonButton({
  children,
  href,
  to,
  onClick,
  download,
  variant = 'primary',
  type = 'button',
  disabled,
  className = '',
  external,
}: {
  children: ReactNode
  href?: string
  to?: string
  onClick?: () => void
  download?: boolean | string
  variant?: 'primary' | 'ghost'
  type?: 'button' | 'submit'
  disabled?: boolean
  className?: string
  external?: boolean
}) {
  const cls = `group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl px-6 py-3 font-mono text-sm font-semibold uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 disabled:opacity-50 disabled:pointer-events-none ${
    variant === 'primary'
      ? 'bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white shadow-[0_0_25px_-5px_rgba(34,211,238,0.7)] hover:shadow-[0_0_45px_-5px_rgba(217,70,239,0.9)]'
      : 'border border-cyan-400/40 bg-cyan-400/5 text-cyan-200 hover:border-fuchsia-400/70 hover:bg-fuchsia-500/10 hover:text-white hover:shadow-[0_0_30px_-8px_rgba(217,70,239,0.8)]'
  } ${className}`
  const inner = (
    <>
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full" />
      <span className="relative flex items-center gap-2">{children}</span>
    </>
  )
  if (to)
    return (
      <Magnetic>
        <Link to={to} className={cls}>
          {inner}
        </Link>
      </Magnetic>
    )
  if (href)
    return (
      <Magnetic>
        <a href={href} download={download} className={cls} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
          {inner}
        </a>
      </Magnetic>
    )
  return (
    <Magnetic>
      <button type={type} onClick={onClick} disabled={disabled} className={cls}>
        {inner}
      </button>
    </Magnetic>
  )
}

/** Thin gradient bar at the top showing scroll progress. */
export function ScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - innerHeight
      setP(h > 0 ? scrollY / h : 0)
    }
    on()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => {
      removeEventListener('scroll', on)
      removeEventListener('resize', on)
    }
  }, [])
  return <div className="fixed left-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-lime-300 shadow-[0_0_12px_#22d3ee]" style={{ width: `${p * 100}%` }} />
}

/** Burst of neon sparks wherever the user clicks. */
export function ClickSparks() {
  const [sparks, setSparks] = useState<{ id: number; x: number; y: number }[]>([])
  useEffect(() => {
    let id = 0
    const on = (e: PointerEvent) => {
      const s = { id: id++, x: e.clientX, y: e.clientY }
      setSparks((v) => [...v, s])
      setTimeout(() => setSparks((v) => v.filter((x) => x.id !== s.id)), 700)
    }
    addEventListener('pointerdown', on)
    return () => removeEventListener('pointerdown', on)
  }, [])
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9997]">
      {sparks.map((s) => (
        <div key={s.id} className="absolute" style={{ left: s.x, top: s.y }}>
          <span className="absolute -left-5 -top-5 h-10 w-10 rounded-full border border-cyan-300 animate-pulse-ring" />
          {Array.from({ length: 10 }).map((_, i) => {
            const a = (i / 10) * Math.PI * 2
            return (
              <motion.span
                key={i}
                className={`absolute h-1 w-1 rounded-full ${i % 2 ? 'bg-fuchsia-400' : 'bg-cyan-300'}`}
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{ x: Math.cos(a) * 38, y: Math.sin(a) * 38, opacity: 0, scale: 0.3 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}

/** Corner HUD with FPS, local time and uptime. */
export function Hud() {
  const [fps, setFps] = useState(60)
  const [now, setNow] = useState(new Date())
  const start = useRef(Date.now())
  useEffect(() => {
    let frames = 0
    let last = performance.now()
    let raf = 0
    const loop = (t: number) => {
      frames++
      if (t - last >= 1000) {
        setFps(frames)
        frames = 0
        last = t
        setNow(new Date())
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])
  const up = Math.floor((now.getTime() - start.current) / 1000)
  return (
    <div className="pointer-events-none fixed right-4 top-[7.5rem] z-40 hidden flex-col gap-1 rounded-lg border border-cyan-400/20 bg-black/40 px-3 py-2 font-mono text-[10px] text-cyan-200/70 backdrop-blur-md xl:flex">
      <span className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-lime-400 shadow-[0_0_6px_#a3e635]" /> SYS ONLINE
      </span>
      <span>FPS {fps.toString().padStart(3, ' ')}</span>
      <span>TIME {now.toLocaleTimeString([], { hour12: false })}</span>
      <span>UPTIME {String(Math.floor(up / 60)).padStart(2, '0')}:{String(up % 60).padStart(2, '0')}</span>
      <span className="text-fuchsia-300/70">CTRL+K ▸ TERMINAL</span>
    </div>
  )
}

/** Section heading with a terminal-style index. */
export function SectionTitle({ index, title, sub }: { index: string; title: string; sub?: string }) {
  return (
    <div className="mb-10">
      <div className="mb-2 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-cyan-300/80">
        <span className="text-fuchsia-400">{index}</span>
        <span className="h-px w-12 bg-gradient-to-r from-cyan-400 to-transparent" />
        {sub}
      </div>
      <Scramble as="h2" text={title} className="font-display text-4xl font-bold tracking-tight text-white md:text-5xl" />
    </div>
  )
}

export const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] as const },
}
