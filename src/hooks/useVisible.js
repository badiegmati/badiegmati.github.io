import { useEffect, useState } from 'react'

/** true tant que l'élément est (presque) visible à l'écran — sert à suspendre des boucles JS hors écran. */
export default function useVisible(ref, margin = '200px') {
  const [inView, setInView] = useState(true)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: margin })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, margin])
  return inView
}
