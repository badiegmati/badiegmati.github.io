import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, Sparkles, X } from 'lucide-react'
import MobileMenu from './MobileMenu'
import NavLink from './NavLink'
import { NAV_ITEMS as RAW_NAV_ITEMS } from './navItems'
import LangToggle from '../controls/LangToggle'
import ThemeToggle from '../controls/ThemeToggle'
import { useDeepT, useT } from '../../context/SettingsContext'
import { EASE_EXPO } from '../../lib/easing'

/* ── Header principal ── */
export default function Header() {
  const t = useT()
  const NAV_ITEMS = useDeepT(RAW_NAV_ITEMS)
  const reduced   = useReducedMotion()
  const headerRef = useRef(null)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const [scrolled,  setScrolled]  = useState(false)
  const progressRef = useRef(null)
  const [active,    setActive]    = useState('home')

  /**
   * Suivi du défilement — PERFORMANCE
   * • aucune lecture de mise en page à chaque image : les positions des sections sont mesurées
   *   uniquement quand la taille de la page change (ResizeObserver) ;
   * • la barre de progression est écrite directement dans le DOM (pas de re-render React) ;
   * • setState n'est appelé que si la valeur change (React ignore les valeurs identiques).
   */
  useEffect(() => {
    const ids = RAW_NAV_ITEMS.map(item => item.href.substring(1))
    let ticking = false
    let maxScroll = 0
    let spans = []

    const measure = () => {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      spans = ids.flatMap(id => {
        const el = document.getElementById(id)
        if (!el) return []
        const r = el.getBoundingClientRect()
        return [{ id, top: r.top + window.scrollY, bottom: r.bottom + window.scrollY }]
      })
    }

    const update = () => {
      ticking = false
      const sy = window.scrollY
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${maxScroll > 0 ? Math.min(1, sy / maxScroll) : 0})`
      }
      setScrolled(sy > 50)

      const line = sy + 120
      let cur = 'home'
      for (const sp of spans) if (line >= sp.top && line <= sp.bottom) cur = sp.id
      setActive(cur)
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }

    measure()
    update()
    const ro = new ResizeObserver(() => { measure(); update() })   // sections chargées à la demande, changement de langue…
    ro.observe(document.body)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleNavClick = useCallback((e, href) => {
    e.preventDefault()
    const el = document.getElementById(href.substring(1))
    if (!el) return
    const offset = (headerRef.current?.offsetHeight ?? 72) + 8
    window.scrollTo({ top: el.offsetTop - offset, behavior: 'smooth' })
    setMenuOpen(false)
  }, [])

  return (
    <>
      {/* Barre de progression scroll — CSS transform, pas de motion style */}
      <div
        ref={progressRef}
        className="fixed top-0 left-0 right-0 h-0.5 z-[60] will-change-transform
                   bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500
                   origin-left"
        style={{ transform: 'scaleX(0)' }}
        aria-hidden="true"
      />

      <motion.header
        ref={headerRef}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE_EXPO }}
        className={`fixed top-0 w-full z-50 transition-[background-color,box-shadow,border-color] duration-500
                    ${scrolled
                      ? 'bg-gray-950/90 backdrop-blur-xl shadow-2xl shadow-black/40 border-b border-gray-800/50'
                      : 'bg-transparent'
                    }`}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/3
                        via-transparent to-transparent pointer-events-none" />

        <nav className="container relative mx-auto px-4 md:px-8 py-3.5">
          <div className="flex items-center justify-between gap-6">

            {/* Logo */}
            <motion.a
              href="#home"
              onClick={e => handleNavClick(e, '#home')}
              whileHover={reduced ? {} : { scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="group relative flex items-center gap-2.5 px-4 py-2 rounded-xl
                         bg-gray-900/70 border border-gray-700/50 backdrop-blur-sm
                         hover:border-gray-600/70 transition-colors duration-300"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20
                              rounded-xl blur opacity-0 group-hover:opacity-100
                              transition-opacity duration-300 pointer-events-none" />

              {/* Sparkles : rotation CSS plutôt que motion.div infini */}
              <Sparkles
                size={17}
                className="text-blue-400 relative"
                style={{
                  animation: reduced ? 'none' : 'spin 20s linear infinite',
                }}
              />

              <span className="relative text-xl font-black tracking-tight
                               text-transparent bg-clip-text
                               bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400
                               animate-gradient-x">
                BG
              </span>

              {/* Pulse dot — CSS animation */}
              <div className="relative w-1.5 h-1.5">
                <div className="absolute inset-0 rounded-full bg-cyan-400 animate-ping opacity-70" />
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              </div>
            </motion.a>

            {/* Desktop nav */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden:  { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
              }}
              className="hidden lg:flex items-center gap-1"
            >
              {NAV_ITEMS.map((item, i) => (
                <motion.div
                  key={i}
                  variants={{
                    hidden:  { y: -16, opacity: 0 },
                    visible: { y: 0, opacity: 1,
                      transition: { type: 'spring', stiffness: 300, damping: 24 }
                    },
                  }}
                >
                  <NavLink
                    item={item}
                    isActive={active === item.href.substring(1)}
                    onClick={e => handleNavClick(e, item.href)}
                  />
                </motion.div>
              ))}
            </motion.div>

            <div className="flex items-center gap-2">
              {/* Langue + Thème (dans le menu sur très petits écrans) */}
              <div className="hidden sm:flex items-center gap-2">
                <LangToggle />
                <ThemeToggle />
              </div>

            {/* Mobile burger */}
            <motion.button
              whileHover={reduced ? {} : { scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => setMenuOpen(o => !o)}
              className="lg:hidden relative p-2.5 rounded-xl bg-gray-800/60
                         border border-gray-700/50 hover:border-gray-600/70
                         backdrop-blur-sm transition-colors duration-200"
              aria-label={menuOpen ? t('Fermer le menu') : t('Ouvrir le menu')}
            >
              <AnimatePresence mode="wait">
                {menuOpen ? (
                  <motion.div key="x"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0,   opacity: 1 }}
                    exit={{ rotate: 90,    opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="text-white" size={21} />
                  </motion.div>
                ) : (
                  <motion.div key="m"
                    initial={{ rotate: 90,  opacity: 0 }}
                    animate={{ rotate: 0,   opacity: 1 }}
                    exit={{ rotate: -90,   opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="text-white" size={21} />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Dot pulsant — CSS au lieu de motion */}
              {!menuOpen && (
                <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full
                               bg-gradient-to-r from-blue-500 to-purple-500 animate-pulse" />
              )}
            </motion.button>
            </div>
          </div>
        </nav>
      </motion.header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeSection={active}
      />

      {/* spin CSS défini une seule fois dans App.css normalement,
          mais ajouté ici en fallback si besoin */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg);   }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </>
  )
}
