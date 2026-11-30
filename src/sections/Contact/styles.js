
/* ─────────────────────── CSS injection (même pattern que Skills) ── */
export const CONTACT_STYLES = `
  @keyframes ct-orb-drift-a {
    0%,100% { transform: translate(0,0) scale(1) }
    33%     { transform: translate(28px,-18px) scale(1.06) }
    66%     { transform: translate(-14px,22px) scale(0.97) }
  }
  @keyframes ct-orb-drift-b {
    0%,100% { transform: translate(0,0) scale(1) }
    40%     { transform: translate(-22px,16px) scale(1.05) }
    75%     { transform: translate(18px,-12px) scale(0.96) }
  }
  @keyframes gradient-x {
    0%,100% { background-position: 0% 50% }
    50%     { background-position: 100% 50% }
  }
  .ct-orb-a { animation: ct-orb-drift-a 12s ease-in-out infinite }
  .ct-orb-b { animation: ct-orb-drift-b 15s ease-in-out infinite }

  @media (prefers-reduced-motion: reduce) {
    .ct-orb-a, .ct-orb-b { animation: none !important }
  }
`;
