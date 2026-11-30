import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { fadeUp } from './motion'

/* ── SoftSkillBar ── */
export default function SoftSkillBar({ skill, index, reduced }) {
  const [hovered, setHovered] = useState(false)
  return (
    <motion.div
      variants={fadeUp}
      whileHover={reduced ? {} : { x: 4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex items-start gap-4 p-4 rounded-2xl border
                 transition-all duration-300 group cursor-default overflow-hidden"
      style={{
        background: hovered ? 'rgb(var(--fg)/calc(0.04*var(--fk)))' : 'rgb(var(--fg)/calc(0.02*var(--fk)))',
        backdropFilter: 'blur(16px)',
        borderColor: hovered ? 'rgb(var(--fg)/calc(0.12*var(--fk)))' : 'rgb(var(--fg)/calc(0.06*var(--fk)))',
      }}
    >
      <div
        className={`absolute left-0 top-0 bottom-0 w-0.5 origin-top rounded-r-full
                    bg-gradient-to-b ${skill.color} transition-opacity duration-300`}
        style={{ opacity: hovered ? 1 : 0 }}
      />

      <div
        className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center
                   text-xl select-none border border-white/[0.07] transition-transform duration-200"
        style={{
          background: 'rgb(var(--fg)/calc(0.04*var(--fk)))',
          transform: hovered && !reduced ? 'scale(1.15) rotate(-6deg)' : 'none',
        }}
      >
        {skill.icon}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <h4 className="font-bold text-sm text-white">{skill.label}</h4>
          <div
            className={`flex-shrink-0 text-xs font-bold px-2 py-0.5 rounded-full
                        ${skill.textColor} border ${skill.borderColor}
                        transition-all duration-200`}
            style={{
              opacity: hovered ? 1 : 0,
              transform: hovered ? 'scale(1)' : 'scale(0.6)',
              background: 'rgb(var(--fg)/calc(0.04*var(--fk)))',
            }}
          >
            ✓
          </div>
        </div>
        <p className="text-gray-500 text-xs leading-relaxed group-hover:text-gray-400 transition-colors duration-300">
          {skill.desc}
        </p>
      </div>

      <div
        className={`flex-shrink-0 self-center ${skill.textColor} transition-all duration-200`}
        style={{ opacity: hovered ? 1 : 0, transform: hovered ? 'translateX(0)' : 'translateX(-6px)' }}
      >
        <ChevronRight size={15} />
      </div>
    </motion.div>
  )
}
