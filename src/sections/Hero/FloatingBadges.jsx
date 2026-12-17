import { motion } from 'framer-motion'
import { useDeepT } from '../../context/SettingsContext'
import { ink } from '../../lib/accent'
import { BACK } from '../../lib/easing'
import { FLOATING_BADGES as RAW_FLOATING_BADGES } from './data'

/* ═══════════════════════════════════════════════
   FLOATING BADGES — CSS animation
═══════════════════════════════════════════════ */
export default function FloatingBadges({ reduced }) {
  const FLOATING_BADGES = useDeepT(RAW_FLOATING_BADGES)
  return (
    <>
      {FLOATING_BADGES.map((b, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: .7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * .18 + .9, duration: .5, ease: BACK }}
          style={{ ...b.style, position: 'absolute' }}
          className={`hidden xl:flex items-center gap-2 px-3.5 py-2
                      rounded-2xl border backdrop-blur-md cursor-default select-none
                      ${!reduced ? b.cls : ''}`}
          aria-hidden
        >
          <div
            className="absolute inset-0 rounded-2xl"
            style={{ background: b.bg, border: `1px solid ${b.border}` }}
          />
          <b.icon size={13} style={{ color: ink(b.color), position: 'relative', zIndex: 1 }}/>
          <span style={{ color: ink(b.color), fontSize: '11px', fontWeight: 600,
                         letterSpacing: '.03em', position: 'relative', zIndex: 1 }}>
            {b.label}
          </span>
        </motion.div>
      ))}
    </>
  )
}
