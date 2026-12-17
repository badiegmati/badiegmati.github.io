import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { fadeUp } from './motion'

/* ── InterestCard ── */
export default function InterestCard({ item, index, reduced }) {
  const [hovered, setHovered] = useState(false)
  const Icon = item.icon
  return (
    <motion.div
      variants={fadeUp}
      whileHover={reduced ? {} : { x: 6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex items-start gap-4 p-5 rounded-2xl border
                 transition-all duration-300 group cursor-default overflow-hidden"
      style={{
        background: 'linear-gradient(145deg,rgb(var(--s-1)/0.92) 0%,rgb(var(--s-2)/0.96) 100%)',
        backdropFilter: 'blur(20px)',
        borderColor: hovered ? 'rgb(var(--fg)/calc(0.12*var(--fk)))' : 'rgb(var(--fg)/calc(0.06*var(--fk)))',
      }}
    >
      <div
        className={`absolute left-0 top-0 bottom-0 w-[2px] rounded-r-full
                    bg-gradient-to-b ${item.color.replace('/10', '')}
                    transition-opacity duration-300`}
        style={{ opacity: hovered ? 1 : 0 }}
      />

      <div className="flex-shrink-0 relative">
        <div className="relative w-11 h-11 rounded-xl flex items-center justify-center
                        border border-white/[0.08] group-hover:border-white/[0.15]
                        transition-colors duration-300"
          style={{ background: 'rgb(var(--fg)/calc(0.04*var(--fk)))' }}>
          <Icon size={20} className={item.accent} />
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="font-bold text-white mb-1 text-sm group-hover:text-blue-100 transition-colors duration-300">
          {item.title}
        </h4>
        <p className="text-gray-500 text-xs leading-relaxed mb-2.5
                      group-hover:text-gray-400 transition-colors duration-300">
          {item.desc}
        </p>
        <div className="flex flex-wrap gap-1">
          {item.tags.map((tag, i) => (
            <span key={i}
              className={`text-[10px] px-2 py-0.5 rounded-full font-medium
                          border border-white/[0.08] ${item.accent} cursor-default`}
              style={{ background: 'rgb(var(--fg)/calc(0.04*var(--fk)))' }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div
        className={`flex-shrink-0 self-center ${item.accent} transition-all duration-200`}
        style={{ opacity: hovered ? 1 : 0, transform: hovered ? 'translateX(0)' : 'translateX(-8px)' }}
      >
        <ChevronRight size={16} />
      </div>
    </motion.div>
  )
}
