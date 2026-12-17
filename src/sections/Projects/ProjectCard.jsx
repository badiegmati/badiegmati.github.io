import { motion } from 'framer-motion'
import { ArrowUpRight, Box, Cpu, Eye, Github, Server, Star, TrendingUp, Zap } from 'lucide-react'
import { useT } from '../../context/SettingsContext'
import { ink } from '../../lib/accent'
import { EASE } from '../../lib/easing'
import BrowserPreview from './BrowserPreview'
import Cube from './Cube'

/* ═══ Carte projet — animation simplifiée ═══ */
export default function ProjectCard({ project: p, reduced, onOpen }) {
  const t = useT()
  const Icon = p.icon
  const btn = 'flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-200'
  const ribbonBg = p.kind === 'pfe' ? 'linear-gradient(90deg,#7c3aed,#4f46e5)' : p.cube ? 'linear-gradient(90deg,#6366f1,#8b5cf6,#06b6d4)' : p.kind === 'crypto' ? 'linear-gradient(90deg,#06b6d4,#3b82f6,#6366f1)' : p.kind === 'adas' ? 'linear-gradient(90deg,#14b8a6,#10b981,#22c55e)' : 'linear-gradient(90deg,#3b82f6,#6366f1,#06b6d4)'
  const Label = ({ icon: I, children }) => <div className="mb-3 flex items-center gap-2"><I size={13} style={{ color: ink(p.color) }} /><span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">{children}</span></div>

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: EASE }}
      className={`relative flex h-full flex-col ${p.wide ? 'lg:col-span-2' : ''}`}>
      <div className="pj-box relative flex h-full flex-col overflow-hidden rounded-2xl border"
        style={{ '--hc': `${p.color}80`, '--gl': `${p.color}2e`, borderColor: `${p.color}33`, boxShadow: `0 20px 50px ${p.color}14`,
          background: `linear-gradient(145deg,${p.color}${p.wide || p.cube || p.highlight ? '22' : '0d'} 0%,rgb(var(--s-1)/.95) 55%,rgb(var(--s-2)/.98) 100%)` }}>
        <div className={`absolute left-0 right-0 top-0 h-px bg-gradient-to-r ${p.gradient}`} />

        <div className="flex flex-wrap items-start justify-between gap-x-2 gap-y-2 pt-4 sm:contents">
        {p.ribbon ? (
          <div className="on-dark relative z-10 flex items-center gap-1.5 rounded-r-full py-1 pl-4 pr-3 text-xs font-bold text-white shadow-lg sm:absolute sm:left-0 sm:top-5" style={{ background: ribbonBg }}>
            {p.kind === 'pfe' ? <Star size={11} fill="white" /> : p.cube ? <Box size={11} /> : p.kind === 'crypto' ? <TrendingUp size={11} /> : p.kind === 'adas' ? <Eye size={11} /> : <Server size={11} />}{p.ribbon}
          </div>
        ) : <span className="sm:hidden" />}
        <span className="relative z-10 mr-3 ml-auto inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold leading-tight sm:absolute sm:right-4 sm:top-4 sm:m-0 sm:max-w-none sm:whitespace-nowrap sm:text-xs"
          style={{ color: ink(p.color), borderColor: `${p.color}55`, background: `${p.color}22` }}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: p.color }} />{p.status}
        </span>
        </div>

        <div className={`flex flex-1 flex-col p-5 sm:p-7 pt-5 ${p.ribbon ? 'sm:pt-14' : 'sm:pt-12'}`}>
          <div className="mb-6 flex items-start gap-4 max-sm:flex-wrap max-sm:items-center sm:pr-28">
            <div className="relative flex-shrink-0">
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${p.gradient} opacity-30 blur-md`} />
              {p.cube
                ? <div className="relative rounded-2xl bg-gradient-to-br from-indigo-900/60 to-indigo-800/40 p-2.5 shadow-xl sm:p-3 ring-1 ring-indigo-500/30"><Cube s={52} /></div>
                : <div className={`relative rounded-2xl bg-gradient-to-br ${p.gradient} p-3 shadow-xl ring-1 ring-white/15 sm:p-4`}><Icon className="text-white" size={26} /></div>}
            </div>
            <div className="min-w-0 flex-1 max-sm:contents">
              <h3 className="mb-1.5 min-w-0 text-[1.0625rem] font-bold leading-tight text-white max-sm:mb-0 max-sm:flex-1 sm:text-xl">{p.title}</h3>
              <p className="text-sm leading-relaxed text-gray-400 max-sm:mt-1 max-sm:basis-full">{p.description}</p>
            </div>
          </div>

          {p.previews && <BrowserPreview shots={p.previews} color={p.color} demo={p.demo} reduced={reduced} onOpen={p.modal ? () => onOpen(p) : undefined} />}

          <div className={`mb-6 grid grid-cols-1 items-start gap-6 ${p.wide ? 'lg:grid-cols-2' : ''}`}>
            <div className="space-y-5">
              <div>
                <Label icon={Cpu}>{t('Stack technique')}</Label>
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => <span key={t} className="rounded-lg border border-white/[0.08] bg-white/[0.05] px-2.5 py-1 text-xs font-medium text-gray-300">{t}</span>)}
                </div>
              </div>
              <div>
                <Label icon={Zap}>{t('Fonctionnalités')}</Label>
                <ul className="space-y-1.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-400">
                      <div className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-r ${p.gradient}`} />{f}
                    </li>
                  ))}
                </ul>
              </div>
              {p.chips && (
                <div className="flex flex-wrap gap-2">
                  {p.chips.map(([I, l, c]) => <div key={l} className="flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium" style={{ borderColor: `${c}28`, background: `${c}0a`, color: ink(c) }}><I size={11} />{l}</div>)}
                </div>
              )}
            </div>

            {p.side && (
              <div className="grid grid-cols-2 gap-2">
                {p.side.map(([v, l]) => (
                  <div key={l} className="rounded-xl border border-white/[0.06] p-4 text-center" style={{ background: 'rgb(var(--fg)/calc(.03*var(--fk)))' }}>
                    <div className="text-xl font-black" style={{ color: ink(p.color) }}>{v}</div><div className="text-[11px] text-gray-500">{l}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-auto flex flex-wrap gap-2.5">
            {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer" className={`${btn} border border-white/[0.08] bg-white/[0.05] text-white hover:bg-white/[0.1]`}><Github size={16} />{t('Code')}</a>}
            {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className={`${btn} bg-gradient-to-r ${p.gradient} text-white shadow-lg hover:brightness-110`}><Eye size={16} />{t('Démo Live')}<ArrowUpRight size={14} /></a>}
            {p.modal && <button type="button" onClick={() => onOpen(p)} className={`${btn} border text-white hover:brightness-125`} style={{ borderColor: `${p.color}55`, background: `${p.color}26` }}>
              {p.cube ? <Box size={16} /> : <Cpu size={16} />}{p.kind ? t('Architecture') : p.cube ? t('Voir le projet') : t('Voir Démo')}</button>}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
