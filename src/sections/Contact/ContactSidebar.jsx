import { motion, useReducedMotion } from 'framer-motion'
import { Clock } from 'lucide-react'
import { useT, useDeepT } from '../../context/SettingsContext'
import { fadeUp } from './motion'
import { stagger } from './motion'
import { EASE_EXPO } from '../../lib/easing'
import ContactCard from './ContactCard'
import AvailabilityRow from './AvailabilityRow'
import { CONTACT_INFO as RAW_CONTACT_INFO, AVAILABILITY as RAW_AVAILABILITY } from './data'

export default function ContactSidebar() {
  const t = useT()
  const reduced = useReducedMotion()
  const CONTACT_INFO = useDeepT(RAW_CONTACT_INFO)
  const AVAILABILITY = useDeepT(RAW_AVAILABILITY)

  return (
    <>
            {/* ── LEFT COL ── */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={stagger(0.1, 0.12)}
              className="lg:col-span-2 space-y-5"
            >
              {/* Contact cards */}
              <motion.div variants={fadeUp} className="space-y-3">
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: EASE_EXPO }}
                  className="text-gray-600 text-[10px] font-bold uppercase tracking-[0.22em] mb-5
                             flex items-center gap-2"
                >
                  <div className="flex-1 h-px bg-gradient-to-r from-indigo-500/30 to-transparent" />
                  {t('Coordonnées')}
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent to-violet-500/30" />
                </motion.div>

                {CONTACT_INFO.map((info, i) => (
                  <ContactCard key={info.id} info={info} reduced={reduced} index={i} />
                ))}
              </motion.div>

              {/* Availability panel */}
              <motion.div
                variants={fadeUp}
                className="relative p-6 rounded-2xl border border-white/[0.06] space-y-3 overflow-hidden"
                style={{
                  background: 'linear-gradient(145deg,rgb(var(--s-1)/0.92) 0%,rgb(var(--s-2)/0.96) 100%)',
                  backdropFilter: 'blur(24px)',
                }}
              >
                {/* Top accent — indigo→cyan comme Skills */}
                <div
                  className="absolute top-0 left-4 right-4 h-px rounded-full
                              bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent"
                />

                {/* Corner ambient — identique SkillCategory */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none
                              blur-3xl opacity-[0.038] bg-indigo-400"
                  style={{ transform: 'translate(36%,-36%)' }}
                  aria-hidden="true"
                />

                <div className="flex items-center gap-3 mb-5">
                  <div className="relative flex-shrink-0">
                    <div
                      className="absolute inset-0 rounded-xl blur-md opacity-40
                                 bg-gradient-to-br from-cyan-500 to-indigo-600"
                    />
                    <div
                      className="relative p-2.5 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600
                                 shadow-lg ring-1 ring-white/15"
                    >
                      <Clock className="text-white" size={16} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-sm">{t('Disponibilités')}</h3>
                    <p className="text-gray-600 text-[10px]">{t('Horaires de contact')}</p>
                  </div>
                </div>

                {AVAILABILITY.map((s, i) => (
                  <AvailabilityRow key={i} s={s} i={i} reduced={reduced} />
                ))}
              </motion.div>
            </motion.div>
    </>
  )
}
