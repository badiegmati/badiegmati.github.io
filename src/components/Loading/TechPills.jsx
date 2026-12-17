import { motion } from 'framer-motion'
import { TECH_PILLS } from './constants'
import { EASE_BACK, EASE_EXPO } from '../../lib/easing'

/* ═══════════════════════════════════════════════════════
   TECH PILLS — responsive wrap
═══════════════════════════════════════════════════════ */
export default function TechPills({ reduced }) {
  return (
    <motion.div
      initial={{ opacity:0, y:12 }}
      animate={{ opacity:1, y:0  }}
      transition={{ delay:.65, duration:.6, ease:EASE_EXPO }}
      className="flex flex-wrap justify-center gap-1.5 sm:gap-2
                 max-w-[88vw] sm:max-w-xs"
    >
      {TECH_PILLS.map((t, i) => (
        <motion.span
          key={t.label}
          initial={{ opacity:0, scale:.7, y:8  }}
          animate={{ opacity:1, scale:1,  y:0  }}
          transition={{ delay:.8 + i * .06, ease:EASE_BACK }}
          className="relative px-2.5 py-1 rounded-full
                     text-[9px] sm:text-[10px] font-bold
                     cursor-default select-none overflow-hidden
                     ld-touch"
          style={{
            background: `linear-gradient(135deg,${t.color}10,${t.color}05)`,
            border:     `1px solid ${t.color}25`,
            color:      t.color,
            boxShadow:  `0 2px 8px ${t.color}0e`,
          }}
        >
          {/* Shimmer */}
          {!reduced && (
            <span
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                background:
                  `linear-gradient(90deg,transparent,${t.color}16,transparent)`,
                animation:
                  `ld-shimmer ${1.6 + i * .32}s ${i * .18}s ease-in-out infinite`,
              }}
              aria-hidden="true"
            />
          )}
          <span className="relative z-10">{t.label}</span>
        </motion.span>
      ))}
    </motion.div>
  )
}
