import { AnimatePresence, motion } from 'framer-motion'
import { ink } from '../../lib/accent'

/* ═══════════════════════════════════════════════════════
   CENTER ICON
═══════════════════════════════════════════════════════ */
export default function CenterIcon({ step, cur, reduced }) {
  const Icon = cur.icon
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ scale:.35, opacity:0, rotate:-90, filter:'blur(10px)' }}
          animate={{ scale:1,   opacity:1, rotate:0,   filter:'blur(0px)'  }}
          exit={{   scale:1.7,  opacity:0, rotate:90,  filter:'blur(8px)'  }}
          transition={{ type:'spring', stiffness:260, damping:20, filter:{ type:'tween', duration:0.45, ease:'easeOut' } }}
          className="relative"
        >
          {/* Outer glow */}
          <div
            className="absolute rounded-full"
            style={{
              inset:      -22,
              background: cur.color + '28',
              filter:     'blur(18px)',
            }}
            aria-hidden="true"
          />

          {/* Card */}
          <div
            className="relative flex items-center justify-center
                       rounded-2xl shadow-2xl overflow-hidden
                       w-20 h-20 sm:w-24 sm:h-24"
            style={{
              background: `linear-gradient(135deg,${cur.color}20,${cur.color}08)`,
              border:     `1px solid ${cur.color}40`,
              boxShadow:  `0 0 44px ${cur.color}22,
                           inset 0 1px 0 ${cur.color}28`,
            }}
          >
            {/* Shine */}
            {!reduced && (
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    `linear-gradient(135deg,${cur.color}16 0%,transparent 55%)`,
                }}
                aria-hidden="true"
              />
            )}

            {/* Holo border */}
            <div
              className="ld-holo absolute inset-0 rounded-2xl pointer-events-none"
              style={{ border: `1px solid ${cur.color}45` }}
              aria-hidden="true"
            />

            {/* Icon */}
            <motion.div
              animate={reduced ? {} : {
                filter: [
                  `drop-shadow(0 0 5px ${cur.color}70)`,
                  `drop-shadow(0 0 18px ${cur.color}bb)`,
                  `drop-shadow(0 0 5px ${cur.color}70)`,
                ],
              }}
              transition={{ duration:2.2, repeat:Infinity, ease:'easeInOut' }}
            >
              <Icon
                size={typeof window !== 'undefined' && window.innerWidth < 640
                  ? 28 : 36}
                style={{ color: ink(cur.color) }}
              />
            </motion.div>

            {/* Corner dots */}
            {['top-1.5 left-1.5','top-1.5 right-1.5',
              'bottom-1.5 left-1.5','bottom-1.5 right-1.5'].map((pos, i) => (
              <div
                key={i}
                className={`absolute ${pos} w-1 h-1 rounded-full`}
                style={{
                  background: cur.color,
                  opacity:    .55,
                  animation:  reduced
                    ? 'none'
                    : `ld-twinkle 1.9s ${i * .48}s ease-in-out infinite`,
                }}
                aria-hidden="true"
              />
            ))}
          </div>

          {/* Step badge */}
          <div
            className="absolute -top-2 -right-2 w-5 h-5 rounded-full
                       flex items-center justify-center
                       text-[9px] font-black text-white"
            style={{
              background: cur.color,
              boxShadow:  `0 0 10px ${cur.color}`,
            }}
            aria-hidden="true"
          >
            {step + 1}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
