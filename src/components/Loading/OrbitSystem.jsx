import { useMemo } from 'react'
import CenterIcon from './CenterIcon'

/* ═══════════════════════════════════════════════════════
   ORBIT RING — GPU only
═══════════════════════════════════════════════════════ */
export function OrbitRing({ radius, duration, dotCount, color, clockwise, reduced }) {
  const dots = useMemo(() =>
    Array.from({ length: dotCount }, (_, i) => ({
      angle:   (i / dotCount) * 360,
      opacity: .3 + (i / dotCount) * .7,
      size:    (.65 + (i / dotCount) * .55) * 6,
    }))
  , [dotCount])

  return (
    <div
      className="absolute ld-gpu"
      style={{
        width:     radius * 2,
        height:    radius * 2,
        top:       '50%',
        left:      '50%',
        transform: 'translate(-50%,-50%)',
        animation: reduced
          ? 'none'
          : `${clockwise ? 'ld-cw' : 'ld-ccw'} ${duration}s linear infinite`,
      }}
      aria-hidden="true"
    >
      {dots.map((d, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width:      d.size,
            height:     d.size,
            background: color,
            boxShadow:  `0 0 ${d.size * 1.8}px ${color}`,
            top:        '50%',
            left:       '50%',
            transform:  `rotate(${d.angle}deg) translateX(${radius}px) translateY(-50%)`,
            opacity:    d.opacity,
          }}
        />
      ))}
    </div>
  )
}

/* ═══════════════════════════════════════════════════════
   PULSE RINGS
═══════════════════════════════════════════════════════ */
export function PulseRings({ color, reduced }) {
  if (reduced) return null
  return (
    <>
      {[0, 1, 2].map(i => (
        <div
          key={i}
          className="absolute rounded-full border pointer-events-none ld-gpu"
          style={{
            width:       148,
            height:      148,
            top:         '50%',
            left:        '50%',
            borderColor: color + '50',
            animation:   `ld-ring ${2.6 + i * .65}s ease-out ${i * .85}s infinite`,
          }}
          aria-hidden="true"
        />
      ))}
    </>
  )
}

/* ═══════════════════════════════════════════════════════
   ORBIT SYSTEM — responsive size
═══════════════════════════════════════════════════════ */
export default function OrbitSystem({ cur, step, reduced }) {
  const size = useMemo(() => {
    if (typeof window === 'undefined') return 260
    const w = window.innerWidth
    if (w < 380) return 200
    if (w < 640) return 230
    return 268
  }, [])

  const r1 = Math.round(size * .455)
  const r2 = Math.round(size * .357)
  const r3 = Math.round(size * .26)

  return (
    <div className="relative mb-6 sm:mb-9 flex-shrink-0">
      <div
        className="ld-float relative"
        style={{ width:size, height:size }}
        aria-hidden="true"
      >
        {/* Static outer ring */}
        <div
          className="absolute rounded-full border border-white/[.035]"
          style={{ inset:-6, boxShadow:'0 0 36px rgba(99,102,241,.035)' }}
        />

        <OrbitRing
          radius={r1} duration={18} dotCount={7}
          color="#3b82f6" clockwise={true}  reduced={reduced}
        />
        <OrbitRing
          radius={r2} duration={11} dotCount={5}
          color="#8b5cf6" clockwise={false} reduced={reduced}
        />
        <OrbitRing
          radius={r3} duration={7}  dotCount={4}
          color="#06b6d4" clockwise={true}  reduced={reduced}
        />

        {/* Conic gradients */}
        {!reduced && (
          <>
            <div
              className="absolute rounded-full ld-gpu"
              style={{
                background: 'conic-gradient(from 0deg,'
                  + '#3b82f6,#8b5cf6,#06b6d4,#6366f1,transparent)',
                opacity:    .18,
                filter:     'blur(7px)',
                animation:  'ld-conic 3.5s linear infinite',
                top:'50%', left:'50%',
                width:  `calc(100% - ${size*.18}px)`,
                height: `calc(100% - ${size*.18}px)`,
              }}
            />
            <div
              className="absolute rounded-full ld-gpu"
              style={{
                background: 'conic-gradient(from 180deg,'
                  + '#6366f1,#a855f7,transparent,#06b6d4)',
                opacity:    .11,
                filter:     'blur(5px)',
                animation:  'ld-ccw 5.5s linear infinite',
                top:'50%', left:'50%',
                width:  `calc(100% - ${size*.27}px)`,
                height: `calc(100% - ${size*.27}px)`,
              }}
            />
          </>
        )}

        {/* Dashed ring */}
        <div
          className="absolute rounded-full border border-dashed
                     border-indigo-500/[.16] ld-gpu"
          style={{
            animation: reduced ? 'none' : 'ld-ccw 9s linear infinite',
            top:'50%', left:'50%',
            width:  `calc(100% - ${size*.12}px)`,
            height: `calc(100% - ${size*.12}px)`,
          }}
          aria-hidden="true"
        />

        <PulseRings color={cur.color} reduced={reduced} />
        <CenterIcon step={step} cur={cur} reduced={reduced} />
      </div>
    </div>
  )
}
