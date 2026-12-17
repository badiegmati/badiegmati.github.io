import { motion } from 'framer-motion'
import { EASE_EXPO } from '../../lib/easing'
import { fadeUp } from './motion'

/* ── SectionTitle ── */
export default function SectionTitle({ icon: Icon, title, sub, gradient, iconGradient }) {
  return (
    <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
      <div className="relative flex-shrink-0">
        <div className={`absolute inset-0 rounded-xl blur-md opacity-40 bg-gradient-to-br ${iconGradient}`} />
        <div className={`relative p-2.5 rounded-xl bg-gradient-to-br ${iconGradient} shadow-lg ring-1 ring-white/15`}>
          <Icon size={22} className="text-white" />
        </div>
      </div>
      <div className="min-w-0">
        <h3 className="text-lg sm:text-xl font-bold text-white leading-tight break-words">{title}</h3>
        <p className="text-gray-500 text-xs mt-0.5">{sub}</p>
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: 40, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8, ease: EASE_EXPO }}
          className={`h-0.5 mt-1.5 rounded-full bg-gradient-to-r ${gradient}`}
        />
      </div>
    </motion.div>
  )
}
