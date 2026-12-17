import { useEffect, useRef } from 'react'

/* ═══════════════════════════════════════════════════════
   CANVAS — DPR-aware, responsive, zero lag
═══════════════════════════════════════════════════════ */
export default function ParticleCanvas({ reduced }) {
  const ref = useRef(null)

  useEffect(() => {
    if (reduced) return
    const canvas = ref.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', {
      alpha:          true,
      desynchronized: true,
    })

    /* DPR-aware sizing */
    const dpr  = Math.min(window.devicePixelRatio || 1, 2)
    const W    = window.innerWidth
    const H    = window.innerHeight
    canvas.width  = W * dpr
    canvas.height = H * dpr
    canvas.style.width  = W + 'px'
    canvas.style.height = H + 'px'
    ctx.scale(dpr, dpr)

    /* Fewer particles on mobile */
    const isMobile = W < 768
    const N        = isMobile ? 18 : 32
    const MAX_D    = isMobile ? 90  : 120

    const palette = ['#3b82f6','#8b5cf6','#06b6d4','#6366f1','#a855f7']
    const pts     = Array.from({ length: N }, () => ({
      x:  Math.random() * W,
      y:  Math.random() * H,
      vx: (Math.random() - .5) * (isMobile ? .25 : .4),
      vy: (Math.random() - .5) * (isMobile ? .25 : .4),
      r:  Math.random() * 1.6 + .5,
      c:  palette[Math.floor(Math.random() * palette.length)],
      a:  Math.random() * .55 + .2,
      ph: Math.random() * Math.PI * 2,
      ps: Math.random() * .02  + .008,
    }))

    let raf  = null
    let last = 0
    const FPS = isMobile ? 30 : 60
    const FT  = 1000 / FPS

    const draw = (ts) => {
      raf = requestAnimationFrame(draw)
      if (ts - last < FT) return
      last = ts

      ctx.clearRect(0, 0, W, H)

      /* Particles */
      pts.forEach(p => {
        p.x  += p.vx; p.y += p.vy; p.ph += p.ps
        if (p.x < 0)  p.x = W
        if (p.x > W)  p.x = 0
        if (p.y < 0)  p.y = H
        if (p.y > H)  p.y = 0
        const pulse = .5 + .5 * Math.sin(p.ph)
        const alpha = Math.round(p.a * pulse * 255)
          .toString(16).padStart(2,'0')

        /* glow */
        const g = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*5)
        g.addColorStop(0, p.c + alpha)
        g.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2)
        ctx.fill()

        /* core */
        ctx.fillStyle = p.c + 'dd'
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      })

      /* Connections */
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = pts[i].x - pts[j].x
          const dy = pts[i].y - pts[j].y
          const d  = Math.sqrt(dx*dx + dy*dy)
          if (d > MAX_D) continue
          const t  = 1 - d / MAX_D
          const gr = ctx.createLinearGradient(
            pts[i].x, pts[i].y, pts[j].x, pts[j].y
          )
          const a0 = Math.round(t*t*.3*255).toString(16).padStart(2,'0')
          gr.addColorStop(0, pts[i].c + a0)
          gr.addColorStop(1, pts[j].c + a0)
          ctx.strokeStyle = gr
          ctx.lineWidth   = t * .9
          ctx.beginPath()
          ctx.moveTo(pts[i].x, pts[i].y)
          ctx.lineTo(pts[j].x, pts[j].y)
          ctx.stroke()
        }
      }
    }

    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [reduced])

  if (reduced) return null
  return (
    <canvas
      ref={ref}
      className="absolute inset-0 pointer-events-none ld-gpu"
      style={{ opacity: .2 }}
      aria-hidden="true"
    />
  )
}
