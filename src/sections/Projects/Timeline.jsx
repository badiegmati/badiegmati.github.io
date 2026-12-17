import { motion } from 'framer-motion'
import { useDeepT, useT } from '../../context/SettingsContext'
import { ink } from '../../lib/accent'
import { EASE } from '../../lib/easing'

/* ═══ Calendrier animé (FleetDesk) ═══ */
export const DAYS = 14

export const pct = (n) => `${(n / DAYS) * 100}%`

export const ROWS = [
  { p: '201 TN 4521', b: [[1, 5, 'Ben Salah', '#3b82f6'], [7, 11, 'Dupont', '#8b5cf6']] },
  { p: '202 TN 7733', b: [[2, 7, 'Trabelsi', '#8b5cf6']], x: [5, 9] },
  { p: '301 TN 6610', b: [[4, 8, 'Rossi', '#06b6d4'], [10, 14, 'Gharbi', '#3b82f6']] },
]

export default function Timeline({ reduced }) {
  const t = useT()
  const DAYS_T = useDeepT(DAYS)
  const cyc = { duration: 4.8, repeat: Infinity, repeatDelay: 0.8, delay: 1.8 }
  return (
    <div>
      <div className="overflow-hidden rounded-xl border border-white/[0.07]" style={{ background: 'rgb(var(--s-2)/.72)' }}
        role="img" aria-label={t('Calendrier : trois véhicules sur quatorze jours, une réservation en conflit refusée par la base')}>
        <div className="grid grid-cols-[88px_1fr] border-b border-white/[0.06] text-[9px] text-gray-500">
          <span className="px-2 py-1.5">{t('Véhicule')}</span>
          <div className="grid" style={{ gridTemplateColumns: `repeat(${DAYS_T},1fr)` }}>
            {Array.from({ length: DAYS_T }, (_, i) => <span key={i} className="border-l border-white/[0.05] py-1.5 text-center">{i + 1}</span>)}
          </div>
        </div>
        {ROWS.map((r, ri) => (
          <div key={r.p} className="grid grid-cols-[88px_1fr] border-b border-white/[0.05] last:border-b-0">
            <span className="flex items-center px-2 font-mono text-[10px] text-gray-400">{r.p}</span>
            <div className="relative h-10">
              {r.b.map(([s, e, n, c], i) => (
                <motion.div key={i} initial={reduced ? false : { opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ delay: 0.2 + ri * 0.15 + i * 0.15, duration: 0.5, ease: EASE }}
                  className="absolute bottom-1.5 top-1.5 flex items-center overflow-hidden whitespace-nowrap rounded-md px-1.5 text-[10px] font-semibold text-white shadow-md"
                  style={{ left: pct(s - 1), width: pct(e - s + 1), background: c, originX: 0 }}>{n}</motion.div>
              ))}
              {r.x && (
                <motion.div className="absolute bottom-1 top-1 z-[5] overflow-hidden whitespace-nowrap rounded-md border-[1.5px] border-dashed text-[10px] font-bold"
                  style={{ left: pct(r.x[0] - 1), width: pct(r.x[1] - r.x[0] + 1), borderColor: '#f59e0b', color: ink('#fbbf24'), background: 'repeating-linear-gradient(45deg,rgba(245,158,11,.1),rgba(245,158,11,.1) 6px,rgba(245,158,11,.22) 6px,rgba(245,158,11,.22) 12px)' }}
                  initial={{ opacity: reduced ? 1 : 0 }}
                  animate={reduced ? {} : { opacity: [0, 1, 1, 0] }}
                  transition={{ ...cyc, times: [0, 0.12, 0.85, 1] }}>
                  <span className="flex h-full items-center px-1.5">{t('Refusé · 23P01')}</span>
                </motion.div>
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-2.5 text-[11px] leading-relaxed text-gray-500">{t('Deux agents réservent le même véhicule : PostgreSQL accepte la première demande et refuse la seconde.')}</p>
    </div>
  )
}
