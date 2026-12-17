import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Sparkles, Star } from 'lucide-react'
import StyleInject from '../../components/common/StyleInject'
import { useDeepT, useT } from '../../context/SettingsContext'
import DetailModal from './DetailModal'
import ProjectCard from './ProjectCard'
import StatCard from './StatCard'
import { PROJECTS as RAW_PROJECTS } from './data'
import { fadeUp, stagger } from './motion'
import { STYLES } from './styles'

/* ═══ Composant principal ═══ */
export default function Projects() {
  const t = useT()
  const PROJECTS = useDeepT(RAW_PROJECTS)
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(null)
  const [filter, setFilter] = useState('phares')
  const close = useMemo(() => () => setOpen(null), [])

  const visible = filter === 'tous' ? PROJECTS : PROJECTS.filter((p) => p.featured)
  const tabs = [{ k: 'phares', l: `${t('Projets phares')} (${PROJECTS.filter((p) => p.featured).length})` }, { k: 'tous', l: `${t('Tous')} (${PROJECTS.length})` }]
  const stats = [
    { v: `${PROJECTS.length}+`, l: t('Projets réalisés'), g: 'from-blue-400 to-cyan-400' },
    { v: '10+', l: t('Technologies maîtrisées'), g: 'from-purple-400 to-pink-400' },
    { v: t('Full-Stack · IA'), l: t('Spécialités'), g: 'from-violet-400 to-indigo-400' },
    { v: '17/20', l: t('Mention Très Bien'), g: 'from-amber-400 to-orange-400' },
  ]
  const star = (cls) => <Star size={13} className={`flex-shrink-0 text-blue-400/50 ${reduced ? '' : cls}`} />

  return (
    <>
      <StyleInject id="pj-pro-v5" css={STYLES} />
      <section id="projects" className="relative overflow-hidden py-20 sm:py-28 lg:py-36" style={{ background: 'linear-gradient(180deg,rgb(var(--s-base)/0) 0%,rgb(var(--s-base)/.55) 40%,rgb(var(--s-base)/.62) 100%)' }}>
        <div className="pointer-events-none absolute inset-0" aria-hidden="true" style={{ backgroundImage: 'radial-gradient(circle,rgba(148,163,184,.038) 1px,transparent 1px)', backgroundSize: '28px 28px' }} />
        <div className="pointer-events-none absolute inset-0" aria-hidden="true" style={{ background: 'radial-gradient(ellipse 82% 68% at 50% 50%,transparent 38%,rgb(var(--s-base)/.52) 100%)' }} />

        <div className="container relative z-10 mx-auto max-w-[1400px] px-4 md:px-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={stagger(0, 0.08)} className="mb-24 text-center">
            <motion.div variants={fadeUp} className="mb-10 inline-flex items-center gap-2.5 rounded-full border border-blue-500/20 bg-blue-500/[0.055] px-5 py-2.5 text-[10px] font-black uppercase tracking-[0.24em] text-blue-400 shadow-xl shadow-blue-900/20 backdrop-blur-xl">
              <Sparkles size={11} className={reduced ? '' : 'pj-spin'} />{t('Portfolio')}<Sparkles size={11} className={reduced ? '' : 'pj-spin-r'} />
            </motion.div>
            <motion.h2 variants={fadeUp} className="mb-6 text-[length:clamp(2.5rem,calc(9vw_+_0.5rem),5.5rem)] font-black leading-[1.05] tracking-tight">
              <span className="text-white">{t('Mes')}{' '}</span>
              <span className="relative inline-block">
                <span className={reduced ? 'bg-clip-text text-transparent' : 'pj-gt'} style={{ backgroundImage: 'linear-gradient(90deg,#60a5fa 0%,#a78bfa 30%,#f472b6 60%,#60a5fa 100%)' }}>{t('Projets')}</span>
                <span className="absolute -bottom-3 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-violet-400/75 to-transparent blur-sm" />
              </span>
            </motion.h2>
            <motion.p variants={fadeUp} className="mx-auto max-w-2xl text-base leading-relaxed text-gray-400 md:text-lg">
              {t('Une sélection de projets qui démontrent mes compétences en')} <span className="font-semibold text-white">{t('développement Full-Stack')}</span> {t("et ma passion pour l'")}
              <span className="font-semibold" style={{ background: 'linear-gradient(90deg,#a78bfa,#818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{t('innovation')}</span>
            </motion.p>
            <motion.div variants={fadeUp} className="mx-auto mt-12 flex max-w-[200px] items-center gap-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />{star('pj-spin')}<div className="h-px flex-1 bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
            </motion.div>
          </motion.div>

          <div className="mb-14 flex justify-center">
            <div className="inline-flex gap-1 rounded-full border border-white/[0.07] p-1.5 backdrop-blur-xl" style={{ background: 'rgb(var(--s-1)/.8)' }} role="tablist" aria-label={t('Filtrer les projets')}>
              {tabs.map((t) => (
                <button key={t.k} role="tab" aria-selected={filter === t.k} onClick={() => setFilter(t.k)}
                  className={`relative rounded-full px-6 py-2.5 text-sm font-semibold transition-colors duration-200 ${filter === t.k ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}>
                  {filter === t.k && <motion.div layoutId="proj-filter" className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-purple-600" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span className="relative z-10">{t.l}</span>
                </button>
              ))}
            </div>
          </div>

          <div key={filter} className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {visible.map((p) => <ProjectCard key={p.id} project={p} reduced={reduced} onOpen={setOpen} />)}
          </div>

          <div className="mt-20 border-t border-white/[0.05] pt-12">
            <div className="grid grid-cols-2 gap-5 md:grid-cols-4">{stats.map((s, i) => <StatCard key={s.l} s={s} i={i} reduced={reduced} />)}</div>
          </div>

          <div className="mx-auto mt-16 flex max-w-[130px] items-center gap-3">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-indigo-500/25 to-transparent" />{star('pj-spin-r')}<div className="h-px flex-1 bg-gradient-to-r from-transparent via-violet-500/25 to-transparent" />
          </div>
        </div>

        <DetailModal project={open} onClose={close} reduced={reduced} />
      </section>
    </>
  )
}
