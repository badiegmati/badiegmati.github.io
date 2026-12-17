import { useId } from 'react'
import { motion } from 'framer-motion'
import { useSettings, useT } from '../../context/SettingsContext'

const OPTIONS = [
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'en', label: 'EN', name: 'English' },
]

/** Sélecteur de langue FR | EN — pastille qui glisse entre les deux options. */
export default function LangToggle({ className = '' }) {
  const { lang, setLang } = useSettings()
  const t = useT()
  const pillId = useId()

  return (
    <div
      role="group"
      aria-label={t('Langue')}
      className={`relative flex h-10 items-center rounded-xl border border-gray-700/50 bg-gray-800/60 p-1 ${className}`}
    >
      {OPTIONS.map((o) => {
        const active = lang === o.code
        return (
          <button
            key={o.code}
            type="button"
            lang={o.code}
            onClick={() => setLang(o.code)}
            aria-pressed={active}
            title={o.name}
            className={`relative z-10 h-8 min-w-[2.1rem] rounded-lg px-2 text-[11px] font-bold tracking-wider transition-colors ${
              active ? 'on-dark text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            {active && (
              <motion.span
                layoutId={pillId}
                className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 shadow-md shadow-blue-900/30"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
