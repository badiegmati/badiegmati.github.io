
/* ─────────────────────── CSS injection ─────────────────── */
export const FOOTER_STYLES = `
  @keyframes ft-orb-drift-a {
    0%,100% { transform: translate(0,0) scale(1) }
    33%     { transform: translate(28px,-18px) scale(1.06) }
    66%     { transform: translate(-14px,22px) scale(0.97) }
  }
  @keyframes ft-orb-drift-b {
    0%,100% { transform: translate(0,0) scale(1) }
    40%     { transform: translate(-22px,16px) scale(1.05) }
    75%     { transform: translate(18px,-12px) scale(0.96) }
  }
  .ft-orb-a { animation: ft-orb-drift-a 12s ease-in-out infinite }
  .ft-orb-b { animation: ft-orb-drift-b 15s ease-in-out infinite }

  @media (prefers-reduced-motion: reduce) {
    .ft-orb-a, .ft-orb-b { animation: none !important }
  }
`;
