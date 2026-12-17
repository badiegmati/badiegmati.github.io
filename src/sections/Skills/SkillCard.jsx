import { memo } from 'react'
import { motion } from 'framer-motion'
import { cardVar } from './motion'

/* ═══════════════════════════════════════════════════════════
   SKILL CARD — Pure CSS, compact & holographic
═══════════════════════════════════════════════════════════ */
const SkillCard = memo(function SkillCard({ icon: Icon, label, color, isAI = false }) {
  return (
    <motion.div variants={cardVar}>
      <div className={`sk-card${isAI ? " sk-card-ai" : ""}`}>
        <div className={`sk-ico${isAI ? " sk-ico-ai" : ""} ${color}`}>
          <Icon className="w-[18px] h-[18px]"/>
        </div>
        <span className="sk-lbl">{label}</span>
        <div className="sk-bar"/>
      </div>
    </motion.div>
  )
})

export default SkillCard
