import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useDeepT } from '../../context/SettingsContext'
import { ROLES as RAW_ROLES } from './data'

/* ═══════════════════════════════════════════════
   TYPEWRITER
═══════════════════════════════════════════════ */
export default function TypeWriter() {
  const ROLES = useDeepT(RAW_ROLES)
  const [idx,      setIdx]      = useState(0)
  const [display,  setDisplay]  = useState('')
  const [deleting, setDeleting] = useState(false)
  const [paused,   setPaused]   = useState(false)

  useEffect(() => {
    const full = ROLES[idx]
    if (paused) {
      const t = setTimeout(() => { setDeleting(true); setPaused(false) }, 1800)
      return () => clearTimeout(t)
    }
    if (!deleting && display.length < full.length) {
      const t = setTimeout(() => setDisplay(full.slice(0, display.length + 1)), 52)
      return () => clearTimeout(t)
    }
    if (!deleting && display.length === full.length) { setPaused(true); return }
    if (deleting && display.length > 0) {
      const t = setTimeout(() => setDisplay(display.slice(0, -1)), 28)
      return () => clearTimeout(t)
    }
    if (deleting && display.length === 0) {
      setDeleting(false)
      setIdx(p => (p + 1) % ROLES.length)
    }
  }, [display, deleting, paused, idx, ROLES])

  return (
    <span
      className="h-grad"
      style={{ backgroundImage: 'linear-gradient(90deg,#60a5fa,#818cf8,#a78bfa,#60a5fa)' }}
    >
      {display}
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: .75, repeat: Infinity }}
        style={{
          display: 'inline-block',
          width: '2px', height: '1.1em',
          background: '#818cf8',
          borderRadius: '1px',
          marginLeft: '3px',
          verticalAlign: 'middle',
        }}
      />
    </span>
  )
}
