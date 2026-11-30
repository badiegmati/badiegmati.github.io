import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronRight, Mail, Sparkles, X } from 'lucide-react'
import { NAV_ITEMS as RAW_NAV_ITEMS } from './navItems'
import LangToggle from '../controls/LangToggle'
import ThemeToggle from '../controls/ThemeToggle'
import { useDeepT, useT } from '../../context/SettingsContext'
import { EASE_EXPO } from '../../lib/easing'

/* ── MobileMenu ── */
export default function MobileMenu({ open, onClose, activeSection }) {
  const t = useT()
  const NAV_ITEMS = useDeepT(RAW_NAV_ITEMS)
  const reduced = useReducedMotion()

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 280 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-[min(320px,90vw)]
                       bg-gray-950 border-l border-gray-800/60
                       shadow-2xl shadow-black/60 flex flex-col"
          >
            {/* top accent */}
            <div className="absolute top-0 left-0 right-0 h-px
                            bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500" />

            {/* header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-800/60">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600">
                  <Sparkles className="text-white" size={18} />
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{t('Menu')}</p>
                  <p className="text-gray-500 text-xs">{t('Navigation principale')}</p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 rounded-xl bg-gray-800/60 border border-gray-700/40
                           text-gray-400 hover:text-white transition-colors duration-200"
              >
                <X size={18} />
              </motion.button>
            </div>

            {/* nav items */}
            <div className="flex-1 p-5 space-y-2 overflow-y-auto">
              {NAV_ITEMS.map((item, i) => {
                const isActive = activeSection === item.href.substring(1)
                const Icon     = item.icon

                return (
                  <motion.a
                    key={i}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.35, ease: EASE_EXPO }}
                    href={item.href}
                    onClick={e => {
                      e.preventDefault()
                      document.getElementById(item.href.substring(1))
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      onClose()
                    }}
                    className={`flex items-center gap-4 p-4 rounded-2xl
                                transition-all duration-300 group relative overflow-hidden
                                ${isActive
                                  ? 'bg-gradient-to-r from-blue-900/40 to-purple-900/30 border border-blue-500/25'
                                  : 'hover:bg-gray-800/50 border border-transparent'
                                }`}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-0 bottom-0 w-0.5
                                      bg-gradient-to-b from-blue-500 to-purple-500 rounded-r-full" />
                    )}

                    <div className={`p-2.5 rounded-xl transition-all duration-300
                                    ${isActive
                                      ? 'bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg'
                                      : 'bg-gray-800/80 group-hover:bg-gray-700/80'
                                    }`}>
                      <Icon
                        size={18}
                        className={isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}
                      />
                    </div>

                    <span className={`flex-1 font-semibold text-sm transition-colors duration-300
                                     ${isActive ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>
                      {item.label}
                    </span>

                    {/* Suppression du motion.div x:[0,4,0] infini sur chaque item actif */}
                    <ChevronRight
                      size={15}
                      className={isActive
                        ? 'text-blue-400'
                        : 'text-gray-600 group-hover:text-gray-400 group-hover:translate-x-1 transition-all duration-200'
                      }
                    />
                  </motion.a>
                )
              })}
            </div>

            {/* footer */}
            <div className="p-5 border-t border-gray-800/50">
              <div className="mb-4 flex items-center justify-between">
                <LangToggle />
                <ThemeToggle />
              </div>
              <motion.a
                whileHover={reduced ? {} : { scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                onClick={onClose}
                className="flex items-center justify-center gap-2 w-full py-3 px-5
                           rounded-xl bg-gradient-to-r from-blue-600 to-purple-600
                           text-white text-sm font-semibold shadow-lg
                           shadow-blue-500/25 transition-shadow duration-300
                           relative overflow-hidden group"
              >
                {/* Shimmer CSS au lieu de motion.div animé */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full
                                bg-gradient-to-r from-transparent via-white/15 to-transparent
                                transition-transform duration-700" />
                <Mail size={16} />
                <span>{t('Me contacter')}</span>
                <ArrowRight size={15} />
              </motion.a>
              <p className="text-center text-gray-600 text-xs mt-4">© {new Date().getFullYear()} Badie Gmati</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
