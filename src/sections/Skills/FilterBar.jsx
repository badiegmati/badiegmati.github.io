import { memo } from 'react'
import { motion } from 'framer-motion'
import { useDeepT } from '../../context/SettingsContext'
import { EXPO } from '../../lib/easing'
import { FILTERS as RAW_FILTERS } from './data'

const FilterBar = memo(function FilterBar({ active, onChange }) {
  const FILTERS = useDeepT(RAW_FILTERS)
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, ease: EXPO }}
      className="flex flex-wrap justify-center gap-1.5 mb-7"
    >
      {FILTERS.map((f, i) => {
        const on  = active === f.id
        const Ico = f.icon
        return (
          <motion.button
            key={f.id}
            initial={{ opacity: 0, y: 7 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.032, duration: 0.33, ease: EXPO }}
            onClick={() => onChange(f.id)}
            className={`sk-flt relative flex items-center gap-1.5 px-3 py-1.5
                        rounded-full text-[9.5px] font-semibold border
                        outline-none overflow-hidden
                        ${on
                          ? "border-indigo-400/18 text-white"
                          : "border-white/[0.038] text-gray-500 hover:text-gray-300 hover:border-white/[0.07]"
                        }`}
            style={on ? {
              background: "linear-gradient(135deg,rgba(99,102,241,.1),rgba(99,102,241,.04))",
              boxShadow: "0 2px 10px rgb(var(--sh)/calc(.22*var(--sk))), inset 0 1px 0 rgb(var(--fg)/calc(.045*var(--fk)))",
            } : { background: "rgb(var(--fg)/calc(.009*var(--fk)))" }}
          >
            {on && (
              <motion.span
                layoutId="sk-pill"
                className="absolute inset-0 rounded-full -z-10"
                style={{
                  background: "linear-gradient(135deg,rgba(99,102,241,.09),rgba(99,102,241,.025))",
                }}
                transition={{ type: "spring", stiffness: 460, damping: 38 }}
              />
            )}
            <Ico size={10} className={on ? f.col : ""}/>
            <span className={on ? f.col : ""}>{f.label}</span>
            {on && (
              <motion.span
                layoutId="sk-dot"
                className="w-1 h-1 rounded-full bg-indigo-400/55"
                transition={{ type: "spring", stiffness: 460, damping: 38 }}
              />
            )}
          </motion.button>
        )
      })}
    </motion.div>
  )
})

export default FilterBar
