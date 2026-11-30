import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

/* ═══════════════════════════════════════════════════════════
   COUNT UP
═══════════════════════════════════════════════════════════ */
export default function CountUp({ target, suffix = "" }) {
  const [val, setVal] = useState(0)
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-20px" })
  const raf    = useRef(null)

  useEffect(() => {
    if (!inView) return
    const t0 = performance.now(), dur = 1600
    const tick = now => {
      const p = Math.min((now - t0) / dur, 1)
      setVal(Math.round((1 - Math.pow(1 - p, 4)) * target))
      if (p < 1) raf.current = requestAnimationFrame(tick)
      else setVal(target)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [inView, target])

  return <span ref={ref}>{val}{suffix}</span>
}
