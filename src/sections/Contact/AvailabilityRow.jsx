import { useState } from 'react'
import { motion } from 'framer-motion'
import { EASE_EXPO } from '../../lib/easing'

/* ─────────────────────── AvailabilityRow ─────────────────── */
export default function AvailabilityRow({ s, i, reduced }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, x: -14 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.09 + 0.2, ease: EASE_EXPO }}
      whileHover={reduced ? {} : { x: 4 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex items-center justify-between p-3 rounded-xl border
                 transition-all duration-300 cursor-default"
      style={{
        background:   hovered ? 'rgb(var(--fg)/calc(0.04*var(--fk)))' : 'rgb(var(--fg)/calc(0.02*var(--fk)))',
        backdropFilter: 'blur(12px)',
        borderColor:  hovered ? 'rgb(var(--fg)/calc(0.10*var(--fk)))' : 'rgb(var(--fg)/calc(0.05*var(--fk)))',
      }}
    >
      <div className="flex items-center gap-2.5">
        <motion.div
          animate={{ scale: hovered && !reduced ? 1.3 : 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 14 }}
          className={`w-1.5 h-1.5 rounded-full ${s.dot} flex-shrink-0`}
        />
        <span className="text-gray-300 text-sm font-medium">{s.day}</span>
        <span className="text-gray-600 text-xs">• {s.time}</span>
      </div>
      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${s.cls}`}>
        {s.status}
      </span>
    </motion.div>
  );
}
