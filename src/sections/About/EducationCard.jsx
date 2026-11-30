import { useState } from 'react'
import { motion } from 'framer-motion'
import { Award, Calendar } from 'lucide-react'
import { useT } from '../../context/SettingsContext'
import { EASE_EXPO } from '../../lib/easing'
import { fadeUp } from './motion'

/* ── EducationCard ── */
export default function EducationCard({ item, index, reduced }) {
  const t = useT()
  const [hovered, setHovered] = useState(false)
  const Icon = item.icon
  return (
    <motion.div
      variants={fadeUp}
      whileHover={reduced ? {} : { y: -4 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex gap-5 p-5 rounded-2xl border transition-all duration-300 group overflow-hidden"
      style={{
        background: item.active
          ? 'linear-gradient(145deg,rgba(29,78,216,0.12) 0%,rgb(var(--s-1)/0.95) 100%)'
          : 'linear-gradient(145deg,rgb(var(--s-1)/0.92) 0%,rgb(var(--s-2)/0.95) 100%)',
        backdropFilter: 'blur(20px)',
        borderColor: item.active
          ? hovered ? 'rgba(96,165,250,0.5)' : 'rgba(96,165,250,0.22)'
          : hovered ? 'rgb(var(--fg)/calc(0.12*var(--fk)))' : 'rgb(var(--fg)/calc(0.06*var(--fk)))',
      }}
    >
      <motion.div
        initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }}
        transition={{ delay: index * 0.1 + 0.2, duration: 0.7, ease: EASE_EXPO }}
        style={{ originY: 0 }}
        className={`absolute left-0 top-0 bottom-0 w-[3px] rounded-r-full bg-gradient-to-b ${item.color}`}
      />

      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }} transition={{ duration: 0.4 }}
        className="absolute inset-0 pointer-events-none rounded-2xl"
        style={{ background: `radial-gradient(ellipse at 30% 50%,${
          item.active ? 'rgba(96,165,250,0.06)' : 'rgba(167,139,250,0.04)'
        } 0%,transparent 70%)` }}
      />

      <div className="relative flex-shrink-0">
        <div className={`absolute inset-0 rounded-xl blur-md opacity-40 bg-gradient-to-br ${item.color}`} />
        <div className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${item.color}
                         flex items-center justify-center shadow-lg ring-1 ring-white/15`}>
          <Icon size={22} className="text-white" />
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
          <h4 className="text-white font-bold text-base leading-tight
                         group-hover:text-blue-100 transition-colors duration-300">
            {item.degree}
          </h4>
          {item.active && (
            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full
                             bg-green-500/15 text-green-400 border border-green-500/28
                             flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              {t('En cours')}
            </span>
          )}
        </div>
        <p className="text-blue-300/90 text-sm font-medium mb-2">{item.school}</p>
        <div className="flex flex-wrap gap-3 text-xs text-gray-400">
          <span className="flex items-center gap-1.5">
            <Calendar size={11} className="text-gray-500" /> {item.period}
          </span>
          <span className="flex items-center gap-1.5">
            <Award size={11} className="text-yellow-400" />
            <span className="text-yellow-400 font-semibold">{item.mention}</span>
          </span>
        </div>
      </div>
    </motion.div>
  )
}
