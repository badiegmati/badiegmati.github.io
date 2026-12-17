import { useEffect, useRef } from 'react'

/* ═══════════════════════════════════════════════════════════
   COLLAPSIBLE
═══════════════════════════════════════════════════════════ */
export default function Collapsible({ open, id, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (open) {
      el.style.height  = "0px"
      el.style.opacity = "0"
      el.getBoundingClientRect()
      el.style.height  = `${el.scrollHeight}px`
      el.style.opacity = "1"
      const done = () => {
        el.style.height = "auto"
        el.removeEventListener("transitionend", done)
      }
      el.addEventListener("transitionend", done)
    } else {
      el.style.height  = `${el.scrollHeight}px`
      el.getBoundingClientRect()
      el.style.height  = "0px"
      el.style.opacity = "0"
    }
  }, [open])
  return (
    <div id={id} ref={ref} className="sk-collapse" style={{ height: "auto", opacity: 1 }}>
      {children}
    </div>
  )
}
