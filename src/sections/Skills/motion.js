/* ═══════════════════════════════════════════════════════════
   MOTION — GPU only (opacity + translateY + scale)
   Palette: indigo/violet/cyan (= GlobalBackground)
═══════════════════════════════════════════════════════════ */
export const EXPO = [0.16, 1, 0.3, 1]

export const BACK = [0.34, 1.56, 0.64, 1]

export const fadeUp = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.62, ease: EXPO } },
}

export const fadeDown = {
  hidden:  { opacity: 0, y: -14 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.52, ease: EXPO } },
}

export const stagger = (d = 0.04) => ({
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.042, delayChildren: d } },
})

export const cardVar = {
  hidden:  { opacity: 0, y: 12, scale: 0.93 },
  visible: { opacity: 1, y: 0,  scale: 1,
    transition: { duration: 0.36, ease: BACK } },
}
