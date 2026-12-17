import { memo, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { EXPO } from '../../lib/easing'
import Collapsible from './Collapsible'
import { stagger } from './motion'

/* ═══════════════════════════════════════════════════════════
   SKILL CATEGORY — Holographic panel
   ⚠ Fix a11y : aria-expanded + aria-controls/id reliant bouton
   et panneau.
═══════════════════════════════════════════════════════════ */
const SkillCategory = memo(function SkillCategory({
  id, title, children, icon: Icon, color,
  accentGradient, isAI = false, badge, count
}) {
  const [open, setOpen] = useState(true)
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-30px" })
  const panelId = `sk-panel-${id}`

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: EXPO }}
      className={`relative rounded-xl overflow-hidden border
        ${isAI ? "border-violet-500/[0.14]" : "border-white/[0.042]"}`}
      style={{
        background: isAI
          ? "linear-gradient(150deg,rgb(var(--s-ai1)/.64),rgb(var(--s-ai1)/.56),rgb(var(--s-ai2)/.7))"
          : "linear-gradient(150deg,rgb(var(--s-1)/.95),rgb(var(--s-2)/.97))",
        boxShadow: isAI
          ? "0 6px 28px rgba(88,28,163,.14), inset 0 1px 0 rgba(167,139,250,.048)"
          : "0 4px 18px rgb(var(--sh)/calc(.32*var(--sk))), inset 0 1px 0 rgb(var(--fg)/calc(.018*var(--fk)))",
        backdropFilter: "blur(12px)",
      }}
    >
      {/* Top holographic accent */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ delay: 0.07, duration: 0.78, ease: EXPO }}
        style={{ originX: 0 }}
        className={`absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r ${accentGradient}`}
      />

      {/* Corner ambient */}
      <div
        className={`absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none
                    blur-3xl opacity-[0.038]
                    ${isAI ? "bg-violet-400" : "bg-indigo-400"}`}
        style={{ transform: "translate(36%,-36%)" }}
        aria-hidden
      />

      {/* AI orbs — palette GlobalBackground */}
      {isAI && (
        <>
          <div className="sk-orb-a absolute -top-10 -right-10 w-48 h-48 rounded-full
                          bg-violet-500/[0.1] blur-3xl pointer-events-none" aria-hidden/>
          <div className="sk-orb-b absolute -bottom-8 -left-8 w-36 h-36 rounded-full
                          bg-indigo-500/[0.08] blur-3xl pointer-events-none" aria-hidden/>
        </>
      )}

      {/* ── Header — compact */}
      <div className="flex items-center gap-3 px-4 py-3">

        {/* Category icon */}
        <div
          className={`sk-cat-ico relative p-2.5 rounded-xl flex-shrink-0 cursor-default
            ${isAI
              ? "bg-gradient-to-br from-violet-700/82 to-indigo-800/82 border border-violet-400/16"
              : "bg-gradient-to-br from-slate-700/52 to-slate-800/48 border border-white/[0.052]"
            }`}
          style={{
            boxShadow: isAI
              ? "0 2px 12px rgba(109,40,217,.22)"
              : "0 2px 8px rgb(var(--sh)/calc(.28*var(--sk)))",
          }}
        >
          <Icon className={`w-4 h-4 ${color}`}/>
          {isAI && (
            <div className="sk-ping sk-holo absolute inset-0 rounded-xl
                            border border-violet-400/26" aria-hidden/>
          )}
        </div>

        {/* Title + badges */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 id={`sk-title-${id}`} className="text-[12px] font-black text-white/92 tracking-tight leading-none">
              {title}
            </h3>

            {badge && (
              <span className="relative overflow-hidden px-2 py-[3px] rounded-full
                               text-[7px] font-black text-violet-200/90 uppercase
                               tracking-[0.18em] border border-violet-400/26">
                <span className="relative z-10">✦ {badge}</span>
                <span className="absolute inset-0 bg-gradient-to-r
                                 from-violet-500/16 to-indigo-500/16"/>
              </span>
            )}

            {count !== undefined && (
              <span className="text-[7px] font-medium text-gray-600
                               border border-white/[0.04] bg-white/[0.022]
                               px-1.5 py-[2px] rounded-full">
                {count}
              </span>
            )}
          </div>

          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: 32 } : {}}
            transition={{ delay: 0.2, duration: 0.58, ease: EXPO }}
            className={`mt-1.5 h-[1.5px] rounded-full bg-gradient-to-r ${accentGradient}`}
          />
        </div>

        {/* Toggle */}
        <button
          onClick={() => setOpen(v => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-labelledby={`sk-title-${id}`}
          className="flex-shrink-0 p-1.5 rounded-lg
                     border border-white/[0.048] text-gray-600
                     hover:text-white hover:bg-white/[0.052]
                     hover:border-white/[0.09] active:scale-90
                     transition-all duration-180"
          style={{ background: "rgb(var(--fg)/calc(.016*var(--fk)))" }}
        >
          <ChevronDown
            size={13}
            className="sk-chev"
            style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
          />
        </button>
      </div>

      {/* Grid */}
      <Collapsible open={open} id={panelId}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10px" }}
          variants={stagger(0.028)}
          className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6
                     lg:grid-cols-8 xl:grid-cols-10 gap-2 px-4 pb-4 pt-1"
        >
          {children}
        </motion.div>
      </Collapsible>
    </motion.section>
  )
})

export default SkillCategory
