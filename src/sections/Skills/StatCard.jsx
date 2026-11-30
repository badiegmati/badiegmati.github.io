import { memo, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { BACK, EXPO } from '../../lib/easing'
import CountUp from './CountUp'

/* ═══════════════════════════════════════════════════════════
   STAT CARD — Horizontal compact · Holographic
   ⚠ Fix : la barre du bas utilise désormais group-hover (Tailwind)
   au lieu d'un addEventListener manuel via ref callback.
═══════════════════════════════════════════════════════════ */
const StatCard = memo(function StatCard({
  value, suffix = "", label, sublabel,
  gradient, gradientRaw, icon: Icon, delay = 0, isText = false
}) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-20px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 26, scale: 0.88 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay, duration: 0.55, ease: BACK }}
      className="sk-stat group relative overflow-hidden rounded-2xl
                 border border-white/[0.058] cursor-default"
      style={{
        background: "linear-gradient(150deg,rgb(var(--s-1)/.97),rgb(var(--s-2)/.99))",
        boxShadow:  "0 4px 20px rgb(var(--sh)/calc(.42*var(--sk))), inset 0 1px 0 rgb(var(--fg)/calc(.032*var(--fk)))",
      }}
    >
      {/* Animated top accent — identique palette GlobalBackground */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ delay: delay + 0.2, duration: 0.72, ease: EXPO }}
        style={{ originX: 0.5 }}
        className={`absolute top-0 left-4 right-4 h-[1.5px] rounded-full
                    bg-gradient-to-r ${gradient}`}
      />

      {/* Holographic corner glow */}
      <div
        className="absolute -top-7 -right-7 w-24 h-24 rounded-full blur-2xl
                   pointer-events-none opacity-[0.065] group-hover:opacity-[0.18]
                   transition-opacity duration-500"
        style={{ background: `linear-gradient(135deg,${gradientRaw})` }}
      />

      {/* Ping ring */}
      <div
        className="sk-ping absolute inset-0 rounded-2xl border border-white/[0.065] pointer-events-none"
        style={{ animationDelay: `${delay + 0.4}s` }}
      />

      {/* Content */}
      <div className="relative z-10 p-4 flex items-center gap-3">

        {/* Icon — holographic box */}
        <div className="relative flex-shrink-0">
          <div
            className="absolute inset-0 rounded-xl blur-md opacity-0
                       group-hover:opacity-45 transition-opacity duration-400"
            style={{ background: `linear-gradient(135deg,${gradientRaw})` }}
          />
          <div
            className="relative p-2.5 rounded-xl border border-white/[0.068]
                       group-hover:border-white/[0.14] transition-colors duration-300"
            style={{
              background: `linear-gradient(135deg,
                ${gradientRaw.split(",")[0]}14,
                ${gradientRaw.split(",").pop().trim()}09)`,
            }}
          >
            <Icon size={17} className="text-white/78 group-hover:text-white/95
                                       transition-colors duration-300"/>
          </div>
        </div>

        {/* Value + label */}
        <div className="flex-1 min-w-0">
          <div
            className="font-black tracking-tight leading-none tabular-nums
                       group-hover:scale-[1.04] transition-transform duration-280 origin-left"
            style={{
              fontSize: "clamp(1.3rem, 2.6vw, 1.8rem)",
              backgroundImage: `linear-gradient(135deg,${gradientRaw})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {isText
              ? <>{value}<span style={{ fontSize: ".82rem", opacity: .78 }}>{suffix}</span></>
              : <CountUp target={value} suffix={suffix}/>
            }
          </div>
          <p className="mt-0.5 text-[8.5px] font-bold uppercase tracking-[0.18em]
                        text-gray-500 group-hover:text-gray-400
                        transition-colors duration-280 leading-none">
            {label}
          </p>
          {sublabel && (
            <p className="mt-0.5 text-[7.5px] text-gray-700 tracking-wide leading-none">
              {sublabel}
            </p>
          )}
        </div>
      </div>

      {/* Bottom bar — pure Tailwind group-hover, plus de JS manuel */}
      <div className="px-4 pb-3">
        <div
          className={`sk-expand-bar h-px rounded-full bg-gradient-to-r ${gradient}
                      w-[20%] opacity-[0.28]
                      group-hover:w-[62%] group-hover:opacity-[0.72]`}
        />
      </div>
    </motion.div>
  )
})

export default StatCard
