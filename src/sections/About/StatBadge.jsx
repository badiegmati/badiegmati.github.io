import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { EASE_BACK, EASE_EXPO } from '../../lib/easing'

/* ── StatBadge ── */
export default function StatBadge({ value, label, gradient, gradientRaw, delay = 0, reduced }) {
  const [hovered, setHovered] = useState(false)
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28, scale: 0.88, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.7, ease: EASE_BACK, filter: { delay, duration: 0.7, ease: EASE_EXPO } }}
      whileHover={reduced ? {} : { y: -6, scale: 1.03 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative p-5 rounded-[22px] text-center border border-white/[0.06]
                 cursor-default overflow-hidden"
      style={{
        background: 'linear-gradient(145deg,rgb(var(--s-1)/0.95) 0%,rgb(var(--s-2)/0.98) 100%)',
        backdropFilter: 'blur(24px)',
        boxShadow: '0 20px 60px rgb(var(--sh)/calc(0.5*var(--sk)))',
      }}
    >
      <motion.div
        initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}}
        transition={{ delay: delay + 0.3, duration: 0.9, ease: EASE_EXPO }}
        style={{ originX: 0.5 }}
        className={`absolute top-0 left-4 right-4 h-px rounded-full bg-gradient-to-r ${gradient}`}
      />

      <div
        className="absolute -top-6 -right-6 w-24 h-24 rounded-full blur-2xl pointer-events-none transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg,${gradientRaw})`,
          opacity: hovered ? 0.15 : 0.05,
        }}
      />

      <div className={`text-2xl font-black bg-gradient-to-r ${gradient} bg-clip-text text-transparent mb-1.5`}>
        {value}
      </div>
      <div className="text-gray-500 text-[11px] font-semibold uppercase tracking-[0.18em]">
        {label}
      </div>

      {/* Shimmer bar — pattern identique Skills StatCard bottom bar */}
      <div
        className="ab-shimmer-bar h-px mx-auto mt-3 rounded-full"
        style={{
          width: hovered ? '60%' : '28%',
          opacity: hovered ? 1 : 0.4,
          background: `linear-gradient(90deg,${gradientRaw})`,
        }}
      />
    </motion.div>
  )
}
