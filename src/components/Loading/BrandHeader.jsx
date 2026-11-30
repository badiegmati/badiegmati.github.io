import { motion } from 'framer-motion'
import { Globe, Terminal } from 'lucide-react'
import { useT } from '../../context/SettingsContext'
import { EASE_BACK, EASE_EXPO } from '../../lib/easing'

/* ═══════════════════════════════════════════════════════
   BRAND HEADER — fluid typography
═══════════════════════════════════════════════════════ */
export default function BrandHeader({ reduced }) {
  const t = useT()
  return (
    <motion.div
      initial={{ opacity:0, y:22 }}
      animate={{ opacity:1, y:0  }}
      transition={{ delay:.22, duration:.65, ease:EASE_EXPO }}
      className="text-center mb-5 sm:mb-7 px-4"
    >
      {/* Badge */}
      <motion.div
        initial={{ opacity:0, scale:.8 }}
        animate={{ opacity:1, scale:1  }}
        transition={{ delay:.12, duration:.48, ease:EASE_BACK }}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-4
                   border border-indigo-500/[.16] bg-indigo-500/[.055]
                   text-indigo-300/80
                   text-[8px] sm:text-[9px] font-black uppercase
                   tracking-[.26em]"
        style={{
          backdropFilter: 'blur(14px)',
          boxShadow:      '0 0 22px rgba(99,102,241,.07)',
        }}
      >
        <Terminal size={8} aria-hidden="true" />
        {t('Portfolio · 2026')}
        <Globe size={8} aria-hidden="true" />
      </motion.div>

      {/* Name — fluid clamp */}
      <h1
        className="font-black tracking-tight mb-1.5 text-transparent bg-clip-text"
        style={{
          fontSize:        'clamp(1.9rem, 7vw, 3.4rem)',
          backgroundImage: 'linear-gradient(90deg,'
            + '#60a5fa 0%,#818cf8 28%,#a78bfa 50%,#22d3ee 100%)',
          backgroundSize:  '200% 200%',
          animation:       reduced ? 'none' : 'ld-grad 4.5s ease infinite',
          lineHeight:      1.1,
        }}
      >
        {t('Badie Gmati')}
      </h1>

      {/* Subtitle */}
      <p
        className="text-gray-500 tracking-wide"
        style={{ fontSize:'clamp(.72rem, 2.2vw, .875rem)' }}
      >
        {t('Full-Stack Developer')}
        <span
          className="mx-2 text-indigo-500/55"
          style={{ fontFamily:'monospace' }}
          aria-hidden="true"
        >
          ·
        </span>
        {t('Embedded AI Developer')}
      </p>

      {/* Divider */}
      <motion.div
        initial={{ scaleX:0, opacity:0 }}
        animate={{ scaleX:1, opacity:1 }}
        transition={{ delay:.52, duration:.9, ease:EASE_EXPO }}
        className="mx-auto mt-3 h-px max-w-[160px] rounded-full"
        style={{
          originX:    .5,
          background: 'linear-gradient(90deg,transparent,'
            + 'rgba(99,102,241,.5),transparent)',
        }}
        aria-hidden="true"
      />
    </motion.div>
  )
}
