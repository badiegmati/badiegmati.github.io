import { motion, useReducedMotion } from 'framer-motion'
import { useDeepT } from '../../context/SettingsContext'
import { EASE_EXPO } from '../../lib/easing'
import { STATS as RAW_STATS } from './data'

export default function FooterStats() {
  const reduced = useReducedMotion()
  const STATS = useDeepT(RAW_STATS)

  return (
    <>
            {/* ── Stats row ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6, ease: EASE_EXPO }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14"
            >
              {STATS.map((s, i) => (
                <motion.div
                  key={i}
                  whileHover={reduced ? {} : { y: -5, scale: 1.04 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group relative flex flex-col items-center p-5 rounded-2xl
                             overflow-hidden cursor-default
                             border border-white/[0.058]
                             transition-all duration-300
                             hover:border-indigo-500/[0.18]"
                  style={{
                    /*
                     * ── Aligné Skills StatCard ──
                     * Remplace : bg-gray-800/40 (Tailwind)
                     */
                    background:
                      'linear-gradient(150deg,rgb(var(--s-1)/0.97),rgb(var(--s-2)/0.99))',
                    boxShadow:
                      '0 4px 20px rgb(var(--sh)/calc(0.42*var(--sk))), inset 0 1px 0 rgb(var(--fg)/calc(0.022*var(--fk)))',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  {/* Top accent — identique StatCard Skills */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 + 0.2, duration: 0.72, ease: EASE_EXPO }}
                    style={{ originX: 0.5 }}
                    className={`absolute top-0 left-4 right-4 h-[1.5px] rounded-full
                                bg-gradient-to-r ${s.grad}`}
                  />

                  {/* Corner glow */}
                  <div
                    className="absolute -top-6 -right-6 w-20 h-20 rounded-full blur-2xl
                               pointer-events-none opacity-[0.06] group-hover:opacity-[0.16]
                               transition-opacity duration-400"
                    style={{ background: `linear-gradient(135deg,${s.gradRaw})` }}
                  />

                  <s.icon size={20} className={`${s.color} mb-2 relative z-10`} />
                  <span
                    className={`text-2xl font-black bg-gradient-to-r ${s.grad}
                                bg-clip-text text-transparent mb-1 relative z-10`}
                  >
                    {s.value}
                  </span>
                  <span className="text-gray-500 text-xs font-medium relative z-10">
                    {s.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
    </>
  )
}
