import { motion, useReducedMotion } from 'framer-motion'
import { Sparkles, Zap } from 'lucide-react'
import { useT } from '../../context/SettingsContext'
import { fadeUp } from './motion'
import { EASE_EXPO } from '../../lib/easing'

export default function ContactHeader() {
  const t = useT()
  const reduced = useReducedMotion()

  return (
    <>
          {/* ── HEADER ── */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={{
              hidden:  { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.13 } },
            }}
            className="text-center mb-24"
          >
            {/* Badge — identique Skills : indigo-500 border + bg */}
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full mb-10
                         border border-indigo-500/[0.14] bg-indigo-500/[0.045] backdrop-blur-xl
                         text-indigo-300/90 text-[10px] font-black uppercase tracking-[0.24em]"
              style={{
                boxShadow: '0 0 18px rgba(99,102,241,.08), inset 0 1px 0 rgb(var(--fg)/calc(.04*var(--fk)))',
              }}
            >
              <Sparkles
                size={11}
                style={{ animation: reduced ? 'none' : 'spin 10s linear infinite' }}
              />
              {t('Contact')}
              <Sparkles
                size={11}
                style={{ animation: reduced ? 'none' : 'spin 10s linear infinite reverse' }}
              />
            </motion.div>

            {/* Title */}
            <motion.h2
              variants={fadeUp}
              className="text-[length:clamp(2.5rem,calc(9vw_+_0.5rem),5.5rem)] font-black tracking-tight mb-6 leading-[1.05]"
            >
              <span className="text-white">{t('Me')}{' '}</span>
              <span className="relative inline-block">
                <span
                  className="text-transparent bg-clip-text"
                  style={{
                    backgroundImage:
                      'linear-gradient(90deg,#60a5fa 0%,#818cf8 28%,#a78bfa 50%,#f472b6 72%,#60a5fa 100%)',
                    backgroundSize: '300% 100%',
                    animation: 'gradient-x 6s ease infinite',
                  }}
                >
                  {t('Contacter')}
                </span>

                {/* Underline holographique — identique Skills */}
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  whileInView={{ scaleX: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7, duration: 1.2, ease: EASE_EXPO }}
                  style={{ originX: 0.5 }}
                  className="absolute -bottom-3 left-0 right-0 h-[1.5px] rounded-full
                             bg-gradient-to-r from-transparent via-indigo-400/55 to-transparent blur-sm"
                />
              </span>
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              variants={fadeUp}
              className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed"
            >
              {t('Discutons de votre')}{' '}
              <span className="text-white font-semibold">{t('projet')}</span>
              {t(", d'une opportunité de")}{' '}
              <span
                className="font-semibold"
                style={{
                  background: 'linear-gradient(90deg,#a78bfa,#818cf8)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {t('collaboration')}
              </span>{' '}
              {t('ou simplement échangeons autour des technologies')}
            </motion.p>

            {/* Divider — identique Skills (indigo + violet, Zap icon) */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.55, duration: 1.1, ease: EASE_EXPO }}
              className="mt-12 mx-auto flex items-center gap-3 max-w-[120px]"
            >
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-indigo-500/28 to-transparent" />
              <Zap
                size={9}
                className="text-indigo-400/38 flex-shrink-0"
                style={{ animation: reduced ? 'none' : undefined }}
              />
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-violet-500/28 to-transparent" />
            </motion.div>
          </motion.div>
    </>
  )
}
