import { EASE } from '../../lib/easing'

export const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}

export const stagger = (d = 0, c = 0.08) => ({ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: c, delayChildren: d } } })
