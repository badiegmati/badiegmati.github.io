import { AnimatePresence, motion } from 'framer-motion'
import { STEPS } from './constants'
import { useT } from '../../context/SettingsContext'
import { ink } from '../../lib/accent'
import { EASE_EXPO } from '../../lib/easing'

/* ═══════════════════════════════════════════════════════
   PROGRESS BAR — fluid, responsive
═══════════════════════════════════════════════════════ */
export default function ProgressBar({ pct, step, cur, reduced }) {
  const t = useT()
  return (
    <div className="w-[88vw] max-w-sm sm:max-w-md mb-5 px-1">

      {/* Label row */}
      <div className="flex justify-between items-center mb-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity:0, x:-10 }}
            animate={{ opacity:1, x:0   }}
            exit={{   opacity:0, x:10   }}
            transition={{ duration:.28, ease:EASE_EXPO }}
            className="flex items-center gap-1.5 min-w-0"
          >
            <span
              className="w-1.5 h-1.5 flex-shrink-0 rounded-full"
              style={{
                background: cur.color,
                boxShadow:  `0 0 6px ${cur.color}`,
                animation:  reduced
                  ? 'none'
                  : 'ld-twinkle 1.2s ease-in-out infinite',
              }}
              aria-hidden="true"
            />
            <span
              className="text-[10px] sm:text-[11px] font-bold
                         uppercase tracking-[.14em] truncate"
              style={{ color: ink(cur.color) }}
            >
              {cur.label}
            </span>
          </motion.div>
        </AnimatePresence>

        <span className="text-gray-500 text-[10px] sm:text-xs
                         font-mono tabular-nums flex-shrink-0 ml-2">
          {Math.round(pct)}
          <span className="text-gray-700">%</span>
        </span>
      </div>

      {/* Track */}
      <div
        className="relative h-[3px] rounded-full overflow-hidden"
        style={{ background:'rgb(var(--fg)/calc(0.055*var(--fk)))' }}
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={t('Loading progress')}
      >
        {/* Fill */}
        <div
          className="absolute inset-y-0 left-0 rounded-full overflow-hidden"
          style={{
            width:      `${pct}%`,
            background: `linear-gradient(90deg,#3b82f6,${cur.color})`,
            transition: 'width .1s linear',
            boxShadow:  `0 0 12px ${cur.color}70`,
          }}
        >
          {/* Shimmer */}
          {!reduced && (
            <div
              className="ld-shimmer absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg,transparent,rgb(var(--fg)/calc(.3*var(--fk))),transparent)',
                width: '35%',
              }}
              aria-hidden="true"
            />
          )}
        </div>

        {/* Glow head */}
        <div
          className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full ld-gpu"
          style={{
            left:       `calc(${pct}% - 4px)`,
            background: cur.color,
            boxShadow:  `0 0 10px ${cur.color}, 0 0 22px ${cur.color}55`,
            transition: 'left .1s linear',
          }}
          aria-hidden="true"
        />
      </div>

      {/* Step dots */}
      <div className="flex justify-between mt-3.5 px-0.5">
        {STEPS.map((s, i) => (
          <motion.div
            key={i}
            className="flex flex-col items-center gap-1"
            animate={
              i <= step
                ? { scale: i === step ? 1.2 : 1, opacity:1   }
                : { scale: .7,                    opacity:.2  }
            }
            transition={{ type:'spring', stiffness:340 }}
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{
                background: i <= step ? s.color : 'rgb(var(--fg)/calc(.08*var(--fk)))',
                boxShadow:  i === step ? `0 0 9px ${s.color}` : 'none',
                transition: 'background .3s, box-shadow .3s',
              }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
