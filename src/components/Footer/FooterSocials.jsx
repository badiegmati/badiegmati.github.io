import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useT, useDeepT } from '../../context/SettingsContext'
import { EASE_EXPO } from '../../lib/easing'
import { SOCIAL as RAW_SOCIAL } from './data'

export default function FooterSocials() {
  const t = useT()
  const reduced = useReducedMotion()
  const SOCIAL = useDeepT(RAW_SOCIAL)
  const [hovSocial, setHovSocial] = useState(null)

  return (
    <>
              {/* Socials */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15, duration: 0.6, ease: EASE_EXPO }}
              >
                <p className="text-gray-600 text-[10px] font-bold uppercase tracking-[0.22em] mb-5
                              flex items-center gap-2">
                  <span className="flex-1 h-px bg-gradient-to-r from-indigo-500/30 to-transparent" />
                  {t('Réseaux & Contact')}
                  <span className="flex-1 h-px bg-gradient-to-r from-transparent to-violet-500/30" />
                </p>
                <div className="flex gap-3">
                  {SOCIAL.map((s, i) => (
                    <div key={i} className="relative">
                      <motion.a
                        whileHover={reduced ? {} : { scale: 1.12, y: -4 }}
                        whileTap={{ scale: 0.92 }}
                        onMouseEnter={() => setHovSocial(i)}
                        onMouseLeave={() => setHovSocial(null)}
                        href={s.href}
                        target={s.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="relative block group"
                      >
                        {/* glow */}
                        <div
                          className={`absolute -inset-2 bg-gradient-to-br ${s.glow}
                                     rounded-full blur opacity-0 group-hover:opacity-40
                                     transition-opacity duration-400`}
                        />
                        <div
                          className={`relative p-3.5 rounded-full border
                                     text-gray-400 ${s.color}
                                     transition-all duration-300
                                     hover:border-white/[0.12]`}
                          style={{
                            /*
                             * ── Aligné Skills sk-ico / SkillCategory ──
                             * Remplace : bg-gray-800/60 border-gray-700/40
                             */
                            background:
                              'linear-gradient(150deg,rgb(var(--s-1)/0.97),rgb(var(--s-2)/0.99))',
                            borderColor: 'rgb(var(--fg)/calc(0.058*var(--fk)))',
                            backdropFilter: 'blur(12px)',
                          }}
                        >
                          <s.icon size={22} />
                        </div>
                      </motion.a>

                      {/* Tooltip */}
                      <AnimatePresence>
                        {hovSocial === i && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.9 }}
                            transition={{ duration: 0.15 }}
                            className="absolute -top-11 left-1/2 -translate-x-1/2 z-20"
                          >
                            <div
                              className="text-white text-xs py-1.5 px-3 rounded-lg
                                         shadow-xl whitespace-nowrap relative
                                         border border-white/[0.07]"
                              style={{
                                background:
                                  'linear-gradient(145deg,rgb(var(--s-1)/0.97),rgb(var(--s-2)/0.99))',
                              }}
                            >
                              {s.tip}
                              <div
                                className="absolute -bottom-1 left-1/2 -translate-x-1/2
                                           w-2 h-2 rotate-45 border-b border-r border-white/[0.07]"
                                style={{
                                  background:
                                    'linear-gradient(145deg,rgb(var(--s-1)/0.97),rgb(var(--s-2)/0.99))',
                                }}
                              />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </motion.div>
    </>
  )
}
