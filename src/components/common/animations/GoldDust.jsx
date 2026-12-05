import { useEffect, useRef } from 'react'

const COLORS = ['230,199,122', '246,236,210', '201,164,76']

// Floating gold dust inside a spotlight beam, drawn on a <canvas>.
// `originX` (0–1) is where the beam is horizontally, or a function (width, height) => 0–1
// when the beam moves with the layout. Particles drift upward and twinkle.
// Pauses when off-screen and renders nothing for users who prefer reduced motion.
function GoldDust({ originX = 0.5, spread = 0.18, count = 70, className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    let frame = 0
    let running = true
    let particles = []
    let beamX = 0

    const spawn = (anywhere = false) => {
      const y = anywhere ? Math.random() * height : height + 10
      const beamWidth = width * spread * (0.4 + (y / height) * 0.9) // beam widens toward the floor
      return {
        x: beamX + (Math.random() - 0.5) * beamWidth * 2,
        y,
        r: Math.random() * 1.6 + 0.4,
        vy: -(Math.random() * 0.25 + 0.08),
        sway: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.01 + 0.004,
        twinkle: Math.random() * Math.PI * 2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      beamX = width * (typeof originX === 'function' ? originX(width, height) : originX)
      particles = Array.from({ length: count }, () => spawn(true))
    }

    const draw = () => {
      if (!running) return
      ctx.clearRect(0, 0, width, height)
      for (const p of particles) {
        p.y += p.vy
        p.sway += p.swaySpeed
        p.twinkle += 0.03
        p.x += Math.sin(p.sway) * 0.15
        if (p.y < -10) Object.assign(p, spawn())

        const fadeTop = Math.min(1, p.y / (height * 0.25))
        const alpha = (0.35 + Math.sin(p.twinkle) * 0.3) * fadeTop
        ctx.beginPath()
        ctx.fillStyle = `rgba(${p.color},${Math.max(alpha, 0)})`
        ctx.shadowColor = `rgba(${p.color},0.8)`
        ctx.shadowBlur = p.r * 4
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
      frame = requestAnimationFrame(draw)
    }

    const observer = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (running) frame = requestAnimationFrame(draw)
    })

    resize()
    observer.observe(canvas)
    window.addEventListener('resize', resize)
    return () => {
      running = false
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [originX, spread, count])

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none ${className}`} />
}

export default GoldDust
