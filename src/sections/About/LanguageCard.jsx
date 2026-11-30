import { useState } from 'react'
import { motion } from 'framer-motion'
import { useT } from '../../context/SettingsContext'
import { EASE_EXPO } from '../../lib/easing'
import AnimatedBar from './AnimatedBar'
import { fadeUp } from './motion'

/* ── LanguageCard ── */
export default function LanguageCard({ lang, index, reduced }) {
  const t = useT()
  const [hovered, setHovered] = useState(false)
  return (
    <motion.div
      variants={fadeUp}
      whileHover={reduced ? {} : { y: -6, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative p-5 rounded-2xl border transition-all duration-300 overflow-hidden cursor-default"
      style={{
        background: 'linear-gradient(145deg,rgb(var(--s-1)/0.95) 0%,rgb(var(--s-2)/0.98) 100%)',
        backdropFilter: 'blur(24px)',
        borderColor: hovered ? 'rgb(var(--fg)/calc(0.14*var(--fk)))' : 'rgb(var(--fg)/calc(0.07*var(--fk)))',
      }}
    >
      <motion.div
        initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
        transition={{ delay: index * 0.12 + 0.3, duration: 0.9, ease: EASE_EXPO }}
        style={{ originX: 0.5 }}
        className={`absolute top-0 left-4 right-4 h-px rounded-full bg-gradient-to-r ${lang.color}`}
      />

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{lang.flag}</span>
          <span className="text-white font-bold">{lang.name}</span>
        </div>
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${lang.badgeColor}`}>
          {lang.badge}
        </span>
      </div>

      <p className="text-gray-500 text-xs mb-3">{lang.level}</p>
      <AnimatedBar pct={lang.pct} color={lang.color} delay={index * 0.15 + 0.3} />

      <div className="flex justify-between mt-2">
        <span className="text-gray-600 text-[10px]">{t('Niveau')}</span>
        <span className={`text-[10px] font-black bg-gradient-to-r ${lang.color} bg-clip-text text-transparent`}>
          {lang.pct}%
        </span>
      </div>
    </motion.div>
  )
}
