import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PROFILE } from '../data'
import { NeonButton, Scramble, TiltCard } from '../components/fx'
import { ArrowIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../components/Icons'

type Status = 'idle' | 'sending' | 'sent' | 'error'
const KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined

function Field({ label, children, filled }: { label: string; children: ReactNode; filled: boolean }) {
  return (
    <label className="group/f relative block">
      <span className={`pointer-events-none absolute left-4 z-10 font-mono uppercase tracking-widest transition-all duration-300 ${filled ? 'top-2 text-[9px] text-fuchsia-300' : 'top-4 text-[11px] text-slate-500 group-focus-within/f:top-2 group-focus-within/f:text-[9px] group-focus-within/f:text-cyan-300'}`}>
        {label}
      </span>
      {children}
      <span className="pointer-events-none absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 bg-gradient-to-r from-cyan-400 to-fuchsia-500 transition-all duration-500 group-focus-within/f:w-full" />
    </label>
  )
}

const input =
  'w-full rounded-xl border border-white/10 bg-black/40 px-4 pb-3 pt-6 text-sm text-white outline-none transition-all duration-300 hover:border-white/25 focus:border-cyan-400/60 focus:bg-cyan-400/[0.04] focus:shadow-[0_0_30px_-10px_#22d3ee]'

export default function Contact({ onSent }: { onSent: () => void }) {
  const [f, setF] = useState({ firstName: '', lastName: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<Status>('idle')
  const [err, setErr] = useState('')
  // Bot traps: hidden fields humans never see, plus a minimum time to fill the form.
  const trapCheck = useRef<HTMLInputElement>(null)
  const trapText = useRef<HTMLInputElement>(null)
  const openedAt = useRef(Date.now())
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((v) => ({ ...v, [k]: e.target.value }))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const looksLikeBot = !!trapCheck.current?.checked || !!trapText.current?.value || Date.now() - openedAt.current < 4000
    if (looksLikeBot) {
      // Pretend it worked so the bot moves on, but send nothing: it never uses up the monthly quota.
      setStatus('sent')
      setF({ firstName: '', lastName: '', email: '', subject: '', message: '' })
      setTimeout(() => setStatus('idle'), 6000)
      return
    }
    if (!KEY) {
      setStatus('error')
      setErr('The contact form is not configured yet. Please email me directly.')
      return
    }
    setStatus('sending')
    try {
      // Sent as form data (not JSON) so the browser makes a simple request with no CORS preflight.
      const body = new FormData()
      body.append('access_key', KEY)
      body.append('subject', `[Portfolio] ${f.subject}`)
      body.append('from_name', `${f.firstName} ${f.lastName}`)
      body.append('name', `${f.firstName} ${f.lastName}`)
      body.append('email', f.email)
      body.append('replyto', f.email)
      body.append('message', f.message)
      body.append('botcheck', '')
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { Accept: 'application/json' }, body })
      const json = await res.json()
      if (!json.success) throw new Error(json.message || 'Failed to send')
      setStatus('sent')
      setF({ firstName: '', lastName: '', email: '', subject: '', message: '' })
      onSent()
      setTimeout(() => setStatus('idle'), 6000)
    } catch (e) {
      setStatus('error')
      setErr(e instanceof Error ? e.message : 'Something went wrong. Please email me directly.')
    }
  }

  const links = [
    { href: `mailto:${PROFILE.email}`, label: 'Email', value: PROFILE.email, icon: <MailIcon className="h-5 w-5" />, c: 'from-cyan-400 to-blue-600', glow: 'hover:shadow-[0_0_40px_-10px_#22d3ee]' },
    { href: PROFILE.linkedin, label: 'LinkedIn', value: 'in/rohpandita', icon: <LinkedInIcon />, c: 'from-sky-400 to-indigo-600', glow: 'hover:shadow-[0_0_40px_-10px_#0ea5e9]', ext: true },
    { href: PROFILE.github, label: 'GitHub', value: '@rohpandita', icon: <GitHubIcon />, c: 'from-fuchsia-400 to-purple-600', glow: 'hover:shadow-[0_0_40px_-10px_#d946ef]', ext: true },
  ]

  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-5 py-12 md:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* note */}
      <motion.section initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
        <div className="font-mono text-xs uppercase tracking-[0.35em] text-cyan-300">// open channel</div>
        <h1 className="glitch mt-3 font-display text-5xl font-bold leading-tight text-white md:text-6xl" data-text="Get in touch">
          Get in touch
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-slate-300">
          Whether it's a full-time role, a freelance build, a security review or just a chat about tech, my inbox is always open. I usually reply within a day.
        </p>
        <div className="mt-10 space-y-4">
          {links.map((l, i) => (
            <motion.a
              key={l.label}
              href={l.href}
              {...(l.ext ? { target: '_blank', rel: 'noreferrer' } : {})}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.12 }}
              className={`group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur transition-all duration-300 hover:translate-x-2 hover:border-white/25 ${l.glow}`}
            >
              <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${l.c} text-white transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110`}>{l.icon}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500">{l.label}</span>
                <span className="block truncate font-mono text-sm text-white">{l.value}</span>
              </span>
              <ArrowIcon className="h-5 w-5 text-slate-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300" />
            </motion.a>
          ))}
        </div>
        <div className="mt-10 rounded-2xl border border-lime-400/20 bg-lime-400/5 p-4 font-mono text-xs text-lime-200/80">
          <span className="text-lime-400">❯</span> status: <span className="text-white">open to Full Stack, Backend & Security roles</span>
          <br />
          <span className="text-lime-400">❯</span> based: <span className="text-white">{PROFILE.location}</span>
        </div>
      </motion.section>

      {/* form */}
      <motion.aside initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
        <TiltCard max={3} className="rounded-3xl">
          <form onSubmit={submit} className="glass relative overflow-hidden rounded-3xl p-6 md:p-8">
            {/* Honeypots: off-screen, skipped by keyboard and screen readers, so only bots fill them. */}
            <div aria-hidden="true" className="absolute -left-[10000px] top-0 h-px w-px overflow-hidden">
              <label>
                Leave this unchecked
                <input ref={trapCheck} type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
              </label>
              <label>
                Website
                <input ref={trapText} type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-fuchsia-600/20 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl" />
            <div className="relative">
              <div className="mb-6 flex items-center justify-between">
                <Scramble as="h2" text="Send a transmission" className="font-display text-2xl font-bold text-white" />
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase text-lime-300">
                  <span className="h-2 w-2 rounded-full bg-lime-400 animate-ping" /> encrypted
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="First name" filled={!!f.firstName}>
                  <input required value={f.firstName} onChange={set('firstName')} className={input} autoComplete="given-name" />
                </Field>
                <Field label="Last name" filled={!!f.lastName}>
                  <input required value={f.lastName} onChange={set('lastName')} className={input} autoComplete="family-name" />
                </Field>
              </div>
              <div className="mt-4 grid gap-4">
                <Field label="Email" filled={!!f.email}>
                  <input required type="email" value={f.email} onChange={set('email')} className={input} autoComplete="email" />
                </Field>
                <Field label="Subject" filled={!!f.subject}>
                  <input required value={f.subject} onChange={set('subject')} className={input} />
                </Field>
                <Field label="Message" filled={!!f.message}>
                  <textarea required rows={6} value={f.message} onChange={set('message')} className={`${input} resize-none`} maxLength={5000} />
                </Field>
                <div className="text-right font-mono text-[10px] text-slate-500">{f.message.length} / 5000</div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <NeonButton type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? (
                    <>
                      <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" /> Transmitting
                    </>
                  ) : (
                    <>
                      Send message <ArrowIcon />
                    </>
                  )}
                </NeonButton>
                <AnimatePresence>
                  {status === 'sent' && (
                    <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="font-mono text-sm text-pink-200">
                      🌸 Message sent. Thank you!
                    </motion.span>
                  )}
                  {status === 'error' && (
                    <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="font-mono text-xs text-rose-300">
                      ✕ {err}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </form>
        </TiltCard>
      </motion.aside>
    </div>
  )
}
