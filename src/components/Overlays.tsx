import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { PROFILE, SKILLS } from '../data'

/* ─────────────── Boot sequence ─────────────── */
const BOOT = [
  '[ OK ] Initializing kernel: rohit.os v2.6',
  '[ OK ] Mounting /dev/creativity',
  '[ OK ] Loading modules: react three tailwind framer',
  '[ OK ] Establishing secure TLS handshake',
  '[ OK ] Compiling shaders for WebGL renderer',
  '[ OK ] Decrypting portfolio payload',
  '[ ▸▸ ] Access granted. Welcome.',
]

export function BootScreen({ onDone }: { onDone: () => void }) {
  const [lines, setLines] = useState(0)
  const [pct, setPct] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setLines((l) => Math.min(l + 1, BOOT.length)), 230)
    const p = setInterval(() => setPct((v) => Math.min(v + Math.ceil(Math.random() * 9), 100)), 60)
    const done = setTimeout(onDone, 2200)
    return () => {
      clearInterval(id)
      clearInterval(p)
      clearTimeout(done)
    }
  }, [onDone])
  return (
    <motion.div exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }} transition={{ duration: 0.6 }} className="fixed inset-0 z-[10000] grid place-items-center bg-void" onClick={onDone}>
      <div className="scanlines pointer-events-none absolute inset-0" />
      <div className="w-[min(92vw,560px)] font-mono text-xs text-cyan-200 sm:text-sm">
        <div className="mb-6 text-center">
          <div className="glitch glitching neon-text inline-block text-4xl font-extrabold sm:text-5xl" data-text="ROHIT.OS">
            ROHIT.OS
          </div>
        </div>
        {BOOT.slice(0, lines).map((l, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className={l.includes('▸▸') ? 'text-lime-300' : ''}>
            <span className="text-fuchsia-400">{l.slice(0, 6)}</span>
            {l.slice(6)}
          </motion.div>
        ))}
        <div className="mt-6 h-2 overflow-hidden rounded-full border border-cyan-400/40 bg-black">
          <div className="h-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 shadow-[0_0_12px_#22d3ee] transition-all duration-100" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-2 flex justify-between text-[10px] text-slate-500">
          <span>click to skip</span>
          <span>{pct}%</span>
        </div>
      </div>
    </motion.div>
  )
}

/* ─────────────── Terminal / command palette ─────────────── */
type Line = { kind: 'in' | 'out'; text: string }

export function Terminal({ open, onClose, onMatrix }: { open: boolean; onClose: () => void; onMatrix: () => void }) {
  const nav = useNavigate()
  const [hist, setHist] = useState<Line[]>([
    { kind: 'out', text: "Welcome to rohit.sh. Type 'help' to see commands." },
  ])
  const [val, setVal] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const end = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 50)
  }, [open])
  useEffect(() => {
    end.current?.scrollIntoView({ block: 'end' })
  }, [hist])

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    const out = (text: string) => setHist((h) => [...h, { kind: 'out', text }])
    setHist((h) => [...h, { kind: 'in', text: raw }])
    const go = (path: string, label: string) => {
      out(`→ navigating to ${label}...`)
      setTimeout(() => {
        nav(path)
        onClose()
      }, 350)
    }
    switch (cmd) {
      case 'help':
        out('home · resume · projects · contact · skills · whoami · email · github · linkedin · matrix · clear · exit')
        break
      case 'home': case 'cd ~': return go('/', 'home')
      case 'resume': case 'cd resume': return go('/resume', 'resume')
      case 'projects': case 'ls projects': case 'cd projects': return go('/projects', 'projects')
      case 'contact': case 'cd contact': return go('/contact', 'contact')
      case 'whoami': out(`${PROFILE.name}: ${PROFILE.roles.join(' | ')}`); break
      case 'skills': out(SKILLS.map((s) => `${s.title}: ${s.items.slice(0, 5).join(', ')}…`).join('\n')); break
      case 'email': out(PROFILE.email); window.location.href = `mailto:${PROFILE.email}`; break
      case 'github': out('opening github...'); window.open(PROFILE.github, '_blank'); break
      case 'linkedin': out('opening linkedin...'); window.open(PROFILE.linkedin, '_blank'); break
      case 'matrix': out('wake up, neo...'); onMatrix(); setTimeout(onClose, 400); break
      case 'sudo rm -rf /': out('nice try. permission denied 😏'); break
      case 'clear': setHist([]); break
      case 'exit': onClose(); break
      case '': break
      default: out(`command not found: ${cmd}. try 'help'`)
    }
  }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    run(val)
    setVal('')
  }
  const quick = ['help', 'resume', 'projects', 'contact', 'whoami', 'matrix']
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[9000] grid place-items-start justify-center bg-black/60 pt-[18vh] backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            initial={{ y: -30, scale: 0.95, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -20, scale: 0.97, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-[min(94vw,640px)] overflow-hidden rounded-2xl border border-cyan-400/40 bg-[#070a14]/95 font-mono text-sm shadow-[0_0_80px_-20px_#22d3ee]"
          >
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-2.5">
              <button onClick={onClose} className="h-3 w-3 rounded-full bg-rose-500 hover:brightness-125" aria-label="Close" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-lime-400" />
              <span className="ml-3 text-xs text-slate-400">rohit@portfolio: ~</span>
              <span className="ml-auto text-[10px] text-slate-500">ESC to close</span>
            </div>
            <div className="max-h-72 overflow-y-auto whitespace-pre-wrap px-4 py-3 text-[13px]">
              {hist.map((l, i) => (
                <div key={i} className={l.kind === 'in' ? 'text-white' : 'text-cyan-200/80'}>
                  {l.kind === 'in' && <span className="text-lime-400">❯ </span>}
                  {l.text}
                </div>
              ))}
              <div ref={end} />
            </div>
            <form onSubmit={submit} className="flex items-center gap-2 border-t border-white/10 px-4 py-3">
              <span className="text-lime-400">❯</span>
              <input ref={input} value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => e.key === 'Escape' && onClose()} className="flex-1 bg-transparent text-white caret-cyan-300 outline-none placeholder:text-slate-600" placeholder="type a command..." spellCheck={false} />
            </form>
            <div className="flex flex-wrap gap-2 border-t border-white/5 px-4 py-3">
              {quick.map((q) => (
                <button key={q} onClick={() => run(q)} className="rounded-md border border-cyan-400/20 bg-cyan-400/5 px-2.5 py-1 text-[11px] text-cyan-200 transition hover:-translate-y-0.5 hover:border-fuchsia-400/60 hover:text-white">
                  {q}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ─────────────── Matrix rain (Konami code or `matrix` command) ─────────────── */
export function MatrixRain({ active, onEnd }: { active: boolean; onEnd: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (!active) return
    const c = ref.current!
    const ctx = c.getContext('2d')!
    c.width = innerWidth
    c.height = innerHeight
    const size = 16
    const cols = Math.ceil(c.width / size)
    const drops = Array.from({ length: cols }, () => Math.random() * -50)
    const chars = 'アイウエオカキクケコサシスセソ0123456789ABCDEF<>/{}ROHIT'
    let raf = 0
    const draw = () => {
      ctx.fillStyle = 'rgba(5,6,15,0.08)'
      ctx.fillRect(0, 0, c.width, c.height)
      ctx.font = `${size}px JetBrains Mono, monospace`
      drops.forEach((y, i) => {
        ctx.fillStyle = Math.random() > 0.97 ? '#f0abfc' : '#4ade80'
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * size, y * size)
        drops[i] = y * size > c.height && Math.random() > 0.975 ? 0 : y + 1
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    const t = setTimeout(onEnd, 7000)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(t)
    }
  }, [active, onEnd])
  return (
    <AnimatePresence>
      {active && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[8000]" onClick={onEnd}>
          <canvas ref={ref} className="h-full w-full" />
          <div className="absolute inset-0 grid place-items-center">
            <div className="rounded-xl border border-lime-400/40 bg-black/70 px-6 py-4 text-center font-mono text-lime-300 backdrop-blur">
              <div className="text-xl font-bold">MATRIX MODE ENGAGED</div>
              <div className="text-xs text-lime-200/60">click anywhere to exit</div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ─────────────── Sakura petals ─────────────── */
export function Sakura({ active }: { active: boolean }) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const petals = useMemo(() => Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 2.5,
    dur: 4 + Math.random() * 4,
    size: 10 + Math.random() * 16,
    drift: (Math.random() - 0.5) * 300,
    spin: 360 + Math.random() * 720,
  })), [active])
  return (
    <AnimatePresence>
      {active && (
        <motion.div className="pointer-events-none fixed inset-0 z-[8500] overflow-hidden" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 1 } }}>
          {petals.map((p) => (
            <motion.svg
              key={p.id}
              viewBox="0 0 30 30"
              width={p.size}
              height={p.size}
              className="absolute -top-10 drop-shadow-[0_0_6px_rgba(244,114,182,0.6)]"
              style={{ left: `${p.left}%` }}
              initial={{ y: -40, x: 0, rotate: 0, opacity: 0 }}
              animate={{ y: '110vh', x: p.drift, rotate: p.spin, opacity: [0, 1, 1, 0.8] }}
              transition={{ duration: p.dur, delay: p.delay, ease: 'easeIn' }}
            >
              <path d="M15 2C19 7 25 9 25 16c0 6-5 11-10 12C10 27 5 22 5 16 5 9 11 7 15 2z" fill={p.id % 3 ? '#fbcfe8' : '#f9a8d4'} />
              <path d="M15 6v18" stroke="#f472b6" strokeWidth="0.8" opacity="0.6" />
            </motion.svg>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
