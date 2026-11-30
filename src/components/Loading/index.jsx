import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import BrandHeader from './BrandHeader'
import CodeRain from './CodeRain'
import LoadingDots from './LoadingDots'
import OrbitSystem from './OrbitSystem'
import ParticleCanvas from './ParticleCanvas'
import ProgressBar from './ProgressBar'
import TechPills from './TechPills'
import { STEPS } from './constants'
import { LOADER_STYLES } from './styles'
import StyleInject from '../common/StyleInject'
import { useT } from '../../context/SettingsContext'
import { EASE_EXPO } from '../../lib/easing'

/* ═══════════════════════════════════════════════════════
   LOADING MAIN
═══════════════════════════════════════════════════════ */
export default function Loading({ onDone }) {
  const t = useT()
  const reduced           = useReducedMotion()
  const [step,  setStep]  = useState(0)
  const [pct,   setPct]   = useState(0)
  const [done,  setDone]  = useState(false)

  /* Stabilise onDone */
  const onDoneRef  = useRef(onDone)
  useEffect(() => { onDoneRef.current = onDone }, [onDone])

  /* StrictMode-safe flag */
  const reachedRef = useRef(false)

  useEffect(() => {
    reachedRef.current = false
    const target = STEPS[step]?.pct ?? 100

    const id = setInterval(() => {
      setPct(cur => {
        const next = Math.min(cur + Math.random() * 2.8 + .8, target)
        if (next >= target && !reachedRef.current) {
          reachedRef.current = true
          clearInterval(id)
          if (step < STEPS.length - 1) {
            setTimeout(() => setStep(s => s + 1), 380)
          } else {
            setTimeout(() => {
              setDone(true)
              setTimeout(() => onDoneRef.current?.(), 680)
            }, 620)
          }
        }
        return next
      })
    }, 36)

    return () => clearInterval(id)
  }, [step])

  const cur = STEPS[step] ?? STEPS[STEPS.length - 1]

  return (
    <>
      <StyleInject id="ld-styles-v4" css={LOADER_STYLES} />
      <AnimatePresence>
        {!done && (
          <motion.div
            key="loader"
            role="status"
            aria-label={t('Loading portfolio, please wait…')}
            aria-live="polite"
            initial={{ opacity:1 }}
            exit={{
              opacity: 0,
              scale:   1.05,
              filter:  'blur(14px)',
            }}
            transition={{ duration:.62, ease:EASE_EXPO }}
            className="ld-root ld-touch fixed inset-0 z-[200]
                       flex flex-col items-center justify-center"
            style={{
              background:
                'linear-gradient(180deg,rgb(var(--ld-1)) 0%,rgb(var(--ld-2)) 50%,rgb(var(--ld-3)) 100%)',
            }}
          >
            {/* Layers */}
            <ParticleCanvas reduced={reduced} />
            <CodeRain       reduced={reduced} />

            {/* Dot grid */}
            <div
              className="absolute inset-0 pointer-events-none"
              aria-hidden="true"
              style={{
                backgroundImage:
                  'radial-gradient(circle,rgba(148,163,184,.036) 1px,transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />

            {/* Vignette */}
            <div
              className="absolute inset-0 pointer-events-none"
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(ellipse 80% 65% at 50% 50%,'
                  + 'transparent 35%,rgb(var(--s-base)/.75) 100%)',
              }}
            />

            {/* Scanlines */}
            {!reduced && (
              <>
                {[
                  { h:'2px', bg:'rgba(99,102,241,.055)', dur:'4s',   delay:'0s'  },
                  { h:'1px', bg:'rgba(6,182,212,.038)',  dur:'6.5s', delay:'2.2s'},
                ].map((s, i) => (
                  <div
                    key={i}
                    className="absolute left-0 right-0 pointer-events-none ld-gpu"
                    aria-hidden="true"
                    style={{
                      height:     s.h,
                      background: s.bg,
                      animation:  `ld-scan ${s.dur} ${s.delay} linear infinite`,
                    }}
                  />
                ))}
              </>
            )}

            {/* Orbs */}
            <div
              className="ld-orb-a absolute -top-28 -left-28 rounded-full
                         pointer-events-none ld-gpu"
              aria-hidden="true"
              style={{
                width:380, height:380,
                background:'radial-gradient(circle,#1e40af,#6d28d9)',
                filter:'blur(90px)',
                opacity:.075,
              }}
            />
            <div
              className="ld-orb-b absolute -bottom-28 -right-28 rounded-full
                         pointer-events-none ld-gpu"
              aria-hidden="true"
              style={{
                width:320, height:320,
                background:'radial-gradient(circle,#7c3aed,#0891b2)',
                filter:'blur(90px)',
                opacity:.065,
              }}
            />

            {/* ── CONTENT ── */}
            <OrbitSystem cur={cur} step={step} reduced={reduced} />
            <BrandHeader reduced={reduced} />
            <ProgressBar pct={pct} step={step} cur={cur} reduced={reduced} />
            <TechPills   reduced={reduced} />
            <LoadingDots color={cur.color} reduced={reduced} />

            {/* Watermark */}
            <motion.div
              initial={{ opacity:0 }}
              animate={{ opacity:1 }}
              transition={{ delay:1.1, duration:.9 }}
              className="absolute bottom-4 sm:bottom-6 left-0 right-0
                         flex items-center justify-center gap-2
                         text-[8px] sm:text-[9px] text-gray-700
                         font-mono uppercase tracking-[.2em]
                         pointer-events-none"
              aria-hidden="true"
            >
              <div className="w-4 h-px" style={{
                background:
                  'linear-gradient(to right,transparent,rgba(99,102,241,.38))',
              }} />
              {t('React · Next.js · Python · Framer Motion')}
              <div className="w-4 h-px" style={{
                background:
                  'linear-gradient(to left,transparent,rgba(99,102,241,.38))',
              }} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
