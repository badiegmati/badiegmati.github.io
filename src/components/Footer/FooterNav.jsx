import { motion, useReducedMotion } from 'framer-motion'
import { useT, useDeepT } from '../../context/SettingsContext'
import { EASE_EXPO } from '../../lib/easing'
import { NAV_LINKS as RAW_NAV_LINKS } from './data'

export default function FooterNav() {
  const t = useT()
  const reduced = useReducedMotion()
  const NAV_LINKS = useDeepT(RAW_NAV_LINKS)

  return (
    <>
              {/* Nav */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6, ease: EASE_EXPO }}
              >
                <p className="text-gray-600 text-[10px] font-bold uppercase tracking-[0.22em] mb-5
                              flex items-center gap-2">
                  <span className="flex-1 h-px bg-gradient-to-r from-indigo-500/30 to-transparent" />
                  {t('Navigation')}
                  <span className="flex-1 h-px bg-gradient-to-r from-transparent to-violet-500/30" />
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {NAV_LINKS.map((link, i) => (
                    <motion.a
                      key={i}
                      whileHover={reduced ? {} : { x: 4 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                      href={link.href}
                      className="group flex items-center gap-2 text-gray-400
                                 hover:text-white text-sm transition-colors duration-200"
                    >
                      {/* dot — indigo au hover (= palette GlobalBackground) */}
                      <div
                        className="w-1 h-1 rounded-full transition-colors duration-200"
                        style={{
                          background: 'rgba(99,102,241,0.35)',
                        }}
                        ref={el => {
                          if (!el) return;
                          const a = el.closest('a');
                          if (!a || a._ft) return;
                          a._ft = true;
                          a.addEventListener('mouseenter', () => {
                            el.style.background = '#6366f1';
                          });
                          a.addEventListener('mouseleave', () => {
                            el.style.background = 'rgba(99,102,241,0.35)';
                          });
                        }}
                      />
                      {link.label}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
    </>
  )
}
