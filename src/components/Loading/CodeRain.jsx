import { useMemo } from 'react'

/* ═══════════════════════════════════════════════════════
   CODE RAIN — responsive, throttled
═══════════════════════════════════════════════════════ */
export default function CodeRain({ reduced }) {
  const drops = useMemo(() => {
    const chars = ['0','1','<','>','{','}','λ','∞','→','⚡','//','AI']
    const count = typeof window !== 'undefined' && window.innerWidth < 640
      ? 6 : 12
    return Array.from({ length: count }, (_, i) => ({
      id:    i,
      char:  chars[i % chars.length],
      left:  `${(i / count) * 94 + 3}%`,
      delay: `${(i * .32) % 3.4}s`,
      dur:   `${2 + (i % 4) * .6}s`,
      color: ['#3b82f6','#8b5cf6','#06b6d4','#6366f1'][i % 4],
      size:  8 + (i % 3) * 2,
    }))
  }, [])

  if (reduced) return null
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none ld-gpu"
      style={{ opacity: .15 }}
      aria-hidden="true"
    >
      {drops.map(d => (
        <span
          key={d.id}
          className="absolute font-mono font-black select-none"
          style={{
            left:       d.left,
            top:        0,
            color:      d.color,
            fontSize:   d.size,
            textShadow: `0 0 8px ${d.color}`,
            animation:  `ld-rain ${d.dur} ${d.delay} linear infinite`,
            willChange: 'transform, opacity',
          }}
          aria-hidden="true"
        >
          {d.char}
        </span>
      ))}
    </div>
  )
}
