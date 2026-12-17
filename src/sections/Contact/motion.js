import { EASE_EXPO } from '../../lib/easing'

/* ─────────────────────── variants ──────────────────────── */
export const fadeUp = {
  hidden:  { opacity: 0, y: 28, filter: 'blur(8px)' },
  visible: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.65, ease: EASE_EXPO },
  },
};

export const stagger = (delay = 0.08, ch = 0.1) => ({
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: ch, delayChildren: delay } },
});
