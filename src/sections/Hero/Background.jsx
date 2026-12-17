import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import useVisible from '../../hooks/useVisible'

/* ═══════════════════════════════════════════════
   CURSOR GLOW — GPU only
═══════════════════════════════════════════════ */
export function CursorGlow() {
  // Halo qui suit la souris : inutile (et coûteux : flou de 88 px) sur écran tactile
  const [hasMouse] = useState(() => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 75, damping: 22 })
  const sy = useSpring(my, { stiffness: 75, damping: 22 })

  useEffect(() => {
    if (!hasMouse) return
    const fn = e => { mx.set(e.clientX); my.set(e.clientY) }
    window.addEventListener('mousemove', fn, { passive: true })
    return () => window.removeEventListener('mousemove', fn)
  }, [mx, my, hasMouse])

  if (!hasMouse) return null

  return (
    <motion.div
      aria-hidden
      style={{
        x: sx, y: sy,
        translateX: '-50%', translateY: '-50%',
        position: 'fixed', top: 0, left: 0,
        zIndex: 0, pointerEvents: 'none',
        width: '520px', height: '520px',
        borderRadius: '50%',
        filter: 'blur(88px)',
        background: 'radial-gradient(circle,rgba(99,102,241,.07),rgba(139,92,246,.04),transparent 70%)',
        willChange: 'transform',
      }}
    />
  )
}

/* ═══════════════════════════════════════════════
   GRID — cohérent GlobalBackground dot-grid
═══════════════════════════════════════════════ */
export function HeroGrid() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {/* dot grid identique GlobalBackground */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle,rgba(148,163,184,.042) 1px,transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      {/* diagonal subtle */}
      <div
        className="absolute inset-0 opacity-[0.018]"
        style={{
          backgroundImage: `
            linear-gradient(45deg,  #6366f1 .5px, transparent .5px),
            linear-gradient(-45deg, #8b5cf6 .5px, transparent .5px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  )
}

/* ═══════════════════════════════════════════════
   AMBIENT ORBS — palette GlobalBackground
═══════════════════════════════════════════════ */
export function HeroOrbs({ reduced }) {
  const orbs = [
    { style: { top: '-12%', left: '-10%', width: 520, height: 520 }, colors: '#1e40af,#6d28d9', dur: 20, dx: 70, dy: 50 },
    { style: { bottom: '-12%', right: '-10%', width: 440, height: 440 }, colors: '#7c3aed,#0e7490', dur: 26, dx: -65, dy: -55 },
    { style: { top: '38%', left: '38%', width: 260, height: 260 }, colors: '#0891b2,#1e40af', dur: 16, dx: 35, dy: -35 },
  ]
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
      {orbs.map((o, i) => (
        <motion.div
          key={i}
          animate={reduced ? {} : {
            x: [0, o.dx, 0], y: [0, o.dy, 0], scale: [1, 1.12, 1],
          }}
          transition={{ duration: o.dur, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
          className="absolute rounded-full"
          style={{
            ...o.style,
            opacity: .065,
            filter: 'blur(80px)',
            background: `linear-gradient(135deg,${o.colors})`,
            willChange: 'transform',
          }}
        />
      ))}
    </div>
  )
}

/* ═══════════════════════════════════════════════
   SCAN LINE — cohérent GlobalBackground
═══════════════════════════════════════════════ */
export function ScanLine({ reduced }) {
  if (reduced) return null
  return (
    <div
      aria-hidden
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 1 }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0, right: 0,
          height: '120px',
          background: 'linear-gradient(to bottom,transparent,rgba(99,102,241,.018),transparent)',
          animation: 'h-scan 6s linear infinite',
          willChange: 'transform',
        }}
      />
    </div>
  )
}

/* ═══════════════════════════════════════════════
   PARTICLES — DOM-based, throttled
═══════════════════════════════════════════════ */
export function Particles({ reduced }) {
  const ref = useRef(null)
  const cnt = useRef(0)
  const inView = useVisible(ref, '0px')                       // aucune particule quand le Hero est hors écran
  const [compact] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches)
  const max = compact ? 14 : 30                               // moins d'éléments animés sur mobile

  const spawn = useCallback(() => {
    if (!ref.current || cnt.current > max) return
    const el  = document.createElement('div')
    const sz  = Math.random() * 2.5 + 1.2
    const dur = Math.random() * 4500 + 2800
    const colors = ['59,130,246', '139,92,246', '6,182,212', '99,102,241']
    const hue = colors[Math.floor(Math.random() * colors.length)]
    Object.assign(el.style, {
      position: 'absolute',
      width: `${sz}px`, height: `${sz}px`,
      borderRadius: '50%',
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      background: `rgba(${hue},.72)`,
      boxShadow: `0 0 ${sz * 3}px rgba(${hue},.55)`,
      opacity: '0',
      pointerEvents: 'none',
      willChange: 'transform, opacity',
    })
    const anim = el.animate([
      { opacity: 0, transform: 'translateY(0) scale(0)' },
      { opacity: 1, transform: `translateY(${-(Math.random()*70+35)}px) scale(1)`, offset: .38 },
      { opacity: 0, transform: `translateY(${-(Math.random()*160+90)}px) scale(.35)` },
    ], { duration: dur, easing: 'cubic-bezier(.4,0,.2,1)' })
    ref.current.appendChild(el)
    cnt.current++
    anim.onfinish = () => { el.remove(); cnt.current-- }
  }, [max])

  useEffect(() => {
    if (reduced || !inView) return
    const id = setInterval(spawn, compact ? 240 : 110)
    return () => clearInterval(id)
  }, [reduced, inView, compact, spawn])

  return <div ref={ref} aria-hidden className="absolute inset-0 pointer-events-none z-0"/>
}
