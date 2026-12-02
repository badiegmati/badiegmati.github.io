import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Clock } from 'lucide-react'
import { EASE_BACK, EASE_EXPO } from '../../lib/easing'

/* ─────────────────────── ContactCard ─────────────────────── */
export default function ContactCard({ info, reduced, index }) {
  const [hovered, setHovered] = useState(false);
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true });
  const Icon   = info.icon;
  const Tag    = info.href ? motion.a : motion.div;
  const extra  = info.href ? { href: info.href } : {};

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28, scale: 0.92, filter: 'blur(8px)' }}
      animate={inView ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' } : {}}
      transition={{ delay: index * 0.1, duration: 0.7, ease: EASE_BACK, filter: { delay: index * 0.1, duration: 0.7, ease: EASE_EXPO } }}
    >
      <Tag
        {...extra}
        whileHover={reduced ? {} : { y: -8, scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 280, damping: 20 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`group relative block cursor-${info.href ? 'pointer' : 'default'}`}
      >
        {/* Ambient glow CSS */}
        <div
          className={`absolute -inset-3 bg-gradient-to-br ${info.glow}
                      rounded-[28px] blur-2xl pointer-events-none transition-opacity duration-450`}
          style={{ opacity: hovered && !reduced ? 0.45 : 0 }}
          aria-hidden="true"
        />

        <div
          className="relative flex items-center gap-4 p-5 rounded-2xl border overflow-hidden
                     transition-all duration-300"
          style={{
            background: hovered
              ? 'linear-gradient(145deg,rgb(var(--s-1)/0.97) 0%,rgb(var(--s-2)/0.99) 100%)'
              : 'linear-gradient(145deg,rgb(var(--s-1)/0.92) 0%,rgb(var(--s-2)/0.96) 100%)',
            backdropFilter: 'blur(24px)',
            borderColor: hovered ? 'rgb(var(--fg)/calc(0.14*var(--fk)))' : 'rgb(var(--fg)/calc(0.07*var(--fk)))',
          }}
        >
          {/* top accent line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ delay: index * 0.1 + 0.3, duration: 0.9, ease: EASE_EXPO }}
            style={{ originX: 0 }}
            className={`absolute top-0 left-0 right-0 h-px
                        bg-gradient-to-r ${info.gradient} opacity-0
                        group-hover:opacity-90 transition-opacity duration-300`}
          />

          {/* animated left border */}
          <motion.div
            animate={hovered && !reduced ? { scaleY: 1, opacity: 1 } : { scaleY: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_EXPO }}
            className={`absolute left-0 top-0 bottom-0 w-[2px] origin-top rounded-r-full
                        bg-gradient-to-b ${info.gradient}`}
          />

          {/* icon */}
          <motion.div
            animate={hovered && !reduced ? { rotate: 12, scale: 1.12 } : { rotate: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 14 }}
            className="relative flex-shrink-0"
          >
            <div className={`absolute inset-0 rounded-xl blur-md opacity-40
                             bg-gradient-to-br ${info.gradient}`} />
            <div className={`relative p-3 rounded-xl bg-gradient-to-br ${info.gradient}
                             shadow-lg ring-1 ring-white/15`}>
              <Icon className="text-white" size={20} />
            </div>

            {/* Pulse ring CSS — même pattern que Skills sk-ping */}
            <div
              className="absolute inset-0 rounded-xl border border-white/25 animate-ping"
              style={{
                animationDelay: `${index * 0.4}s`,
                animationDuration: '3s',
              }}
            />
          </motion.div>

          {/* text */}
          <div className="flex-1 min-w-0">
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-0.5">
              {info.title}
            </p>
            <p className="text-white font-semibold text-sm truncate mb-1
                          group-hover:text-blue-100 transition-colors duration-300">
              {info.value}
            </p>
            <div className="flex items-center gap-1.5">
              <Clock size={11} className={info.color} />
              <span className="text-gray-500 text-xs">{info.desc}</span>
            </div>
          </div>

          {/* arrow */}
          {info.href && (
            <motion.div
              animate={hovered && !reduced ? { x: 0, opacity: 1 } : { x: -8, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex-shrink-0"
            >
              <ArrowRight size={16} className={info.color} />
            </motion.div>
          )}

          {/* Corner dots CSS — identique Skills */}
          <div className="absolute bottom-2 right-2 flex gap-1 opacity-15">
            {[0, 1, 2].map(i => (
              <div
                key={i}
                className="w-1 h-1 rounded-full bg-white animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </Tag>
    </motion.div>
  );
}
