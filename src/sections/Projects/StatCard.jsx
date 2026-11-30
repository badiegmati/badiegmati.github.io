import { motion } from 'framer-motion'
import { EASE } from '../../lib/easing'
import CountUp from './CountUp'

/* ═══ Statistiques du bas ═══ */
export default function StatCard({ s, i, reduced }) {
  return (
    <motion.div initial={reduced ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      transition={{ delay: i * 0.06, duration: 0.5, ease: EASE }}
      className="relative overflow-hidden rounded-[22px] border border-white/[0.06] p-6 text-center"
      style={{ background: 'linear-gradient(145deg,rgb(var(--s-1)/.95),rgb(var(--s-2)/.98))', boxShadow: '0 20px 60px rgb(var(--sh)/calc(.5*var(--sk)))' }}>
      <div className={`absolute left-6 right-6 top-0 h-px rounded-full bg-gradient-to-r ${s.g}`} />
      <div className={`mb-2 bg-gradient-to-r ${s.g} bg-clip-text text-2xl font-black tabular-nums text-transparent md:text-3xl`}><CountUp value={s.v} reduced={reduced} /></div>
      <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500">{s.l}</div>
    </motion.div>
  )
}
