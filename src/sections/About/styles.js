
/* ═══════════════════════════════════════════════════════════
   CSS INJECTION — Pattern identique Skills.jsx
   Palette identique GlobalBackground
═══════════════════════════════════════════════════════════ */
export const STYLES = `
  /* ── Keyframes ── */
  @keyframes ab-grad {
    0%,100% { background-position: 0% 50% }
    50%      { background-position: 100% 50% }
  }
  @keyframes ab-orb-drift-a {
    0%,100% { transform: translate(0,0) scale(1) }
    33%     { transform: translate(28px,-18px) scale(1.06) }
    66%     { transform: translate(-14px,22px) scale(0.97) }
  }
  @keyframes ab-orb-drift-b {
    0%,100% { transform: translate(0,0) scale(1) }
    40%     { transform: translate(-22px,16px) scale(1.05) }
    75%     { transform: translate(18px,-12px) scale(0.96) }
  }
  @keyframes ab-spin-cw  { to { transform: rotate(360deg)  } }
  @keyframes ab-spin-ccw { to { transform: rotate(-360deg) } }
  @keyframes ab-float {
    0%,100% { transform: translateY(0) }
    50%     { transform: translateY(-5px) }
  }

  /* ── Gradient animated text ── */
  .ab-gt {
    background-size: 300% 100%;
    animation: ab-grad 6s ease infinite;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* ── Orbs ── */
  .ab-orb-a { animation: ab-orb-drift-a 12s ease-in-out infinite }
  .ab-orb-b { animation: ab-orb-drift-b 15s ease-in-out infinite }

  /* ── Spin ── */
  .ab-spin   { animation: ab-spin-cw  18s linear infinite }
  .ab-spin-r { animation: ab-spin-ccw 18s linear infinite }
  .ab-spin-slow { animation: ab-spin-cw 14s linear infinite }
  .ab-float  { animation: ab-float 4s ease-in-out infinite }

  /* ── Shimmer bar ── */
  .ab-shimmer-bar {
    transition: width .4s cubic-bezier(.16,1,.3,1), opacity .3s ease;
  }

  /* ══════════════════════════════════════════
     Reduced motion
  ══════════════════════════════════════════ */
  @media (prefers-reduced-motion: reduce) {
    .ab-gt, .ab-orb-a, .ab-orb-b,
    .ab-spin, .ab-spin-r, .ab-spin-slow, .ab-float {
      animation: none !important;
    }
    .ab-gt {
      -webkit-text-fill-color: transparent;
    }
  }
`
