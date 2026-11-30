import en from './en'

export const LANGS = ['fr', 'en']
const DICTIONARIES = { en }

/** Le français est la langue source : la clé = le texte français. */
export function translate(lang, key) {
  if (lang === 'fr' || typeof key !== 'string') return key
  const value = DICTIONARIES[lang]?.[key]
  return value === undefined ? key : value
}

const isPlainObject = (v) =>
  v !== null &&
  typeof v === 'object' &&
  !('$$typeof' in v) &&
  (Object.getPrototypeOf(v) === Object.prototype || Object.getPrototypeOf(v) === null)

/** Traduit récursivement chaînes / tableaux / objets simples (icônes, fonctions, images : inchangés). */
export function deepTranslate(data, lang) {
  if (lang === 'fr') return data
  if (typeof data === 'string') return translate(lang, data)
  if (Array.isArray(data)) return data.map((d) => deepTranslate(d, lang))
  if (isPlainObject(data)) {
    const out = {}
    for (const k of Object.keys(data)) out[k] = deepTranslate(data[k], lang)
    return out
  }
  return data
}
