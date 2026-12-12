import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION, EXPERIENCE, PAPER, PROFILE, SKILLS } from '../data'
import { NeonButton, Scramble, SectionTitle, TiltCard, fadeUp } from '../components/fx'
import { ArrowIcon, DownloadIcon } from '../components/Icons'

const TOC = [
  { id: 'experience', label: 'Work Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills & Expertise' },
  { id: 'research', label: 'Research Paper' },
  { id: 'certs', label: 'Certifications' },
]

function useActiveSection() {
  const [active, setActive] = useState('experience')
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    TOC.forEach((t) => {
      const el = document.getElementById(t.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])
  return active
}

function ExperienceCard({ e, i }: { e: (typeof EXPERIENCE)[number]; i: number }) {
  const [open, setOpen] = useState(i < 2)
  return (
    <motion.div {...fadeUp} className="relative pl-10 md:pl-14">
      {/* timeline node */}
      <span className="absolute left-[3px] top-7 grid h-5 w-5 place-items-center md:left-[11px]">
        <span className="absolute h-5 w-5 rounded-full bg-cyan-400/40 animate-pulse-ring" />
        <span className="h-3 w-3 rounded-full border-2 border-cyan-300 bg-void shadow-[0_0_12px_#22d3ee]" />
      </span>
      <TiltCard max={4} className="rounded-2xl">
        <div className="glass overflow-hidden rounded-2xl transition-all duration-300 group-hover:border-cyan-400/40">
          <button onClick={() => setOpen((v) => !v)} className="flex w-full flex-wrap items-start justify-between gap-3 p-6 text-left">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-fuchsia-300">{e.period}</div>
              <h3 className="mt-1 font-display text-2xl font-bold text-white">{e.role}</h3>
              <div className="mt-1 text-sm text-cyan-200">
                {e.company} <span className="text-slate-500">· {e.place}</span>
              </div>
            </div>
            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/15 font-mono text-lg text-cyan-300 transition-all duration-300 ${open ? 'rotate-45 border-fuchsia-400 text-fuchsia-300' : ''}`}>+</span>
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} className="overflow-hidden">
                <ul className="space-y-2.5 px-6 pb-4">
                  {e.points.map((p, k) => (
                    <motion.li key={k} initial={{ x: -10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: k * 0.05 }} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                      <span className="mt-1 font-mono text-xs text-lime-400">▹</span>
                      {p}
                    </motion.li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 px-6 pb-6">
                  {e.tags.map((t) => (
                    <span key={t} className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan-200 transition hover:scale-105 hover:border-fuchsia-400 hover:text-fuchsia-200">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </TiltCard>
    </motion.div>
  )
}

function SkillMatrix() {
  const [sel, setSel] = useState(0)
  const max = Math.max(...SKILLS.map((s) => s.items.length))
  const g = SKILLS[sel]
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="glass space-y-1 rounded-2xl p-3">
        {SKILLS.map((s, i) => (
          <button key={s.title} onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} className={`relative w-full overflow-hidden rounded-xl px-4 py-3 text-left transition-all duration-300 ${sel === i ? 'bg-white/10' : 'hover:bg-white/5'}`}>
            {sel === i && <motion.span layoutId="skill-sel" className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-cyan-400 to-fuchsia-500" />}
            <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest">
              <span className={sel === i ? 'text-white' : 'text-slate-400'}>
                <span className="mr-2 text-cyan-300">{s.icon}</span>
                {s.title}
              </span>
              <span className="text-slate-500">{s.items.length}</span>
            </div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/5">
              <motion.div initial={{ width: 0 }} whileInView={{ width: `${(s.items.length / max) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.2, delay: i * 0.08 }} className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500" />
            </div>
          </button>
        ))}
      </div>
      <div className="glass relative overflow-hidden rounded-2xl p-6">
        <div className="pointer-events-none absolute -right-10 -top-10 font-mono text-[10rem] leading-none text-white/[0.03]">{g.icon}</div>
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.3em] text-fuchsia-300">module loaded</div>
        <Scramble as="h3" text={g.title} className="block font-display text-3xl font-bold text-white" />
        <AnimatePresence mode="wait">
          <motion.div key={sel} className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3" initial="h" animate="s" exit="h" variants={{ s: { transition: { staggerChildren: 0.035 } } }}>
            {g.items.map((s) => (
              <motion.div
                key={s}
                variants={{ h: { opacity: 0, y: 12, scale: 0.9 }, s: { opacity: 1, y: 0, scale: 1 } }}
                className="group/s relative overflow-hidden rounded-xl border border-white/10 bg-black/30 px-3 py-3 font-mono text-xs text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:text-white hover:shadow-[0_0_20px_-6px_#22d3ee]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cyan-400/15 to-transparent transition-transform duration-700 group-hover/s:translate-x-full" />
                <span className="relative">
                  <span className="mr-1.5 text-lime-400">✓</span>
                  {s}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default function Resume() {
  const active = useActiveSection()
  return (
    <div className="mx-auto max-w-7xl px-5 md:px-8">
      {/* Hero */}
      <section className="py-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="glass relative overflow-hidden rounded-3xl p-8 md:p-12">
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-fuchsia-600/20 blur-3xl" />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.35em] text-cyan-300">// curriculum vitae</div>
              <h1 className="glitch mt-2 font-display text-5xl font-bold text-white md:text-6xl" data-text="Resume">
                Resume
              </h1>
              <p className="mt-3 max-w-xl text-slate-300">Full Stack Developer · M.S. Cyber Security · AI & ML. A security-first engineer who ships end to end.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <NeonButton href={PROFILE.resumePdf} download="Rohit_Pandita_Resume.pdf">
                <DownloadIcon /> Download PDF
              </NeonButton>
              <NeonButton href={PROFILE.resumePdf} external variant="ghost">
                View full screen <ArrowIcon />
              </NeonButton>
            </div>
          </div>
        </motion.div>
      </section>

      <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
        {/* sticky table of contents */}
        <aside className="hidden lg:block">
          <nav className="sticky top-36 space-y-1 font-mono text-xs">
            <div className="mb-3 uppercase tracking-[0.3em] text-slate-500">index</div>
            {TOC.map((t, i) => (
              <a key={t.id} href={`#${t.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(t.id)?.scrollIntoView({ behavior: 'smooth' }) }} className={`group flex items-center gap-3 rounded-lg px-3 py-2 uppercase tracking-widest transition-all ${active === t.id ? 'bg-cyan-400/10 text-cyan-200' : 'text-slate-500 hover:text-slate-200'}`}>
                <span className={`h-px transition-all duration-300 ${active === t.id ? 'w-8 bg-cyan-300' : 'w-4 bg-slate-600 group-hover:w-6'}`} />
                <span className="text-fuchsia-400/70">0{i + 1}</span> {t.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 space-y-24 pb-10">
          <section id="experience" className="scroll-mt-36">
            <SectionTitle index="01" sub="career log" title="Work Experience" />
            <div className="relative space-y-8">
              <div className="absolute bottom-0 left-[12px] top-2 w-px bg-gradient-to-b from-cyan-400 via-fuchsia-500 to-transparent md:left-[20px]" />
              {EXPERIENCE.map((e, i) => (
                <ExperienceCard key={e.company} e={e} i={i} />
              ))}
            </div>
          </section>

          <section id="education" className="scroll-mt-36">
            <SectionTitle index="02" sub="academic records" title="Education" />
            <div className="grid gap-6 md:grid-cols-2">
              {EDUCATION.map((ed, i) => (
                <motion.div key={ed.degree} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.1 }}>
                  <TiltCard className="h-full rounded-2xl">
                    <div className="glass relative h-full overflow-hidden rounded-2xl p-6 transition group-hover:border-fuchsia-400/40">
                      <div className="absolute right-4 top-4 font-mono text-5xl text-white/5">🎓</div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-cyan-300">{ed.period}</div>
                      <h3 className="mt-2 font-display text-xl font-bold text-white">{ed.degree}</h3>
                      <p className="mt-1 text-sm text-slate-300">{ed.school}</p>
                      <p className="text-xs text-slate-500">{ed.place}</p>
                      <div className="mt-5 inline-flex rounded-lg border border-lime-400/40 bg-lime-400/10 px-3 py-1.5 font-mono text-sm font-bold text-lime-200">{ed.score}</div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </section>

          <section id="skills" className="scroll-mt-36">
            <SectionTitle index="03" sub="hover a module" title="Skills & Expertise" />
            <SkillMatrix />
          </section>

          <section id="research" className="scroll-mt-36">
            <SectionTitle index="04" sub="publication" title="Research Paper" />
            <motion.a {...fadeUp} href={PAPER.url} target="_blank" rel="noreferrer" className="block">
              <TiltCard max={6} className="rounded-3xl">
                <div className="relative overflow-hidden rounded-3xl border border-fuchsia-400/30 bg-gradient-to-br from-fuchsia-950/60 via-indigo-950/60 to-cyan-950/60 p-8 backdrop-blur-xl transition-all duration-500 group-hover:border-cyan-300/60 group-hover:shadow-[0_0_60px_-15px_#a855f7] md:p-10">
                  {/* pixel grid: degraded → restored */}
                  <div className="pointer-events-none absolute right-6 top-6 hidden grid-cols-8 gap-1 opacity-60 md:grid">
                    {Array.from({ length: 64 }).map((_, k) => (
                      <span key={k} className="h-3 w-3 rounded-[2px] bg-cyan-300 transition-all duration-700 group-hover:bg-fuchsia-300" style={{ opacity: 0.15 + ((k * 37) % 10) / 14, transitionDelay: `${(k % 8) * 40}ms` }} />
                    ))}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-fuchsia-300">{PAPER.venue}</div>
                  <h3 className="mt-3 max-w-3xl font-display text-2xl font-bold leading-snug text-white md:text-3xl">“{PAPER.title}”</h3>
                  <p className="mt-2 font-mono text-xs text-slate-400">{PAPER.authors}</p>
                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300">{PAPER.summary}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {['CNN', 'U-Net', 'Denoising', 'Super-resolution', 'Computer Vision'].map((t) => (
                      <span key={t} className="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-300">{t}</span>
                    ))}
                  </div>
                  <div className="mt-8 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-fuchsia-500 to-cyan-500 px-5 py-3 font-mono text-xs font-bold uppercase tracking-widest text-white shadow-[0_0_30px_-6px_#d946ef] transition-transform duration-300 group-hover:scale-105">
                    Read the paper <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>
              </TiltCard>
            </motion.a>
          </section>

          <section id="certs" className="scroll-mt-36">
            <SectionTitle index="05" sub="verified credentials" title="Certifications & Wins" />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {CERTIFICATIONS.map((c, i) => (
                <motion.div key={c} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.06 }} data-hover className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-400/5 hover:shadow-[0_0_30px_-12px_#22d3ee]">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 font-mono text-lg text-white transition-transform duration-500 group-hover:rotate-[360deg]">⛨</span>
                  <span className="text-sm font-medium text-slate-200">{c}</span>
                </motion.div>
              ))}
              {ACHIEVEMENTS.map((a, i) => (
                <motion.div key={a} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.06 }} data-hover className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-fuchsia-400/50 hover:bg-fuchsia-400/5 hover:shadow-[0_0_30px_-12px_#d946ef]">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-fuchsia-400 to-purple-600 font-mono text-lg text-white transition-transform duration-500 group-hover:scale-125">★</span>
                  <span className="text-sm font-medium text-slate-200">{a}</span>
                </motion.div>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle index="06" sub="the original document" title="Resume Preview" />
            <motion.div {...fadeUp} className="glass overflow-hidden rounded-3xl p-2">
              <div className="flex items-center gap-2 px-4 py-2 font-mono text-[11px] text-slate-400">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-lime-400" />
                <span className="ml-2">Rohit_Pandita_Resume.pdf</span>
              </div>
              <iframe title="Resume PDF" src={`${PROFILE.resumePdf}#view=FitH`} className="h-[80vh] w-full rounded-2xl bg-white" />
            </motion.div>
          </section>
        </div>
      </div>
    </div>
  )
}
