import { motion, useReducedMotion } from 'framer-motion'
import { MapPin, Phone } from 'lucide-react'
import { useT } from '../../context/SettingsContext'
import { EASE_EXPO } from '../../lib/easing'

export default function FooterBrand() {
  const t = useT()
  const reduced = useReducedMotion()

  return (
    <>
            {/* ── Brand + tagline ── */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE_EXPO }}
              className="text-center mb-14"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)',
                    animation: reduced ? 'none' : 'spin 18s linear infinite',
                  }}
                />
                <h2
                  className="text-4xl md:text-5xl font-black text-transparent bg-clip-text"
                  style={{
                    backgroundImage:
                      'linear-gradient(90deg,#60a5fa 0%,#818cf8 35%,#a78bfa 60%,#22d3ee 100%)',
                    backgroundSize: '200% 200%',
                    animation: reduced ? 'none' : 'gradient-x 4s ease infinite',
                  }}
                >
                  {t('Badie Gmati')}
                </h2>
                <div
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: 'linear-gradient(135deg,#06b6d4,#3b82f6)',
                    animation: reduced ? 'none' : 'spin 18s linear infinite reverse',
                  }}
                />
              </div>

              <p className="text-gray-400 text-base max-w-xl mx-auto mb-2">
                {t('Ingénieur Logiciel Full-Stack & Développeur IA Embarquée')}
              </p>
              <div className="flex items-center justify-center gap-2 text-gray-600 text-sm">
                <MapPin size={13} className="text-red-400" />
                <span>{t('Bouargoub, Nabeul, Tunisie')}</span>
                <span>·</span>
                <Phone size={13} className="text-green-400" />
                <span>+216 58 294 838</span>
              </div>
            </motion.div>
    </>
  )
}
