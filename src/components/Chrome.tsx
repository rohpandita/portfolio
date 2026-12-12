import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { PROFILE } from '../data'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons'

const NAV = [
  { to: '/', label: 'Home', code: '00' },
  { to: '/resume', label: 'Resume', code: '01' },
  { to: '/projects', label: 'Projects', code: '02' },
  { to: '/contact', label: 'Contact', code: '03' },
]

/** Scrolling credit banner pinned above the header. */
export function Banner() {
  const msg = ['⚡ This website is made by Rohit Pandita', '◆ Designed & engineered from scratch', '⟨/⟩ React · TypeScript · Three.js · Tailwind', '✦ Press Ctrl + K for the terminal']
  const row = [...msg, ...msg]
  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-8 overflow-hidden border-b border-fuchsia-500/30 bg-gradient-to-r from-fuchsia-950/90 via-indigo-950/90 to-cyan-950/90 backdrop-blur">
      <div className="flex h-full w-max animate-marquee items-center hover:[animation-play-state:paused]">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((m, i) => (
              <span key={i} className={`px-8 font-mono text-[11px] uppercase tracking-[0.25em] ${m.includes('Rohit Pandita') ? 'font-bold text-white drop-shadow-[0_0_8px_rgba(240,171,252,0.9)]' : 'text-cyan-200/70'}`}>
                {m}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Header({ onTerminal }: { onTerminal: () => void }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const loc = useLocation()
  useEffect(() => {
    setOpen(false)
  }, [loc.pathname])
  useEffect(() => {
    const on = () => setScrolled(scrollY > 20)
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-8 z-50 transition-all duration-500 ${scrolled ? 'py-2' : 'py-4'}`}>
      <div className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 md:px-6 ${scrolled ? 'glass mx-3 md:mx-auto' : ''}`}>
        <NavLink to="/" className="group flex items-center gap-3" data-hover>
          <span className="relative grid h-10 w-10 place-items-center rounded-xl border border-cyan-400/50 bg-black/60 font-mono text-sm font-extrabold text-cyan-300 shadow-[0_0_20px_-4px_#22d3ee] transition-all duration-500 group-hover:rotate-[360deg] group-hover:border-fuchsia-400 group-hover:text-fuchsia-300">
            RP
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-lime-400 shadow-[0_0_8px_#a3e635]" />
          </span>
          <span className="hidden font-mono text-sm leading-tight sm:block">
            <span className="block font-bold text-white">rohit.pandita</span>
            <span className="block text-[10px] uppercase tracking-[0.3em] text-cyan-300/70">~/portfolio</span>
          </span>
        </NavLink>

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-black/40 p-1 backdrop-blur-md md:flex">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end className="relative rounded-full px-5 py-2 font-mono text-xs uppercase tracking-widest">
              {({ isActive }) => (
                <>
                  {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/80 to-fuchsia-600/80 shadow-[0_0_20px_-2px_rgba(34,211,238,0.7)]" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                  <span className={`relative transition-colors ${isActive ? 'text-white' : 'text-slate-400 hover:text-cyan-200'}`}>
                    <span className="mr-1 text-[9px] opacity-60">{n.code}</span>
                    {n.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={onTerminal} className="hidden items-center gap-2 rounded-lg border border-white/10 bg-black/40 px-3 py-2 font-mono text-[11px] text-slate-400 transition hover:border-cyan-400/60 hover:text-cyan-200 hover:shadow-[0_0_20px_-6px_#22d3ee] lg:flex">
            <span className="text-lime-400">❯_</span> terminal
            <kbd className="rounded border border-white/15 px-1.5 text-[9px]">Ctrl K</kbd>
          </button>
          <button onClick={() => setOpen((v) => !v)} aria-label="Menu" className="grid h-10 w-10 place-items-center rounded-lg border border-cyan-400/40 md:hidden">
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-0.5 w-5 bg-cyan-300 transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-cyan-300 transition-all ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-cyan-300 transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="glass mx-3 mt-2 flex flex-col rounded-2xl p-2 md:hidden">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end className={({ isActive }) => `rounded-xl px-4 py-3 font-mono text-sm uppercase tracking-widest ${isActive ? 'bg-cyan-500/20 text-white' : 'text-slate-300'}`}>
                <span className="mr-2 text-fuchsia-400">{n.code}</span>
                {n.label}
              </NavLink>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

/** Fixed footer: email on the far left, LinkedIn and GitHub on the right. */
export function Footer() {
  const [copied, setCopied] = useState(false)
  const social = 'group relative grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:scale-110'
  return (
    <footer className="fixed inset-x-0 bottom-0 z-50 border-t border-cyan-400/20 bg-black/70 backdrop-blur-xl">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
      <div className="flex h-14 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          <a href={`mailto:${PROFILE.email}`} className="group flex items-center gap-2 font-mono text-xs text-slate-300 transition hover:text-cyan-200 sm:text-sm">
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 transition group-hover:shadow-[0_0_16px_-2px_#22d3ee]">
              <MailIcon />
            </span>
            <span className="relative">
              {PROFILE.email}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-cyan-300 transition-all duration-300 group-hover:w-full" />
            </span>
          </a>
          <button
            onClick={() => {
              navigator.clipboard?.writeText(PROFILE.email)
              setCopied(true)
              setTimeout(() => setCopied(false), 1500)
            }}
            className="hidden rounded-md border border-white/10 px-2 py-1 font-mono text-[10px] uppercase text-slate-400 transition hover:border-lime-400/60 hover:text-lime-300 sm:block"
          >
            {copied ? '✓ copied' : 'copy'}
          </button>
        </div>
        <p className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500 lg:block">
          © {new Date().getFullYear()} Rohit Pandita · built with <span className="text-cyan-300">React</span> + <span className="text-fuchsia-300">Three.js</span>
        </p>
        <div className="flex items-center gap-2">
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={`${social} hover:border-sky-400 hover:bg-sky-500/20 hover:text-sky-300 hover:shadow-[0_0_20px_-2px_#0ea5e9]`}>
            <LinkedInIcon />
            <Tip>LinkedIn</Tip>
          </a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={`${social} hover:border-fuchsia-400 hover:bg-fuchsia-500/20 hover:text-white hover:shadow-[0_0_20px_-2px_#d946ef]`}>
            <GitHubIcon />
            <Tip>GitHub</Tip>
          </a>
        </div>
      </div>
    </footer>
  )
}

function Tip({ children }: { children: string }) {
  return (
    <span className="pointer-events-none absolute -top-9 right-0 whitespace-nowrap rounded-md border border-cyan-400/30 bg-black/90 px-2 py-1 font-mono text-[10px] text-cyan-200 opacity-0 transition-all duration-200 group-hover:-top-10 group-hover:opacity-100">
      {children}
    </span>
  )
}
