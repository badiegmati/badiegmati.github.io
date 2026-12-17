import { useEffect, useRef, useState } from 'react'
import useVisible from '../../hooks/useVisible'
import { AnimatePresence, motion } from 'framer-motion'
import { Lock, Maximize2 } from 'lucide-react'
import { useT } from '../../context/SettingsContext'

/* ═══ Aperçu « fenêtre de navigateur » (simple fondu entre captures) ═══ */
export default function BrowserPreview({ shots, color, demo, reduced, onOpen }) {
  const t = useT()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const rootRef = useRef(null)
  const inView = useVisible(rootRef, '100px')       // le diaporama ne tourne que lorsqu'il est visible
  useEffect(() => {
    if (reduced || paused || !inView || shots.length < 2) return
    const t = setInterval(() => setI((v) => (v + 1) % shots.length), 4200)
    return () => clearInterval(t)
  }, [reduced, paused, inView, shots.length])
  const host = demo ? demo.replace(/^https?:\/\//, '').replace(/\/.*$/, '') : 'application locale'
  const [src, label] = shots[i]
  return (
    <div ref={rootRef} className="mb-6" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="overflow-hidden rounded-xl border" style={{ borderColor: `${color}38`, background: 'rgb(var(--s-2)/.7)' }}>
        <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.03] px-3 py-2">
          <span className="flex gap-1.5" aria-hidden="true"><i className="h-2 w-2 rounded-full bg-red-400/70" /><i className="h-2 w-2 rounded-full bg-amber-300/70" /><i className="h-2 w-2 rounded-full bg-emerald-400/70" /></span>
          <span className="mx-auto flex max-w-[70%] flex-1 items-center justify-center gap-1.5 truncate rounded-md bg-black/30 px-3 py-0.5 text-[10px] text-gray-500"><Lock size={9} aria-hidden="true" />{host}</span>
        </div>
        <div className="group/shot relative h-48 overflow-hidden sm:h-60">
          <AnimatePresence initial={false}>
            <motion.img key={src} src={src} alt={label} loading="lazy" decoding="async" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
              className="absolute inset-0 h-full w-full object-cover object-top" />
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/85 to-transparent" aria-hidden="true" />
          <div className="on-dark absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3">
            <p className="text-[11px] font-medium leading-tight text-white">{label}</p>
            <div className="flex items-center gap-0.5">
              {shots.map(([, l], k) => (
                <button key={l} type="button" onClick={() => setI(k)} aria-label={`${t('Afficher la capture :')} ${l}`} aria-current={k === i} className="flex h-6 w-5 items-center justify-center">
                  <span className="block h-1.5 rounded-full transition-all duration-300" style={{ width: k === i ? 18 : 6, background: k === i ? color : 'rgb(var(--fg)/calc(.35*var(--fk)))' }} />
                </button>
              ))}
            </div>
          </div>
          {onOpen && (
            <button type="button" onClick={onOpen} aria-label={t('Ouvrir le détail du projet et toutes les captures')}
              className="on-dark absolute right-2 top-2 rounded-lg bg-black/45 p-1.5 text-white opacity-0 transition-opacity duration-200 focus-visible:opacity-100 group-hover/shot:opacity-100"><Maximize2 size={13} /></button>
          )}
        </div>
      </div>
    </div>
  )
}
