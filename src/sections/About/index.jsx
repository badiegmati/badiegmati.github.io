import { motion, useReducedMotion } from 'framer-motion'
import { Code2, Globe, GraduationCap, MapPin, Sparkles, Star, Target } from 'lucide-react'
import StyleInject from '../../components/common/StyleInject'
import { useDeepT, useT } from '../../context/SettingsContext'
import { EASE_EXPO } from '../../lib/easing'
import EducationCard from './EducationCard'
import InterestCard from './InterestCard'
import LanguageCard from './LanguageCard'
import SectionTitle from './SectionTitle'
import SoftSkillBar from './SoftSkillBar'
import StatBadge from './StatBadge'
import { EDUCATION as RAW_EDUCATION, INTERESTS as RAW_INTERESTS, LANGUAGES as RAW_LANGUAGES, SOFT_SKILLS as RAW_SOFT_SKILLS } from './data'
import { fadeUp, stagger } from './motion'
import { STYLES } from './styles'

/* ═══════════════════════════════════════════════════════════
   ABOUT — MAIN COMPONENT
═══════════════════════════════════════════════════════════ */
export default function About() {
  const t = useT()
  const LANGUAGES = useDeepT(RAW_LANGUAGES)
  const EDUCATION = useDeepT(RAW_EDUCATION)
  const INTERESTS = useDeepT(RAW_INTERESTS)
  const SOFT_SKILLS = useDeepT(RAW_SOFT_SKILLS)
  const reduced = useReducedMotion()

  const statsRaw = [
    { value: '17/20', label: 'Mention Très Bien', gradient: 'from-yellow-400 to-orange-400', gradientRaw: '#fbbf24,#f97316' },
    { value: '3+',    label: 'Projets majeurs',   gradient: 'from-blue-400 to-cyan-400',     gradientRaw: '#60a5fa,#22d3ee' },
    { value: '2023',  label: 'Début formation',   gradient: 'from-purple-400 to-pink-400',   gradientRaw: '#c084fc,#f472b6' },
    { value: '3',     label: 'Langues',           gradient: 'from-emerald-400 to-teal-400',  gradientRaw: '#34d399,#14b8a6' },
  ]
  const stats = useDeepT(statsRaw)

  return (
    <>
      <StyleInject id="ab-pro-v1" css={STYLES} />

      <section
        id="about"
        className="relative py-36 overflow-hidden"
        style={{
          /*
           * ── Fond identique Skills.jsx ──
           * Transparent → laisse GlobalBackground (canvas fixed) visible
           * Légère couche sombre pour lisibilité du contenu
           */
          background: 'linear-gradient(180deg,rgb(var(--s-base)/0) 0%,rgb(var(--s-base)/.55) 40%,rgb(var(--s-base)/.62) 100%)',
        }}
      >
        {/* ── Dot grid — identique Skills.jsx ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            backgroundImage: 'radial-gradient(circle,rgba(148,163,184,.038) 1px,transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* ── Vignette — identique Skills.jsx ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background: 'radial-gradient(ellipse 82% 68% at 50% 50%,transparent 38%,rgb(var(--s-base)/.52) 100%)',
          }}
        />

        {/* ── Ambient orbs — pattern identique Skills.jsx ── */}
        <div
          className={`ab-orb-a absolute -top-32 -left-32 w-[380px] h-[380px]
                      rounded-full blur-[88px] opacity-[0.06] pointer-events-none`}
          style={{ background: 'radial-gradient(circle,#1e40af,#6d28d9)' }}
          aria-hidden="true"
        />
        <div
          className={`ab-orb-b absolute -bottom-32 -right-32 w-[320px] h-[320px]
                      rounded-full blur-[88px] opacity-[0.05] pointer-events-none`}
          style={{ background: 'radial-gradient(circle,#7c3aed,#0891b2)' }}
          aria-hidden="true"
        />

        <div className="container relative mx-auto px-4 md:px-10 z-10 max-w-[1400px]">

          {/* ── HEADER ── */}
          <motion.div
            initial="hidden" whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.13 } } }}
            className="text-center mb-24"
          >
            {/* Badge — Sparkles avec classes CSS (pattern identique Skills sk-spin/sk-spin-r) */}
            <motion.div variants={fadeUp}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full mb-10
                         border border-blue-500/18 bg-blue-500/[0.055] backdrop-blur-xl
                         text-blue-400 text-[10px] font-black uppercase tracking-[0.24em]
                         shadow-xl shadow-blue-900/20"
            >
              <Sparkles size={11} className={reduced ? '' : 'ab-spin'} />
              {t('Qui suis-je')}
              <Sparkles size={11} className={reduced ? '' : 'ab-spin-r'} />
            </motion.div>

            {/* Title — classe ab-gt (pattern identique sk-gt) */}
            <motion.h2 variants={fadeUp}
              className="text-5xl sm:text-6xl md:text-[88px] font-black tracking-tight mb-6 leading-[1.01]"
            >
              <span className="text-white">{t('À')}{' '}</span>
              <span className="relative inline-block">
                <span
                  className={reduced ? 'text-transparent bg-clip-text' : 'ab-gt'}
                  style={{
                    backgroundImage: 'linear-gradient(90deg,#60a5fa 0%,#a78bfa 30%,#f472b6 60%,#60a5fa 100%)',
                  }}
                >
                  {t('Propos')}
                </span>
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  whileInView={{ scaleX: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7, duration: 1.2, ease: EASE_EXPO }}
                  style={{ originX: 0.5 }}
                  className="absolute -bottom-3 left-0 right-0 h-[2px] rounded-full
                             bg-gradient-to-r from-transparent via-violet-400/75 to-transparent blur-sm"
                />
              </span>
              <span className="text-white">{' '}{t('de Moi')}</span>
            </motion.h2>

            <motion.p variants={fadeUp}
              className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed"
            >
              {t('Passionné par la création de')}{' '}
              <span className="text-white font-semibold">{t('solutions innovantes')}</span> {t("et l'exploration des")}{' '}
              <span className="font-semibold"
                style={{ background: 'linear-gradient(90deg,#a78bfa,#818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {t('technologies émergentes')}
              </span>
            </motion.p>

            {/* Divider — pattern identique Skills footer divider */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.55, duration: 1.1, ease: EASE_EXPO }}
              className="mt-12 mx-auto flex items-center gap-4 max-w-[200px]"
            >
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-indigo-500/28 to-transparent" />
              {/* Star avec classe CSS (pattern identique sk-spin) */}
              <Star size={13} className={`text-blue-400/52 flex-shrink-0 ${reduced ? '' : 'ab-spin-slow'}`} />
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-violet-500/28 to-transparent" />
            </motion.div>
          </motion.div>

          {/* ── STATS ── */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            {stats.map((s, i) => (
              <StatBadge key={i} {...s} delay={i * 0.09} reduced={reduced} />
            ))}
          </div>

          {/* ── MAIN GRID ── */}
          <div className="grid xl:grid-cols-3 gap-8">

            {/* Colonne 1 */}
            <div className="xl:col-span-1 space-y-8">
              <motion.div
                initial="hidden" whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={stagger(0.1, 0.15)}
                className="space-y-3"
              >
                <SectionTitle
                  icon={GraduationCap} title={t('Parcours Académique')} sub={t('Formation & Diplômes')}
                  gradient="from-blue-400 to-purple-500" iconGradient="from-blue-500 to-purple-600"
                />
                {EDUCATION.map((item, i) => (
                  <EducationCard key={i} item={item} index={i} reduced={reduced} />
                ))}
                <motion.div variants={fadeUp}
                  whileHover={reduced ? {} : { x: 4 }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border
                             border-white/[0.07] transition-all duration-300 cursor-default"
                  style={{ background: 'rgb(var(--fg)/calc(0.03*var(--fk)))', backdropFilter: 'blur(16px)' }}
                >
                  <MapPin size={14} className="text-red-400" />
                  <span className="text-gray-300 text-sm">{t('Bouargoub, Nabeul, Tunisie')}</span>
                </motion.div>
              </motion.div>

              <motion.div
                initial="hidden" whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={stagger(0.1, 0.12)}
                className="relative p-6 rounded-2xl border border-white/[0.06] space-y-4"
                style={{
                  background: 'linear-gradient(145deg,rgb(var(--s-1)/0.92) 0%,rgb(var(--s-2)/0.96) 100%)',
                  backdropFilter: 'blur(24px)',
                }}
              >
                <SectionTitle
                  icon={Target} title={t('Compétences Transversales')} sub={t('Soft skills & mindset')}
                  gradient="from-amber-400 to-orange-400" iconGradient="from-amber-500 to-orange-500"
                />
                {SOFT_SKILLS.map((s, i) => (
                  <SoftSkillBar key={i} skill={s} index={i} reduced={reduced} />
                ))}
              </motion.div>
            </div>

            {/* Colonne 2 */}
            <div className="xl:col-span-2 space-y-8">
              <motion.div
                initial="hidden" whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={stagger(0.1, 0.12)}
              >
                <SectionTitle
                  icon={Globe} title={t('Langues Maîtrisées')} sub={t('Compétences linguistiques')}
                  gradient="from-emerald-400 to-cyan-400" iconGradient="from-emerald-500 to-cyan-500"
                />
                <div className="grid sm:grid-cols-3 gap-4">
                  {LANGUAGES.map((lang, i) => (
                    <LanguageCard key={i} lang={lang} index={i} reduced={reduced} />
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial="hidden" whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={stagger(0.1, 0.1)}
              >
                <SectionTitle
                  icon={Code2} title={t("Centres d'Intérêt & Spécialisations")} sub={t('Domaines de passion technique')}
                  gradient="from-purple-400 to-pink-400" iconGradient="from-purple-500 to-pink-500"
                />
                <div className="grid sm:grid-cols-1 gap-3">
                  {INTERESTS.map((item, i) => (
                    <InterestCard key={i} item={item} index={i} reduced={reduced} />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* ── Footer divider — identique Skills.jsx ── */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.82, ease: EASE_EXPO }}
            className="mt-16 mx-auto flex items-center gap-3 max-w-[130px]"
          >
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-indigo-500/22 to-transparent" />
            <Star size={9} className={`text-indigo-400/32 flex-shrink-0 ${reduced ? '' : 'ab-spin'}`} />
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-violet-500/22 to-transparent" />
          </motion.div>
        </div>
      </section>
    </>
  )
}
