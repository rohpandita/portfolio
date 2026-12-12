import { useEffect, useRef } from 'react'

/**
 * Five followers float beside the real cursor, each with its own shape, offset
 * and lag, plus a neon particle trail drawn on a canvas.
 */
type Follower = { el: HTMLDivElement | null; x: number; y: number; ease: number; ox: number; oy: number }

export default function Cursor() {
  const refs = useRef<(HTMLDivElement | null)[]>([])
  const coordRef = useRef<HTMLSpanElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    let hovering = false
    let down = false
    const followers: Follower[] = [
      { el: refs.current[0], x: mouse.x, y: mouse.y, ease: 0.22, ox: 0, oy: 0 }, // ring
      { el: refs.current[1], x: mouse.x, y: mouse.y, ease: 0.12, ox: 30, oy: -26 }, // crosshair
      { el: refs.current[2], x: mouse.x, y: mouse.y, ease: 0.08, ox: -30, oy: 28 }, // hexagon
      { el: refs.current[3], x: mouse.x, y: mouse.y, ease: 0.06, ox: 34, oy: 30 }, // </> tag
      { el: refs.current[4], x: mouse.x, y: mouse.y, ease: 0.045, ox: 46, oy: -4 }, // coords
    ]
    const orbit = refs.current[5]

    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const resize = () => {
      canvas.width = window.innerWidth * devicePixelRatio
      canvas.height = window.innerHeight * devicePixelRatio
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)
    }
    resize()
    const particles: { x: number; y: number; vx: number; vy: number; life: number; hue: number }[] = []

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      const t = e.target as HTMLElement | null
      hovering = !!t?.closest('a, button, input, textarea, [data-hover]')
      for (let i = 0; i < 2; i++)
        particles.push({ x: mouse.x, y: mouse.y, vx: (Math.random() - 0.5) * 1.2, vy: (Math.random() - 0.5) * 1.2, life: 1, hue: Math.random() > 0.5 ? 188 : 280 })
    }
    const onDown = () => (down = true)
    const onUp = () => (down = false)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('resize', resize)

    let raf = 0
    let t = 0
    const tick = () => {
      t += 0.05
      followers.forEach((f, i) => {
        f.x += (mouse.x + f.ox - f.x) * f.ease
        f.y += (mouse.y + f.oy - f.y) * f.ease
        if (!f.el) return
        let scale = 1
        if (i === 0) scale = hovering ? 1.9 : down ? 0.6 : 1
        const rot = i === 2 ? t * 40 : i === 1 ? (hovering ? 45 : 0) : 0
        f.el.style.transform = `translate3d(${f.x}px, ${f.y}px, 0) translate(-50%, -50%) scale(${scale}) rotate(${rot}deg)`
        if (i === 0) f.el.style.borderColor = hovering ? 'rgb(240 171 252)' : 'rgb(34 211 238)'
      })
      if (orbit) {
        const r = hovering ? 34 : 22
        orbit.style.transform = `translate3d(${mouse.x + Math.cos(t) * r}px, ${mouse.y + Math.sin(t) * r}px, 0) translate(-50%, -50%)`
      }
      if (coordRef.current) coordRef.current.textContent = `${Math.round(mouse.x).toString(16).padStart(3, '0')}:${Math.round(mouse.y).toString(16).padStart(3, '0')}`

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.life -= 0.025
        if (p.life <= 0) {
          particles.splice(i, 1)
          continue
        }
        ctx.fillStyle = `hsla(${p.hue}, 95%, 65%, ${p.life * 0.7})`
        ctx.fillRect(p.x, p.y, 2.2 * p.life, 2.2 * p.life)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const base = 'pointer-events-none fixed left-0 top-0 z-[9999] will-change-transform'
  return (
    <div aria-hidden className="hidden [@media(pointer:fine)]:block">
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[9998] h-full w-full" />
      {/* 1: ring */}
      <div ref={(el) => { refs.current[0] = el }} className={`${base} h-9 w-9 rounded-full border-2 border-cyan-400 mix-blend-screen shadow-[0_0_18px_rgba(34,211,238,0.6)] transition-[border-color] duration-200`} />
      {/* 2: crosshair */}
      <div ref={(el) => { refs.current[1] = el }} className={`${base} h-4 w-4`}>
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-fuchsia-400" />
        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-fuchsia-400" />
      </div>
      {/* 3: hexagon */}
      <div ref={(el) => { refs.current[2] = el }} className={base}>
        <svg width="18" height="18" viewBox="0 0 24 24" className="drop-shadow-[0_0_6px_#a3e635]">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="none" stroke="#a3e635" strokeWidth="1.6" />
        </svg>
      </div>
      {/* 4: code tag */}
      <div ref={(el) => { refs.current[3] = el }} className={`${base} font-mono text-[10px] font-bold text-cyan-300/90`}>
        {'</>'}
      </div>
      {/* 5: hex coordinates */}
      <div ref={(el) => { refs.current[4] = el }} className={`${base} rounded border border-cyan-400/30 bg-black/60 px-1 font-mono text-[9px] text-cyan-200/80`}>
        0x<span ref={coordRef}>000:000</span>
      </div>
      {/* orbiting satellite */}
      <div ref={(el) => { refs.current[5] = el }} className={`${base} h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_#fcd34d]`} />
    </div>
  )
}
