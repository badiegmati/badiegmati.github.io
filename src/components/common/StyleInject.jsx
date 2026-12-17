import { useEffect } from 'react'

/** Injecte une feuille de style CSS dans <head> (une seule fois par id) et la retire au démontage. */
export default function StyleInject({ id, css }) {
  useEffect(() => {
    if (document.getElementById(id)) return
    const el = document.createElement('style')
    el.id = id
    el.textContent = css
    document.head.appendChild(el)
    return () => el.remove()
  }, [id, css])
  return null
}
