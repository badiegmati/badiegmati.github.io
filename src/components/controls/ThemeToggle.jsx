import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useSettings, useT } from '../../context/SettingsContext'

/** Bouton Jour / Nuit — icône animée (rotation + échelle), révélation circulaire du thème. */
export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useSettings()
  const t = useT()
  const isLight = theme === 'light'
  const label = isLight ? t('Passer en mode nuit') : t('Passer en mode jour')

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      aria-pressed={isLight}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.92 }}
      className={`theme-toggle relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-gray-700/50 bg-gray-800/60 text-gray-300 transition-colors hover:border-blue-500/50 hover:text-white ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex"
        >
          {isLight ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-blue-300" />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}
