import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Layers, Maximize2, ScanEye, UserCircle2, UserCog, Users2, X } from 'lucide-react'
import { useDeepT, useT } from '../../context/SettingsContext'
import { ink } from '../../lib/accent'

/* ═══ Galerie de captures — PFE ADAS/DMS ═══ */
export const PFE_ROLES = [
  { k: 'tous', l: 'Toutes', icon: ScanEye, color: '#a78bfa' },
  { k: 'admin', l: 'Administrateur', icon: UserCog, color: '#a78bfa' },
  { k: 'gestionnaire', l: 'Gestionnaire', icon: Users2, color: '#22d3ee' },
  { k: 'conducteur', l: 'Conducteur', icon: UserCircle2, color: '#fb7185' },
  { k: 'commun', l: 'Commun', icon: Layers, color: '#2dd4bf' },
]

export default function ScreenshotGallery({ screenshots, reduced }) {
  const t = useT()
  const PFE_ROLES_T = useDeepT(PFE_ROLES)
  const [cat, setCat] = useState('tous')
  const [lightbox, setLightbox] = useState(null)
  const filtered = cat === 'tous' ? screenshots : screenshots.filter((s) => s[2] === cat)
  const roleColor = (k) => PFE_ROLES_T.find((r) => r.k === k)?.color || '#a78bfa'

  useEffect(() => {
    if (lightbox === null) return
    const k = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); setLightbox(null) }
      if (e.key === 'ArrowRight') setLightbox((i) => (i + 1) % filtered.length)
      if (e.key === 'ArrowLeft') setLightbox((i) => (i - 1 + filtered.length) % filtered.length)
    }
    window.addEventListener('keydown', k, true)
    return () => window.removeEventListener('keydown', k, true)
  }, [lightbox, filtered.length])

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-1.5" role="group" aria-label={t('Filtrer les captures par rôle')}>
        {PFE_ROLES_T.map((r) => {
          const count = r.k === 'tous' ? screenshots.length : screenshots.filter((s) => s[2] === r.k).length
          if (r.k !== 'tous' && !count) return null
          return (
            <button key={r.k} type="button" aria-pressed={cat === r.k} onClick={() => { setCat(r.k); setLightbox(null) }}
              className="relative flex items-center gap-1.5 overflow-hidden rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200"
              style={{ color: cat === r.k ? '#fff' : 'var(--n-9ca3af)', background: cat === r.k ? 'transparent' : 'rgb(var(--fg)/calc(.04*var(--fk)))' }}>
              {cat === r.k && (
                <motion.div layoutId="pfe-role-filter" className="absolute inset-0"
                  style={{ background: `linear-gradient(90deg,${r.color}dd,${r.color}99)` }}
                  transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <r.icon size={13} />{r.l}
                <span className="rounded-full bg-black/25 px-1.5 text-[10px]">{count}</span>
              </span>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {filtered.map(([src, label, c], i) => (
          <motion.button key={src} type="button" onClick={() => setLightbox(i)}
            initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: reduced ? 0 : i * 0.02 }}
            className="on-dark group relative overflow-hidden rounded-xl border text-left transition-shadow duration-300 hover:shadow-lg"
            style={{ borderColor: `${roleColor(c)}35` }}>
            <img src={src} alt={label} loading="lazy" decoding="async" className="h-32 w-full object-cover object-top sm:h-36" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-2">
              <span className="mb-1 inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide"
                style={{ background: `${roleColor(c)}2a`, color: ink(roleColor(c)) }}>{PFE_ROLES_T.find((r) => r.k === c)?.l}</span>
              <p className="text-[11px] font-medium leading-tight text-white">{label}</p>
            </div>
            <div className="absolute right-1.5 top-1.5 rounded-lg bg-black/40 p-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <Maximize2 size={12} className="text-white" />
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {lightbox !== null && filtered[lightbox] && (
          <motion.div role="dialog" aria-modal="true" aria-label={t('Capture en plein écran')} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
            className="on-dark fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4" onClick={() => setLightbox(null)}>
            <button onClick={() => setLightbox(null)} aria-label={t('Fermer')} className="absolute right-5 top-5 rounded-xl border border-white/10 bg-white/5 p-2.5 text-white transition hover:bg-white/10"><X size={20} /></button>
            <button onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + filtered.length) % filtered.length) }} aria-label={t('Précédent')}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-white/5 p-2.5 text-white transition hover:bg-white/15 md:left-6"><ChevronLeft size={22} /></button>
            <button onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % filtered.length) }} aria-label={t('Suivant')}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-white/5 p-2.5 text-white transition hover:bg-white/15 md:right-6"><ChevronRight size={22} /></button>
            <div onClick={(e) => e.stopPropagation()} className="flex max-h-[88vh] max-w-4xl flex-col items-center gap-4">
              <img src={filtered[lightbox][0]} alt={filtered[lightbox][1]} className="max-h-[75vh] rounded-xl border border-white/10 object-contain shadow-2xl" />
              <div className="flex flex-wrap items-center justify-center gap-3 text-center">
                <span className="rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide"
                  style={{ background: `${roleColor(filtered[lightbox][2])}2a`, color: ink(roleColor(filtered[lightbox][2])) }}>{PFE_ROLES_T.find((r) => r.k === filtered[lightbox][2])?.l}</span>
                <p className="text-sm font-medium text-white">{filtered[lightbox][1]}</p>
                <span className="font-mono text-xs text-gray-500">{lightbox + 1}/{filtered.length}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
