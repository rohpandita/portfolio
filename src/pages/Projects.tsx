import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { PROJECTS, PROFILE } from '../data'
import { NeonButton, SectionTitle, TiltCard } from '../components/fx'
import ProjectArt from '../components/ProjectArt'
import { ArrowIcon, GitHubIcon } from '../components/Icons'

export default function Projects() {
  // Picture side is randomized on each visit.
  const sides = useMemo(() => PROJECTS.map(() => Math.random() > 0.5), [])
  return (
    <div className="mx-auto max-w-7xl px-5 md:px-8">
      <section className="py-12 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <div className="font-mono text-xs uppercase tracking-[0.35em] text-cyan-300">// ls ~/projects --featured</div>
          <h1 className="glitch mx-auto mt-3 w-fit font-display text-5xl font-bold text-white md:text-7xl" data-text="Projects">
            Projects
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">Full-stack platforms, resilient backends, machine learning and security tooling. Each one built, shipped and open on GitHub.</p>
        </motion.div>
      </section>

      <div className="space-y-28 pb-16">
        {PROJECTS.map((p, i) => {
          const artLeft = sides[i]
          return (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
              className="grid items-center gap-10 lg:grid-cols-2"
            >
              {/* picture */}
              <motion.div
                className={artLeft ? 'lg:order-1' : 'lg:order-2'}
                initial={{ opacity: 0, x: artLeft ? -80 : 80, rotate: artLeft ? -3 : 3 }}
                whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.1 }}
              >
                <TiltCard max={10} className="rounded-3xl">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-[#070a14]/90 p-4 backdrop-blur transition-all duration-500 group-hover:border-white/30 group-hover:shadow-[0_0_60px_-20px_#22d3ee]">
                    <div className={`absolute -inset-20 bg-gradient-to-br ${p.accent} opacity-10 blur-3xl transition-opacity duration-500 group-hover:opacity-25`} />
                    <div className="grid-bg absolute inset-0 opacity-50" />
                    <div className="relative mb-2 flex items-center gap-1.5 font-mono text-[10px] text-slate-500">
                      <span className="h-2 w-2 rounded-full bg-rose-500" />
                      <span className="h-2 w-2 rounded-full bg-amber-400" />
                      <span className="h-2 w-2 rounded-full bg-lime-400" />
                      <span className="ml-2">{p.codename.toLowerCase().replace(' ', '-')}.exe</span>
                    </div>
                    <div className="relative h-[calc(100%-1.5rem)] transition-transform duration-700 [transform:translateZ(40px)] group-hover:scale-[1.04]">
                      <ProjectArt id={p.id} />
                    </div>
                  </div>
                </TiltCard>
              </motion.div>

              {/* text */}
              <div className={artLeft ? 'lg:order-2' : 'lg:order-1'}>
                <SectionTitle index={`0${i + 1}`} sub={p.codename} title={p.title} />
                <p className={`-mt-6 mb-5 bg-gradient-to-r ${p.accent} bg-clip-text font-mono text-sm font-semibold text-transparent`}>{p.tagline}</p>
                <p className="leading-relaxed text-slate-300">{p.description}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {p.highlights.map((h) => (
                    <li key={h} data-hover className="flex gap-2 rounded-lg border border-white/5 bg-white/[0.02] p-2.5 text-sm text-slate-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/5">
                      <span className="font-mono text-lime-400">▹</span>
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded-full border border-white/15 bg-black/30 px-3 py-1 font-mono text-[11px] text-slate-300 transition hover:-translate-y-0.5 hover:border-fuchsia-400 hover:text-white">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-4">
                  <NeonButton href={p.repo} external>
                    <GitHubIcon className="h-4 w-4" /> View repository
                  </NeonButton>
                  {p.live && (
                    <NeonButton href={p.live} external variant="ghost">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-75 animate-ping" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-400" />
                      </span>
                      Live demo <ArrowIcon />
                    </NeonButton>
                  )}
                </div>
              </div>
            </motion.article>
          )
        })}
      </div>

      <section className="pb-16 text-center">
        <div className="glass mx-auto max-w-2xl rounded-3xl p-10">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-fuchsia-300">more on github</p>
          <h3 className="mt-2 font-display text-3xl font-bold text-white">There's more in the repo vault</h3>
          <div className="mt-6">
            <NeonButton href={PROFILE.github} external variant="ghost">
              <GitHubIcon className="h-4 w-4" /> github.com/rohpandita
            </NeonButton>
          </div>
        </div>
      </section>
    </div>
  )
}
