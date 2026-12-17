import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { useT } from '../../context/SettingsContext'
import { ink } from '../../lib/accent'

/* ═══════════════════════════════════════════════
   DOWNLOAD BUTTON — holographic
═══════════════════════════════════════════════ */
export default function DownloadButton({ onDownload }) {
  const t = useT()
  const [loading, setLoading] = useState(false)
  const [done,    setDone]    = useState(false)

  const handle = async () => {
    if (loading) return
    setLoading(true)
    try { await onDownload() } catch { /* le téléchargement a échoué : on réinitialise simplement le bouton */ }
    setLoading(false)
    setDone(true)
    setTimeout(() => setDone(false), 2400)
  }

  return (
    <button
      onClick={handle}
      disabled={loading}
      className="on-dark h-btn-shimmer group relative flex items-center gap-3
                 px-7 py-3.5 rounded-2xl font-semibold text-sm
                 text-white overflow-hidden border"
      style={{
        background: 'linear-gradient(135deg,#2563eb,#4f46e5,#7c3aed)',
        borderColor: 'rgb(var(--fg)/calc(.12*var(--fk)))',
        boxShadow: '0 8px 28px rgba(99,102,241,.32), inset 0 1px 0 rgb(var(--fg)/calc(.1*var(--fk)))',
        transition: 'transform .24s cubic-bezier(.34,1.56,.64,1), box-shadow .24s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-3px) scale(1.04)'
        e.currentTarget.style.boxShadow = '0 14px 36px rgba(99,102,241,.44), inset 0 1px 0 rgb(var(--fg)/calc(.12*var(--fk)))'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = ''
        e.currentTarget.style.boxShadow = '0 8px 28px rgba(99,102,241,.32), inset 0 1px 0 rgb(var(--fg)/calc(.1*var(--fk)))'
      }}
    >
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div key="spin"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="w-4 h-4 border-2 rounded-full animate-spin"
            style={{ borderColor: 'rgb(var(--fg)/calc(.3*var(--fk)))', borderTopColor: '#fff' }}
          />
        ) : done ? (
          <motion.span key="done"
            initial={{ opacity: 0, scale: .6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            style={{ color: ink('#86efac'), fontSize: '1rem' }}
          >✓</motion.span>
        ) : (
          <motion.div key="icon"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Download size={17}/>
          </motion.div>
        )}
      </AnimatePresence>
      <span>{done ? t('Téléchargé !') : t('Télécharger mon CV')}</span>
      <ArrowRight
        size={15}
        style={{
          opacity: .7,
          transition: 'transform .28s ease',
        }}
        className="group-hover:translate-x-1"
      />
    </button>
  )
}
