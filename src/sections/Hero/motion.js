import { EXPO } from '../../lib/easing'

/* ═══════════════════════════════════════════════
   MOTION VARIANTS
═══════════════════════════════════════════════ */
export const containerVar = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.09, delayChildren: 0.18 } },
}

export const itemVar = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EXPO } },
}
