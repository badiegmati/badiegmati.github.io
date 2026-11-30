/* ═══════════════════════════════════════════════════════
   LOADING DOTS — indicator under pills
═══════════════════════════════════════════════════════ */
export default function LoadingDots({ color, reduced }) {
  if (reduced) return null
  return (
    <div className="flex items-center gap-1.5 mt-4" aria-hidden="true">
      {[0, 1, 2].map(i => (
        <div
          key={i}
          className="w-1.5 h-1.5 rounded-full"
          style={{
            background: color,
            animation:  `ld-dot-bounce 1.2s ${i * .2}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  )
}
