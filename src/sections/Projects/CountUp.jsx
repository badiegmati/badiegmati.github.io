import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import { EASE } from '../../lib/easing'

/* ═══ Compteur animé (statistiques) ═══ */
export default function CountUp({ value, reduced }) {
  const m = /^(\d+)(.*)$/.exec(String(value))
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(m && !reduced ? 0 : m ? Number(m[1]) : 0)
  useEffect(() => {
    if (!m || reduced || !inView) return
    const c = animate(0, Number(m[1]), { duration: 1.2, ease: EASE, onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView]) // eslint-disable-line react-hooks/exhaustive-deps
  return <span ref={ref}>{m ? `${n}${m[2]}` : value}</span>
}
