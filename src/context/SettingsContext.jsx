import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { flushSync } from 'react-dom'
import { deepTranslate, translate } from '../i18n'

const SettingsContext = createContext(null)

const STORAGE = { theme: 'portfolio-theme', lang: 'portfolio-lang' }

const META = {
  fr: {
    title: 'Badie Gmati · Développeur Full-Stack & IA',
    description:
      "Portfolio de Badie Gmati — Développeur Full-Stack & IA. Licence en Sciences de l'Informatique mention Très Bien. Spécialisé en Full-Stack et intelligence artificielle : React, Next.js, Spring Boot, Flutter, Python, machine learning, vision par ordinateur et IA embarquée.",
    locale: 'fr_FR',
  },
  en: {
    title: 'Badie Gmati · Full-Stack & AI Developer',
    description:
      "Portfolio of Badie Gmati — Full-Stack & AI Developer. Bachelor's degree in Computer Science with High Honors. Specialized in Full-Stack and artificial intelligence: React, Next.js, Spring Boot, Flutter, Python, machine learning, computer vision and embedded AI.",
    locale: 'en_US',
  },
}

const read = (key, fallback, allowed) => {
  try {
    const v = localStorage.getItem(key)
    return allowed.includes(v) ? v : fallback
  } catch {
    return fallback
  }
}
const write = (key, value) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* stockage indisponible (navigation privée…) */
  }
}

const setMeta = (selector, attr, value) => {
  const el = document.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

function applyTheme(theme) {
  const root = document.documentElement
  root.dataset.theme = theme
  root.style.colorScheme = theme === 'light' ? 'light' : 'dark'
  setMeta('meta[name="theme-color"]', 'content', theme === 'light' ? '#f1f5f9' : '#0f172a')
}

function applyLang(lang) {
  document.documentElement.lang = lang
  const m = META[lang]
  document.title = m.title
  setMeta('meta[name="description"]', 'content', m.description)
  setMeta('meta[property="og:title"]', 'content', m.title)
  setMeta('meta[property="og:locale"]', 'content', m.locale)
  setMeta('meta[name="twitter:title"]', 'content', m.title)
}

export function SettingsProvider({ children }) {
  const [theme, setThemeState] = useState(() => read(STORAGE.theme, 'dark', ['dark', 'light']))
  const [lang, setLangState] = useState(() => read(STORAGE.lang, 'fr', ['fr', 'en']))

  useEffect(() => { applyTheme(theme) }, [theme])
  useEffect(() => { applyLang(lang) }, [lang])

  const setLang = useCallback((next) => {
    write(STORAGE.lang, next)
    setLangState(next)
  }, [])

  /**
   * Change le thème avec une révélation circulaire depuis le bouton (View Transitions API).
   * Repli : fondu CSS court. Respecte prefers-reduced-motion.
   */
  const toggleTheme = useCallback(
    (event) => {
      const next = theme === 'dark' ? 'light' : 'dark'
      const commit = () => {
        write(STORAGE.theme, next)
        applyTheme(next)
        flushSync(() => setThemeState(next))
      }
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!document.startViewTransition || reduced) {
        const root = document.documentElement
        root.classList.add('theme-fade')
        commit()
        setTimeout(() => root.classList.remove('theme-fade'), 500)
        return
      }
      const rect = event?.currentTarget?.getBoundingClientRect?.()
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 40
      const y = rect ? rect.top + rect.height / 2 : 40
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
      const transition = document.startViewTransition(commit)
      transition.ready
        .then(() => {
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 650, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', pseudoElement: '::view-transition-new(root)' },
          )
        })
        .catch(() => {})
    },
    [theme],
  )

  const value = useMemo(() => ({ theme, lang, setLang, toggleTheme }), [theme, lang, setLang, toggleTheme])
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings doit être utilisé dans <SettingsProvider>')
  return ctx
}

/** t('texte français') → texte dans la langue active */
export function useT() {
  const { lang } = useSettings()
  return useCallback((key) => translate(lang, key), [lang])
}

/** Traduit toute une structure de données (tableaux, objets) */
export function useDeepT(data) {
  const { lang } = useSettings()
  return useMemo(() => deepTranslate(data, lang), [data, lang])
}
