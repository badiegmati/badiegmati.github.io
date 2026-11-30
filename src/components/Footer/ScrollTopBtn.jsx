import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useT } from '../../context/SettingsContext'

/* ─────────────────────── ScrollTopBtn ──────────────────── */
export default function ScrollTopBtn({ reduced }) {
  const t = useT()
  const [show, setShow] = useState(false);

  useEffect(() => {
    const fn = () => setShow(window.scrollY > 500);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0  }}
          exit={{ opacity: 0, scale: 0, y: 20    }}
          whileHover={reduced ? {} : { scale: 1.1, y: -4 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="on-dark fixed bottom-8 right-8 z-50 group"
          aria-label={t('Retour en haut')}
        >
          {/* glow */}
          <div
            className="absolute -inset-3 rounded-full blur-lg opacity-0
                       group-hover:opacity-40 transition-opacity duration-400"
            style={{
              background: 'linear-gradient(135deg,#2563eb,#6366f1)',
            }}
          />
          <div
            className="relative p-3.5 rounded-full text-white shadow-2xl
                       transition-shadow duration-300"
            style={{
              background: 'linear-gradient(135deg,#2563eb,#6366f1)',
              boxShadow: '0 8px 32px rgba(99,102,241,0.30)',
            }}
          >
            <motion.div
              animate={reduced ? {} : { y: [0, -3, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowUp size={20} />
            </motion.div>
          </div>

          {/* tooltip */}
          <div
            className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap
                       text-white text-xs py-1 px-2.5 rounded-lg
                       opacity-0 group-hover:opacity-100
                       transition-opacity duration-200 pointer-events-none shadow-xl
                       border border-white/[0.07]"
            style={{
              background: 'linear-gradient(145deg,rgb(var(--s-1)/0.97),rgb(var(--s-2)/0.99))',
            }}
          >
            {t('Retour en haut')}
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
