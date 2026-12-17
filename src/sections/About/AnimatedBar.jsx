import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { EASE_EXPO } from '../../lib/easing'

/* ── AnimatedBar — shimmer supprimé (classe Tailwind inexistante) ── */
export default function AnimatedBar({ pct, color, delay = 0 }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  return (
    <div ref={ref} className="h-2 rounded-full overflow-hidden"
      style={{ background: 'rgb(var(--fg)/calc(0.06*var(--fk)))' }}>
      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: `${pct}%` } : {}}
        transition={{ duration: 1.1, delay, ease: EASE_EXPO }}
        className={`h-full bg-gradient-to-r ${color} rounded-full`}
      />
    </div>
  )
}
