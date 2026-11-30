import { EASE_EXPO } from '../../lib/easing'

export const fadeUp = {
  hidden:  { opacity: 0, y: 32, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0,  filter: 'blur(0px)',
    transition: { duration: 0.7, ease: EASE_EXPO } },
}

export const stagger = (delay = 0.1, children = 0.15) => ({
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: children, delayChildren: delay } },
})
