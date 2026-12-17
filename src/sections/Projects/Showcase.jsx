import { Activity, CalendarRange, Gauge, Signal, Zap } from 'lucide-react'
import { useDeepT, useT } from '../../context/SettingsContext'
import { ink } from '../../lib/accent'
import LiveDemo, { RISK_DEMO as RAW_RISK_DEMO, SIGNAL_DEMO as RAW_SIGNAL_DEMO } from './LiveDemo'
import Timeline from './Timeline'

/* ═══ Bloc « points forts + KPIs + démo » du modal ═══ */
export default function Showcase({ project, reduced }) {
  const t = useT()
  const SIGNAL_DEMO = useDeepT(RAW_SIGNAL_DEMO)
  const RISK_DEMO = useDeepT(RAW_RISK_DEMO)
  const demo = project.kind === 'fleet'
    ? { t: t('Calendrier de réservation en direct'), I: CalendarRange, el: <Timeline reduced={reduced} /> }
    : project.kind === 'crypto'
      ? { t: t('Démo signal en direct'), I: Signal, el: <LiveDemo cfg={SIGNAL_DEMO} reduced={reduced} /> }
      : { t: t('Supervision en direct'), I: Activity, el: <LiveDemo cfg={RISK_DEMO} reduced={reduced} /> }
  const Head = ({ I, children }) => <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white"><I size={16} style={{ color: ink(project.color) }} />{children}</div>
  return (
    <div className="space-y-6">
      <div>
        <Head I={Zap}>{t('Points forts')}</Head>
        <div className="flex flex-wrap gap-2">
          {project.chips.map(([I, l, c]) => (
            <div key={l} className="flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium" style={{ borderColor: `${c}30`, background: `${c}0d`, color: ink(c) }}><I size={13} />{l}</div>
          ))}
        </div>
      </div>
      <div>
        <Head I={Gauge}>{t('Indicateurs clés')}</Head>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {project.kpis.map(([v, l]) => (
            <div key={l} className="rounded-xl border border-white/[0.06] p-4 text-center" style={{ background: 'rgb(var(--fg)/calc(.03*var(--fk)))' }}>
              <div className="text-xl font-black tabular-nums" style={{ color: ink(project.color) }}>{v}</div>
              <div className="text-[11px] text-gray-500">{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div><Head I={demo.I}>{demo.t}</Head>{demo.el}</div>
    </div>
  )
}
