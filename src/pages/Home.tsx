import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PROFILE, SKILLS, STATS } from '../data'
import { Counter, NeonButton, Scramble, SectionTitle, TiltCard, Typewriter, fadeUp } from '../components/fx'
import { ArrowIcon, DownloadIcon } from '../components/Icons'

const CHIP: Record<string, string> = {
  cyan: 'hover:border-cyan-400 hover:bg-cyan-400/15 hover:text-cyan-100 hover:shadow-[0_0_18px_-4px_#22d3ee]',
  violet: 'hover:border-violet-400 hover:bg-violet-400/15 hover:text-violet-100 hover:shadow-[0_0_18px_-4px_#8b5cf6]',
  emerald: 'hover:border-emerald-400 hover:bg-emerald-400/15 hover:text-emerald-100 hover:shadow-[0_0_18px_-4px_#10b981]',
  sky: 'hover:border-sky-400 hover:bg-sky-400/15 hover:text-sky-100 hover:shadow-[0_0_18px_-4px_#0ea5e9]',
  rose: 'hover:border-rose-400 hover:bg-rose-400/15 hover:text-rose-100 hover:shadow-[0_0_18px_-4px_#f43f5e]',
  fuchsia: 'hover:border-fuchsia-400 hover:bg-fuchsia-400/15 hover:text-fuchsia-100 hover:shadow-[0_0_18px_-4px_#d946ef]',
  amber: 'hover:border-amber-400 hover:bg-amber-400/15 hover:text-amber-100 hover:shadow-[0_0_18px_-4px_#f59e0b]',
  lime: 'hover:border-lime-400 hover:bg-lime-400/15 hover:text-lime-100 hover:shadow-[0_0_18px_-4px_#84cc16]',
}
const TEXT: Record<string, string> = {
  cyan: 'text-cyan-300', violet: 'text-violet-300', emerald: 'text-emerald-300', sky: 'text-sky-300',
  rose: 'text-rose-300', fuchsia: 'text-fuchsia-300', amber: 'text-amber-300', lime: 'text-lime-300',
}

const SECTIONS = [
  { to: '/resume', code: '01', title: 'Resume', desc: 'Experience, education, skills, certifications and my research paper. Downloadable.', icon: '▤', grad: 'from-cyan-400 to-blue-600' },
  { to: '/projects', code: '02', title: 'Projects', desc: 'Booking platforms, a live RTSP camera viewer, a blogging engine, ML threat detection and a malware sandbox.', icon: '◈', grad: 'from-fuchsia-400 to-purple-600' },
  { to: '/contact', code: '03', title: 'Contact', desc: "Have an idea, role or project? Send a message and let's build something.", icon: '✉', grad: 'from-lime-300 to-emerald-600' },
]

function Portrait() {
  return (
    <TiltCard max={10} className="mx-auto w-[min(80vw,360px)] rounded-[2rem]">
      <div className="relative aspect-[4/5]">
        {/* rotating rings */}
        <div className="absolute -inset-6 rounded-full border border-dashed border-cyan-400/30 animate-spin-slow" />
        <div className="absolute -inset-12 rounded-full border border-fuchsia-500/20 animate-spin-rev" />
        {/* animated gradient border */}
        <div className="absolute -inset-[3px] overflow-hidden rounded-[2.15rem] shadow-[0_0_60px_-10px_rgba(34,211,238,0.6)]">
          <div className="absolute -inset-1/2 bg-[conic-gradient(from_0deg,#22d3ee,#a855f7,#a3e635,#22d3ee)] animate-spin-slow" />
        </div>
        <div className="relative h-full overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-cyan-900/40 to-fuchsia-900/40">
          <img src={PROFILE.photo} alt="Rohit Pandita" className="h-full w-full object-cover object-[50%_35%] transition duration-700 group-hover:scale-105 group-hover:saturate-125" />
          <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent" />
          <div className="absolute inset-0 mix-blend-soft-light bg-gradient-to-br from-cyan-400/40 via-transparent to-fuchsia-500/40" />
          {/* scan beam */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="h-1/3 w-full bg-gradient-to-b from-transparent via-cyan-300/25 to-transparent animate-scan" />
          </div>
          <div className="scanlines absolute inset-0" />
          {/* HUD corners */}
          {['left-3 top-3 border-l-2 border-t-2', 'right-3 top-3 border-r-2 border-t-2', 'left-3 bottom-3 border-l-2 border-b-2', 'right-3 bottom-3 border-r-2 border-b-2'].map((c) => (
            <span key={c} className={`absolute h-6 w-6 border-cyan-300 ${c}`} />
          ))}
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between font-mono text-[10px] uppercase tracking-widest">
            <span className="text-cyan-200">
              ID: RP-0x2A
              <br />
              <span className="text-lime-300">● identity verified</span>
            </span>
            <span className="text-right text-fuchsia-200">
              lvl 99
              <br />
              full stack
            </span>
          </div>
        </div>
        {/* floating badges */}
        <motion.span animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute -left-8 rounded-xl border border-cyan-400/40 bg-black/80 backdrop-blur top-10 rounded-xl px-3 py-2 font-mono text-[11px] text-cyan-200 [transform:translateZ(60px)]">
          ⛨ Security+
        </motion.span>
        <motion.span animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="absolute -right-8 rounded-xl border border-fuchsia-400/40 bg-black/80 backdrop-blur top-1/2 rounded-xl px-3 py-2 font-mono text-[11px] text-fuchsia-200 [transform:translateZ(80px)]">
          ⚛ React · NestJS
        </motion.span>
        <motion.span animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4.5 }} className="absolute -bottom-5 rounded-xl border border-lime-400/40 bg-black/80 backdrop-blur left-6 rounded-xl px-3 py-2 font-mono text-[11px] text-lime-200 [transform:translateZ(50px)]">
          ◉ AI / ML
        </motion.span>
      </div>
    </TiltCard>
  )
}

export default function Home() {
  const [activeGroup, setActiveGroup] = useState<number | null>(null)
  const total = SKILLS.reduce((n, s) => n + s.items.length, 0)
  return (
    <div className="mx-auto max-w-7xl px-5 md:px-8">
      {/* HERO */}
      <section className="grid min-h-[calc(100vh-11rem)] items-center gap-16 py-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <motion.div initial={{ opacity: 0, x: -60, rotate: -4 }} animate={{ opacity: 1, x: 0, rotate: 0 }} transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1] }}>
          <Portrait />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }}>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/10 px-4 py-1.5 font-mono text-xs text-lime-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-400" />
            </span>
            Available for opportunities
          </div>
          <p className="font-mono text-sm text-cyan-300/80">
            <span className="text-fuchsia-400">const</span> engineer <span className="text-fuchsia-400">=</span> {'{'}
          </p>
          <h1 className="glitch my-3 font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl xl:text-7xl" data-text={PROFILE.name}>
            {PROFILE.name}
          </h1>
          <div className="mb-6 font-mono text-xl text-slate-300 sm:text-2xl">
            <span className="text-slate-500">&gt; </span>
            <Typewriter words={PROFILE.roles} className="neon-text font-semibold" />
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-lg">{PROFILE.intro}</p>
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.25em] text-slate-500">⌖ {PROFILE.location}</p>
          <p className="mt-3 font-mono text-sm text-cyan-300/80">{'}'}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <NeonButton href={PROFILE.resumePdf} download="Rohit_Pandita_Resume.pdf">
              <DownloadIcon /> Download CV
            </NeonButton>
            <NeonButton to="/projects" variant="ghost">
              View projects <ArrowIcon />
            </NeonButton>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} data-hover className="group rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-400/5">
                <div className="font-mono text-3xl font-extrabold text-white transition group-hover:text-cyan-200">
                  {s.label.startsWith('CyberSci') ? 'Top ' : ''}
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-[11px] leading-tight text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* SKILLS */}
      <section className="py-16">
        <SectionTitle index="// 00" sub={`${total} technologies loaded`} title="Skills & Arsenal" />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {SKILLS.map((g, gi) => (
            <motion.div key={g.title} {...fadeUp} transition={{ ...fadeUp.transition, delay: gi * 0.06 }}>
              <TiltCard max={8} className="h-full rounded-2xl">
                <div
                  onMouseEnter={() => setActiveGroup(gi)}
                  onMouseLeave={() => setActiveGroup(null)}
                  className={`glass relative h-full overflow-hidden rounded-2xl p-5 transition-all duration-500 ${activeGroup === gi ? 'border-white/25' : ''}`}
                >
                  <div className="pointer-events-none absolute -right-6 -top-6 font-mono text-7xl font-black text-white/[0.04] transition-all duration-500 group-hover:scale-125 group-hover:text-white/[0.08]">{g.icon}</div>
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className={`font-mono text-sm font-bold uppercase tracking-widest ${TEXT[g.color]}`}>
                      <span className="mr-2">{g.icon}</span>
                      {g.title}
                    </h3>
                    <span className="font-mono text-[10px] text-slate-500">[{g.items.length}]</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((s, i) => (
                      <motion.span
                        key={s}
                        initial={{ opacity: 0, scale: 0.6 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.03 }}
                        className={`cursor-default rounded-md border border-white/10 bg-black/30 px-2.5 py-1 text-xs text-slate-300 transition-all duration-200 hover:-translate-y-0.5 ${CHIP[g.color]}`}
                      >
                        {s}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTIONS */}
      <section className="py-16">
        <SectionTitle index="// 01" sub="choose your path" title="Explore the system" />
        <div className="grid gap-6 md:grid-cols-3">
          {SECTIONS.map((s, i) => (
            <motion.div key={s.to} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.12 }}>
              <Link to={s.to} className="block h-full">
                <TiltCard className="h-full rounded-3xl">
                  <div className="glass relative h-full overflow-hidden rounded-3xl p-7 transition-all duration-500 group-hover:border-white/30">
                    <div className={`absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br ${s.grad} opacity-20 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:opacity-40`} />
                    <div className="flex items-center justify-between">
                      <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${s.grad} text-2xl text-white shadow-lg transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110 [transform:translateZ(40px)]`}>{s.icon}</span>
                      <span className="font-mono text-5xl font-black text-white/10 transition group-hover:text-white/20">{s.code}</span>
                    </div>
                    <Scramble as="h3" text={s.title} className="mt-6 block font-display text-3xl font-bold text-white" />
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">{s.desc}</p>
                    <div className="mt-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-300">
                      <span>access</span>
                      <span className="h-px w-8 bg-cyan-300 transition-all duration-500 group-hover:w-20" />
                      <ArrowIcon className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </TiltCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
