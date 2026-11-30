import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Code, Heart } from 'lucide-react'
import { useT } from '../../context/SettingsContext'
import { EASE_EXPO } from '../../lib/easing'

export default function FooterMadeWith() {
  const t = useT()
  const reduced = useReducedMotion()
  const [heartAnim, setHeartAnim] = useState(false)

  return (
    <>
            {/* ── Made with ── */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.6, ease: EASE_EXPO }}
              className="flex justify-center mb-10"
            >
              <div
                className="inline-flex items-center gap-2.5 px-5 py-2.5
                           rounded-full text-sm border border-white/[0.058]"
                style={{
                  background:
                    'linear-gradient(150deg,rgb(var(--s-1)/0.97),rgb(var(--s-2)/0.99))',
                  backdropFilter: 'blur(12px)',
                  boxShadow: '0 4px 20px rgb(var(--sh)/calc(0.32*var(--sk)))',
                }}
              >
                <span className="text-gray-400">{t('Conçu avec')}</span>
                <motion.div
                  animate={heartAnim && !reduced ? { scale: [1, 1.4, 1] } : {}}
                  transition={{ duration: 0.4 }}
                  onMouseEnter={() => setHeartAnim(true)}
                  onMouseLeave={() => setHeartAnim(false)}
                  className="cursor-default"
                >
                  <Heart size={16} className="text-red-500 fill-red-500" />
                </motion.div>
                <span className="text-gray-400">{t('et')}</span>
                <motion.div
                  whileHover={reduced ? {} : { rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Code size={16} className="text-indigo-400" />
                </motion.div>
                <span className="text-gray-400">{t('par')}</span>
                <span
                  className="font-bold text-transparent bg-clip-text"
                  style={{
                    backgroundImage:
                      'linear-gradient(90deg,#60a5fa,#818cf8,#a78bfa)',
                  }}
                >
                  {t('Badie Gmati')}
                </span>
              </div>
            </motion.div>
    </>
  )
}
