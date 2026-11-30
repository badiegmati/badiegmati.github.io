import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'
import { useT } from '../../context/SettingsContext'

export default function FooterBottom() {
  const t = useT()
  const year = new Date().getFullYear()

  return (
    <>
            {/* ── Bottom bar ── */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="pt-6"
              style={{ borderTop: '1px solid rgb(var(--fg)/calc(0.05*var(--fk)))' }}
            >
              <div
                className="flex flex-col md:flex-row justify-between items-center gap-3
                           text-xs text-gray-600"
              >
                <span>© {year} Badie Gmati. {t('Tous droits réservés.')}</span>
                <span className="hidden md:block">
                  {t('ISIGK · Licence Informatique · Mention Très Bien 17/20')}
                </span>
                <div className="flex items-center gap-1.5">
                  <Zap size={11} className="text-yellow-500" />
                  <span>{t('React · Tailwind · Framer Motion · Vite')}</span>
                </div>
              </div>
            </motion.div>
    </>
  )
}
