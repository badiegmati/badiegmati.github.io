import { useEffect } from 'react'

/**
 * PERFORMANCE — met en pause toutes les animations CSS des sections hors écran.
 * Marque chaque <section>/<footer> avec data-offscreen="true|false" ; la règle CSS
 * correspondante (perf.css) suspend animation-play-state. Aucun changement visuel.
 */
export default function useOffscreenPause(rootRef) {
  useEffect(() => {
    const root = rootRef.current
    if (!root || !('IntersectionObserver' in window)) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.dataset.offscreen = e.isIntersecting ? 'false' : 'true'
      },
      { rootMargin: '300px 0px' },
    )

    const watch = () => root.querySelectorAll('main > section, main > div, footer').forEach((el) => io.observe(el))
    watch()
    // les sections sont chargées à la demande (lazy) : on observe aussi les ajouts
    const mo = new MutationObserver(watch)
    mo.observe(root, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [rootRef])
}
