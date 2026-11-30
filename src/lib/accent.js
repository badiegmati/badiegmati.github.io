/**
 * Couleur d'accent adaptative.
 * Nuit : --ak = 1  → la couleur est rendue exactement telle quelle.
 * Jour : --ak = .62 → mélangée à l'encre foncée pour rester lisible sur fond clair.
 */
export const ink = (color) => `color-mix(in srgb, ${color} calc(100% * var(--ak)), #0f172a)`
