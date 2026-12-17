import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Brain, Code, Globe, Layers, Sparkles, Star, Zap } from 'lucide-react'
import StyleInject from '../../components/common/StyleInject'
import { useDeepT, useT } from '../../context/SettingsContext'
import { EXPO } from '../../lib/easing'
import FilterBar from './FilterBar'
import SkillCard from './SkillCard'
import SkillCategory from './SkillCategory'
import StatCard from './StatCard'
import { CATEGORIES as RAW_CATEGORIES } from './data'
import { fadeDown, fadeUp, stagger } from './motion'
import { STYLES } from './styles'

/* ═══════════════════════════════════════════════════════════
   MAIN
═══════════════════════════════════════════════════════════ */
export default function Skills() {
  const t = useT()
  const CATEGORIES = useDeepT(RAW_CATEGORIES)
  const reduced = useReducedMotion()
  const [filter, setFilter] = useState("all")

  const categories = CATEGORIES

  const visible = filter === "all" ? categories : categories.filter(c => c.id === filter)
  const total   = useMemo(() => categories.reduce((s, c) => s + c.skills.length, 0), [categories])

  const statsRaw = useMemo(() => [
    {
      value: total, suffix: "+", label: "Technologies", sublabel: "maîtrisées",
      gradient: "from-blue-400 via-cyan-400 to-blue-500",
      gradientRaw: "#60a5fa, #22d3ee, #3b82f6",
      icon: Code, delay: 0.05, isText: false,
    },
    {
      value: categories.length, suffix: "", label: "Catégories", sublabel: "de compétences",
      gradient: "from-violet-400 via-purple-400 to-indigo-500",
      gradientRaw: "#a78bfa, #c084fc, #6366f1",
      icon: Layers, delay: 0.11, isText: false,
    },
    {
      value: "Full", suffix: "-Stack", label: "Expertise", sublabel: "front · back",
      gradient: "from-emerald-400 via-teal-400 to-cyan-500",
      gradientRaw: "#34d399, #2dd4bf, #06b6d4",
      icon: Globe, delay: 0.17, isText: true,
    },
    {
      value: "IA", suffix: " & ML", label: "Spécialité", sublabel: "Vision · LLM · Edge",
      gradient: "from-fuchsia-400 via-violet-400 to-indigo-500",
      gradientRaw: "#e879f9, #a78bfa, #6366f1",
      icon: Brain, delay: 0.23, isText: true,
    },
  ], [total, categories])
  const stats = useDeepT(statsRaw)

  return (
    <>
      <StyleInject id="sk-pro-v5" css={STYLES} />

      <section
        id="skills"
        className="relative py-16 sm:py-20 lg:py-24 overflow-hidden"
        style={{
          background: "linear-gradient(180deg,rgb(var(--s-base)/0) 0%,rgb(var(--s-base)/.55) 40%,rgb(var(--s-base)/.62) 100%)",
        }}
      >
        {/* Dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden
          style={{
            backgroundImage: "radial-gradient(circle,rgba(148,163,184,.038) 1px,transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden
          style={{
            background: "radial-gradient(ellipse 82% 68% at 50% 50%,transparent 38%,rgb(var(--s-base)/.52) 100%)",
          }}
        />

        {/* Ambient orbs */}
        <div
          className="sk-orb-a absolute -top-32 -left-32 w-[380px] h-[380px]
                     rounded-full blur-[88px] opacity-[0.06] pointer-events-none"
          style={{ background: "radial-gradient(circle,#1e40af,#6d28d9)" }}
          aria-hidden
        />
        <div
          className="sk-orb-b absolute -bottom-32 -right-32 w-[320px] h-[320px]
                     rounded-full blur-[88px] opacity-[0.05] pointer-events-none"
          style={{ background: "radial-gradient(circle,#7c3aed,#0891b2)" }}
          aria-hidden
        />

        <div className="container relative mx-auto px-4 md:px-8 z-10 max-w-[1280px]">

          {/* ── HEADER ── */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger(0.08)}
            className="text-center mb-12"
          >
            {/* Badge holographique */}
            <motion.div
              variants={fadeDown}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6
                         border border-indigo-500/[0.14] bg-indigo-500/[0.045]
                         backdrop-blur-xl text-indigo-300/90
                         text-[8.5px] font-black uppercase tracking-[0.28em]"
              style={{
                boxShadow: "0 0 18px rgba(99,102,241,.08), inset 0 1px 0 rgb(var(--fg)/calc(.04*var(--fk)))",
              }}
            >
              <Sparkles size={9} className={reduced ? "" : "sk-spin"}/>
              {t('Stack Technique')}
              <Sparkles size={9} className={reduced ? "" : "sk-spin-r"}/>
            </motion.div>

            {/* Title */}
            <motion.h2
              variants={fadeUp}
              className="text-[length:clamp(2.25rem,calc(8vw_+_0.5rem),4.375rem)] font-black
                         tracking-tight mb-4 leading-[1.08]"
            >
              <span className="text-white">{t('Mes')}{' '}</span>
              <span className="relative inline-block">
                <span
                  className="sk-gt"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg,#60a5fa 0%,#818cf8 28%,#a78bfa 50%,#f472b6 72%,#60a5fa 100%)",
                  }}
                >
                  {t('Compétences')}
                </span>
                {/* Underline holographique */}
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.55, duration: 0.95, ease: EXPO }}
                  style={{ originX: 0.5 }}
                  className="absolute -bottom-2 left-0 right-0 h-[1.5px] rounded-full block
                             bg-gradient-to-r from-transparent via-indigo-400/55 to-transparent"
                />
              </span>
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              variants={fadeUp}
              className="text-[13px] text-gray-400/90 max-w-md mx-auto leading-relaxed"
            >
              {t('Du')}{" "}
              <span className="text-white font-semibold">{t('Full‑Stack')}</span>
              {" "}{t("à l'")}
              <span
                className="font-semibold"
                style={{
                  backgroundImage: "linear-gradient(90deg,#a78bfa,#6366f1)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {t('intelligence artificielle')}
              </span>.
            </motion.p>

            {/* Divider décoratif */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45, duration: 0.85, ease: EXPO }}
              className="mt-8 mx-auto flex items-center gap-3 max-w-[120px]"
            >
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-indigo-500/28 to-transparent"/>
              <Zap size={9} className={`text-indigo-400/38 flex-shrink-0 ${reduced ? "" : "sk-float"}`}/>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-violet-500/28 to-transparent"/>
            </motion.div>
          </motion.div>

          {/* ── STATS ── */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-9">
            {stats.map((s, i) => <StatCard key={i} {...s}/>)}
          </div>

          {/* ── FILTER ── */}
          <FilterBar active={filter} onChange={setFilter}/>

          {/* ── CATEGORIES ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: EXPO }}
              className="space-y-2"
            >
              {visible.map(cat => (
                <SkillCategory
                  key={cat.id}
                  id={cat.id}
                  title={cat.title} icon={cat.icon}
                  color={cat.color} accentGradient={cat.accentGradient}
                  isAI={cat.isAI} badge={cat.badge} count={cat.skills.length}
                >
                  {cat.skills.map((sk, si) => (
                    <SkillCard
                      key={`${cat.id}-${si}`}
                      icon={sk.icon}
                      label={sk.label}
                      color={sk.color}
                      isAI={cat.isAI}
                    />
                  ))}
                </SkillCategory>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Footer divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.82, ease: EXPO }}
            className="mt-10 mx-auto flex items-center gap-3 max-w-[130px]"
          >
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-indigo-500/22 to-transparent"/>
            <Star
              size={9}
              className={`text-indigo-400/32 flex-shrink-0 ${reduced ? "" : "sk-spin"}`}
            />
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-violet-500/22 to-transparent"/>
          </motion.div>
        </div>
      </section>
    </>
  )
}
