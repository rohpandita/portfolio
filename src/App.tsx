import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Cursor from './components/Cursor'
import { Banner, Footer, Header } from './components/Chrome'
import { BootScreen, MatrixRain, Sakura, Terminal } from './components/Overlays'
import { ClickSparks, Hud, ScrollProgress } from './components/fx'
import Home from './pages/Home'
import Resume from './pages/Resume'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import type { SceneKind } from './three/Scenes'

const SceneBackground = lazy(() => import('./three/Scenes'))
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

function sceneFor(path: string): SceneKind {
  if (path.startsWith('/resume')) return 'resume'
  if (path.startsWith('/projects')) return 'projects'
  if (path.startsWith('/contact')) return 'contact'
  return 'home'
}

function Page({ children }: { children: React.ReactNode }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -24, filter: 'blur(8px)' }}
      transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
      className="relative min-h-screen overflow-x-clip pb-24 pt-36"
    >
      {children}
    </motion.main>
  )
}

export default function App() {
  const loc = useLocation()
  const [booted, setBooted] = useState(() => sessionStorage.getItem('booted') === '1')
  const [term, setTerm] = useState(false)
  const [matrix, setMatrix] = useState(false)
  const [sakura, setSakura] = useState(false)
  const kind = sceneFor(loc.pathname)

  const finishBoot = useCallback(() => {
    sessionStorage.setItem('booted', '1')
    setBooted(true)
  }, [])
  const endMatrix = useCallback(() => setMatrix(false), [])
  const bloom = useCallback(() => {
    setSakura(true)
    setTimeout(() => setSakura(false), 8000)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [loc.pathname])

  useEffect(() => {
    let seq: string[] = []
    const on = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setTerm((v) => !v)
      }
      if (e.key === 'Escape') setTerm(false)
      seq = [...seq, e.key].slice(-KONAMI.length)
      if (seq.join() === KONAMI.join()) setMatrix(true)
    }
    addEventListener('keydown', on)
    return () => removeEventListener('keydown', on)
  }, [])

  useEffect(() => {
    const titles: Record<SceneKind, string> = { home: 'Home', resume: 'Resume', projects: 'Projects', contact: 'Contact' }
    document.title = `${titles[kind]} | Rohit Pandita`
  }, [kind])

  return (
    <>
      <AnimatePresence>{!booted && <BootScreen onDone={finishBoot} />}</AnimatePresence>
      <Suspense fallback={<div className="fixed inset-0 -z-10 bg-void" />}>
        <AnimatePresence mode="wait">
          <motion.div key={kind} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            <SceneBackground kind={kind} />
          </motion.div>
        </AnimatePresence>
      </Suspense>

      <ScrollProgress />
      <Banner />
      <Header onTerminal={() => setTerm(true)} />
      <Hud />

      <AnimatePresence mode="wait">
        <Routes location={loc} key={loc.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/resume" element={<Page><Resume /></Page>} />
          <Route path="/projects" element={<Page><Projects /></Page>} />
          <Route path="/contact" element={<Page><Contact onSent={bloom} /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
      </AnimatePresence>

      <Footer />
      <Terminal open={term} onClose={() => setTerm(false)} onMatrix={() => setMatrix(true)} />
      <MatrixRain active={matrix} onEnd={endMatrix} />
      <Sakura active={sakura} />
      <ClickSparks />
      <Cursor />
    </>
  )
}

function NotFound() {
  return (
    <div className="grid min-h-[60vh] place-items-center text-center font-mono">
      <div>
        <div className="glitch glitching neon-text text-8xl font-black" data-text="404">404</div>
        <p className="mt-4 text-slate-400">segmentation fault: page not found</p>
      </div>
    </div>
  )
}
