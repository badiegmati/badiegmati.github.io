/* ═══ Données ═══ */
export const FACES = [['#e63946', 'Avant'], ['#f4a300', 'Arrière'], ['#2563eb', 'Droite'], ['#16a34a', 'Gauche'], ['var(--n-f8fafc)', 'Haut'], ['#facc15', 'Bas']]

export default function Cube({ s = 64 }) {
  return (
    <div className="rk-scene"><div className="rk-cube" style={{ '--s': `${s}px` }}>
      {[1, 2, 3, 4, 5, 6].map((n) => <div key={n} className={`rk-f rk-f${n}`} />)}
    </div></div>
  )
}
