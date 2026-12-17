import { useEffect, useRef, useState } from 'react'
import useVisible from '../../hooks/useVisible'
import { AnimatePresence, motion } from 'framer-motion'
import { Coins, Eye } from 'lucide-react'
import { ink } from '../../lib/accent'

/* ═══ Démos à états cycliques (signal crypto / score de risque) ═══ */
export const SIGNAL_DEMO = {
  icon: Coins, iconCls: 'text-cyan-400', name: 'DOGEUSDT', tabs: ['15m', '1h', '1d', '7d'], tabColor: ['rgba(6,182,212,.18)', '#22d3ee'],
  valueLabel: 'Score de confiance', sub: 'Signal ensemble (RF + XGBoost + LightGBM)',
  label: "Démonstration animée d'un signal de prédiction avec score de confiance",
  caption: 'Simulation illustrative du cycle de signal (le site en production affiche les vraies prédictions calculées par les modèles).',
  items: [
    { label: 'ACHAT', color: '#10b981', v: 62, d: '62%' },
    { label: 'ATTENTE', color: '#f59e0b', v: 38, d: '38%' },
    { label: 'VENTE', color: '#ef4444', v: 54, d: '54%' },
    { label: 'ATTENTE', color: '#f59e0b', v: 41, d: '41%' },
  ],
}

export const RISK_DEMO = {
  icon: Eye, iconCls: 'text-teal-400', name: 'Conducteur C10', tag: 'webcam active', valueLabel: 'Score de risque',
  label: 'Démonstration animée du score de risque et des alertes de supervision',
  caption: "Simulation illustrative du cycle d'alerte (le score réel décroît exponentiellement après chaque événement détecté par le client Python).",
  items: [
    { label: 'RAS — conduite normale', color: '#10b981', v: 94, d: '94/100' },
    { label: 'Bâillement détecté', color: '#f59e0b', v: 76, d: '76/100' },
    { label: 'Somnolence (EAR bas)', color: '#ef4444', v: 52, d: '52/100' },
    { label: 'Téléphone au volant', color: '#ef4444', v: 61, d: '61/100' },
  ],
}

export default function LiveDemo({ cfg, reduced }) {
  const [idx, setIdx] = useState(0)
  const rootRef = useRef(null)
  const inView = useVisible(rootRef, '100px')       // la démo ne tourne que lorsqu'elle est visible
  useEffect(() => {
    if (reduced || !inView) return
    const t = setInterval(() => setIdx((i) => (i + 1) % cfg.items.length), 2600)
    return () => clearInterval(t)
  }, [reduced, inView, cfg.items.length])
  const s = cfg.items[idx]
  const I = cfg.icon
  return (
    <div ref={rootRef} className="overflow-hidden rounded-xl border border-white/[0.07] p-5" style={{ background: 'rgb(var(--s-2)/.72)' }} role="img" aria-label={cfg.label}>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2"><I size={15} className={cfg.iconCls} /><span className="font-mono text-sm font-bold text-white">{cfg.name}</span></div>
        {cfg.tabs ? (
          <div className="flex gap-1">
            {cfg.tabs.map((h, i) => (
              <span key={h} className="rounded-md px-2 py-0.5 text-[10px] font-semibold transition-colors"
                style={{ background: i === idx % cfg.tabs.length ? cfg.tabColor[0] : 'rgb(var(--fg)/calc(.04*var(--fk)))', color: i === idx % cfg.tabs.length ? cfg.tabColor[1] : 'var(--n-6b7280)' }}>{h}</span>
            ))}
          </div>
        ) : <span className="rounded-md px-2 py-0.5 text-[10px] font-semibold" style={{ background: 'rgba(20,184,166,.15)', color: ink('#2dd4bf') }}>{cfg.tag}</span>}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={idx} initial={reduced ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }}
          className="mb-3 flex items-center gap-3">
          <span className="rounded-lg px-3 py-1.5 text-sm font-black tracking-wide" style={{ background: `${s.color}22`, color: ink(s.color), border: `1px solid ${s.color}55` }}>{s.label}</span>
          {cfg.sub && <span className="text-xs text-gray-500">{cfg.sub}</span>}
        </motion.div>
      </AnimatePresence>
      <div className="mb-1.5 flex items-center justify-between text-[11px] text-gray-500">
        <span>{cfg.valueLabel}</span><span className="font-mono font-semibold text-gray-300">{s.d}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
        <div className="h-full w-full origin-left rounded-full transition-transform duration-700 ease-out" style={{ background: s.color, transform: `scaleX(${s.v / 100})` }} />
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-gray-500">{cfg.caption}</p>
    </div>
  )
}
