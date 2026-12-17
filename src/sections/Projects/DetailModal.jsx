import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Activity, ArrowUpRight, Camera, Download, Eye, Github, MousePointer2, Terminal, X } from 'lucide-react'
import { useDeepT, useT } from '../../context/SettingsContext'
import { ink } from '../../lib/accent'
import { EASE } from '../../lib/easing'
import Cube, { FACES as RAW_FACES } from './Cube'
import ScreenshotGallery from './ScreenshotGallery'
import Showcase from './Showcase'

/* ═══ Modal détaillé ═══ */
export default function DetailModal({ project, onClose, reduced }) {
  const t = useT()
  const FACES = useDeepT(RAW_FACES)
  const m = project?.modal
  const closeRef = useRef(null)
  useEffect(() => {
    if (!project) return
    const prev = document.activeElement
    const t = setTimeout(() => closeRef.current?.focus(), 80)
    document.body.style.overflow = 'hidden'
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => { clearTimeout(t); prev?.focus?.(); document.body.style.overflow = ''; window.removeEventListener('keydown', k) }
  }, [project, onClose])

  const act = 'flex min-w-[150px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.05] px-5 py-3 text-sm font-medium text-white transition hover:bg-white/[0.09]'
  return (
    <AnimatePresence>
      {project && m && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl" onClick={onClose}>
          <motion.div role="dialog" aria-modal="true" aria-label={project.title}
            initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.25, ease: EASE }}
            className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border shadow-2xl"
            style={{ borderColor: `${project.color}45`, boxShadow: `0 40px 120px ${project.color}2e`,
              background: `linear-gradient(145deg,${project.color}16 0%,rgb(var(--s-1)/.97) 45%,rgb(var(--s-2)/.99) 100%)` }}
            onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b p-6 backdrop-blur-2xl" style={{ borderColor: `${project.color}30`, background: 'rgb(var(--s-2)/.94)' }}>
              <div className="flex items-center gap-4">
                {project.cube ? <Cube s={44} /> : <div className={`rounded-xl bg-gradient-to-br ${project.gradient} p-2.5`}><project.icon className="text-white" size={22} /></div>}
                <div><h3 className="text-lg font-bold leading-tight text-white">{project.title}</h3><p className="mt-0.5 text-xs text-gray-400">{m.sub}</p></div>
              </div>
              <button ref={closeRef} onClick={onClose} aria-label={t('Fermer')} className="flex-shrink-0 rounded-xl border border-white/[0.08] bg-white/[0.05] p-2 text-gray-400 transition hover:bg-white/[0.09] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"><X size={18} /></button>
            </div>

            <div className="space-y-9 p-8">
              {m.hero === 'cube' ? (
                <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
                  <div className="flex flex-col items-center gap-6">
                    <div className="relative flex h-44 items-center justify-center">
                      <div className="absolute h-28 w-28 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle,rgba(99,102,241,.4),rgba(6,182,212,.2),transparent)' }} />
                      <Cube s={110} />
                    </div>
                    <div className="grid w-full max-w-[220px] grid-cols-3 gap-2">
                      {FACES.map(([c, n]) => <div key={n} className="flex items-center gap-1.5 rounded-lg border border-white/[0.06] px-2 py-1.5" style={{ background: 'rgb(var(--fg)/calc(.03*var(--fk)))' }}><div className="h-3 w-3 flex-shrink-0 rounded-sm" style={{ background: c }} /><span className="text-[10px] text-gray-400">{n}</span></div>)}
                    </div>
                  </div>
                  <div className="space-y-5">
                    <p className="text-sm leading-relaxed text-gray-300">{m.intro}</p>
                    {m.keys && (
                      <div className="rounded-xl border border-white/[0.06] p-4" style={{ background: 'rgb(var(--fg)/calc(.02*var(--fk)))' }}>
                        <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-300"><MousePointer2 size={13} className="text-indigo-400" />{t('Contrôles clavier')}</div>
                        <div className="grid grid-cols-2 gap-1.5">{m.keys.map(([k, v]) => <div key={k} className="flex items-center gap-2"><kbd className="rounded-md border border-white/[0.12] bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">{k}</kbd><span className="text-[11px] text-gray-500">{v}</span></div>)}</div>
                      </div>
                    )}
                  </div>
                </div>
              ) : <p className="text-sm leading-relaxed text-gray-300">{m.intro}</p>}

              {m.screenshots && (
                <div>
                  <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-white"><Camera size={16} style={{ color: ink(project.color) }} />{t("Captures d'écran de l'application")}</div>
                  <ScreenshotGallery screenshots={m.screenshots} reduced={reduced} />
                </div>
              )}

              {['fleet', 'crypto', 'adas'].includes(project.kind) && <Showcase project={project} reduced={reduced} />}

              {m.images && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {m.images.map(([src, label]) => (
                    <div key={label} className="relative overflow-hidden rounded-xl border border-white/[0.07]">
                      <img src={src} alt={label} loading="lazy" decoding="async" className="h-56 w-full object-cover" />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-sm font-medium text-white">{label}</div>
                    </div>
                  ))}
                </div>
              )}

              <div>
                <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-white"><Activity size={16} style={{ color: ink(project.color) }} />{m.title1}</div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {m.blocks.map(([t, Ic, c, d]) => (
                    <div key={t} className="rounded-xl border p-4" style={{ borderColor: `${c}30`, background: `${c}0a` }}>
                      <div className="mb-2 flex items-center gap-2"><Ic size={15} style={{ color: ink(c) }} /><span className="text-sm font-semibold" style={{ color: ink(c) }}>{t}</span></div>
                      <p className="text-xs leading-relaxed text-gray-400">{d}</p>
                    </div>
                  ))}
                </div>
              </div>

              {m.metrics.length > 0 && (
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {m.metrics.map(([v, l]) => (
                    <div key={l} className="rounded-xl border border-white/[0.06] p-4 text-center" style={{ background: 'rgb(var(--fg)/calc(.03*var(--fk)))' }}>
                      <div className="mb-1 text-lg font-black" style={{ color: ink(project.color) }}>{v}</div><div className="text-[11px] leading-tight text-gray-500">{l}</div>
                    </div>
                  ))}
                </div>
              )}

              {m.steps && (
                <div>
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white"><Terminal className="text-emerald-400" size={16} />{t('Installation locale')}</div>
                  <div className="overflow-x-auto rounded-xl border border-white/[0.05] p-5 font-mono" style={{ background: 'rgb(var(--s-2)/.85)' }}>
                    {m.steps.map((s) => <div key={s} className="whitespace-nowrap text-xs leading-6 text-emerald-400"><span className="mr-2 select-none text-gray-600">$</span>{s}</div>)}
                  </div>
                </div>
              )}
              {m.note && <div className="rounded-xl border border-white/[0.06] p-4 text-xs leading-relaxed text-gray-400" style={{ background: 'rgb(var(--fg)/calc(.02*var(--fk)))' }}>{m.note}</div>}

              <div className="flex flex-wrap gap-3 border-t border-white/[0.05] pt-3">
                {project.code && <a href={project.code} target="_blank" rel="noopener noreferrer" className={act}><Github size={17} />{t('Code source')}</a>}
                {m.links.map(([l, h]) => <a key={l} href={h} target="_blank" rel="noopener noreferrer" className={act}>{l === t('Télécharger') ? <Download size={17} /> : null}{l}{l !== t('Télécharger') && <ArrowUpRight size={14} />}</a>)}
                {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className={`${act} border-0 bg-gradient-to-r ${project.gradient} shadow-lg`}><Eye size={17} />{t('Démo live')}<ArrowUpRight size={14} /></a>}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
