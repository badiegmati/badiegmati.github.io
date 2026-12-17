import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import logo from '../../assets/profile/logo.webp'
import { useT } from '../../context/SettingsContext'
import { ink } from '../../lib/accent'
import { EXPO } from '../../lib/easing'
import { itemVar } from './motion'

/* ═══════════════════════════════════════════════
   PROFILE IMAGE — holographic rings
═══════════════════════════════════════════════ */
export default function ProfileImage({ reduced }) {
  const t = useT()
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      variants={itemVar}
      className="relative flex-shrink-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Outer conic glow */}
      <div
        className={`absolute -inset-8 rounded-full pointer-events-none ${!reduced ? 'h-spin-cw' : ''}`}
        style={{
          background: 'conic-gradient(from 0deg,#3b82f6,#8b5cf6,#06b6d4,#6366f1,#3b82f6)',
          opacity: .22,
          filter: 'blur(22px)',
        }}
        aria-hidden
      />

      {/* Dashed counter ring */}
      <div
        className={`absolute -inset-4 rounded-full border border-dashed
                    border-indigo-500/25 pointer-events-none ${!reduced ? 'h-spin-ccw' : ''}`}
        aria-hidden
      />

      {/* Solid thin ring */}
      <div
        className={`absolute -inset-2 rounded-full border border-blue-500/18
                    pointer-events-none ${!reduced ? 'h-spin-cw' : ''}`}
        style={{ animationDuration: '22s' }}
        aria-hidden
      />

      {/* Orbit dots */}
      {!reduced && [0, 72, 144, 216, 288].map((deg, i) => (
        <div
          key={i}
          aria-hidden
          className="h-orbit absolute inset-0 rounded-full pointer-events-none"
          style={{ transformOrigin: '50% 50%', animationDelay: `${i * -2.4}s` }}
        >
          <div
            style={{
              position: 'absolute',
              top: '50%', left: '50%',
              width: 7, height: 7,
              borderRadius: '50%',
              background: i % 2 === 0
                ? 'rgba(99,102,241,.65)'
                : 'rgba(139,92,246,.55)',
              boxShadow: `0 0 8px rgba(99,102,241,.5)`,
              transform: `rotate(${deg}deg) translateX(calc(50% + 142px)) translateY(-50%)`,
            }}
          />
        </div>
      ))}

      {/* Image */}
      <motion.div
        whileHover={reduced ? {} : { scale: 1.04 }}
        transition={{ type: 'spring', stiffness: 240, damping: 20 }}
        className="relative w-52 h-52 md:w-60 md:h-60 rounded-full p-[3px]"
        style={{
          background: 'linear-gradient(135deg,#3b82f6,#8b5cf6,#06b6d4)',
          boxShadow: '0 0 48px rgba(99,102,241,.28), 0 20px 48px rgb(var(--sh)/calc(.45*var(--sk)))',
        }}
      >
        <div className="w-full h-full rounded-full overflow-hidden relative"
             style={{ background: '#0a0f1e' }}>
          <img
            src={logo}
            alt={t('Badie Gmati — Développeur Full-Stack')}
            className="w-full h-full object-cover"
            width="700" height="467" fetchPriority="high" decoding="async"
            style={{ transition: 'transform .7s ease' }}
          />
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: .28 }}
                className="absolute inset-0 flex items-end justify-center pb-4"
                style={{
                  background: 'linear-gradient(to top,rgb(var(--s-1)/.72),transparent)',
                }}
              >
                <span style={{
                  color: 'var(--n-e2e8f0)', fontSize: '10px',
                  fontWeight: 600, letterSpacing: '.14em',
                  textTransform: 'uppercase',
                }}>
                  {t('Badie Gmati')}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Online ping */}
      <div
        className="absolute bottom-3 right-3 w-5 h-5 rounded-full
                   border-[2.5px] border-gray-950"
        style={{ background: 'linear-gradient(135deg,#4ade80,#10b981)' }}
      >
        {!reduced && (
          <div
            className="h-ping absolute inset-0 rounded-full"
            style={{ borderColor: 'rgba(74,222,128,.4)', border: '1px solid' }}
            aria-hidden
          />
        )}
      </div>

      {/* Availability chip */}
      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.3, duration: .5, ease: EXPO }}
        className="absolute -right-3 top-5 backdrop-blur-md
                   rounded-xl px-3 py-1.5 shadow-xl border"
        style={{
          background: 'rgb(var(--s-1)/.88)',
          borderColor: 'rgba(74,222,128,.22)',
          boxShadow: '0 4px 16px rgb(var(--sh)/calc(.4*var(--sk)))',
        }}
      >
        <div className="flex items-center gap-2">
          <div
            className={`w-1.5 h-1.5 rounded-full ${!reduced ? 'h-pulse-dot' : ''}`}
            style={{ background: '#4ade80' }}
            aria-hidden
          />
          <span style={{ color: ink('#4ade80'), fontSize: '11px', fontWeight: 600 }}>
            {t('Disponible')}
          </span>
        </div>
      </motion.div>
    </motion.div>
  )
}
