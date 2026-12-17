
/* ═══════════════════════════════════════════════════════
   CSS INJECTION — Zero Lag
═══════════════════════════════════════════════════════ */
export const LOADER_STYLES = `
  /* ── Keyframes ── */
  @keyframes ld-orb-a {
    0%,100% { transform: translate(0,0) scale(1) }
    50%     { transform: translate(20px,-14px) scale(1.06) }
  }
  @keyframes ld-orb-b {
    0%,100% { transform: translate(0,0) scale(1) }
    50%     { transform: translate(-18px,16px) scale(1.05) }
  }
  @keyframes ld-grad {
    0%,100% { background-position: 0% 50% }
    50%     { background-position: 100% 50% }
  }
  @keyframes ld-shimmer {
    0%   { transform: translateX(-100%) skewX(-12deg) }
    100% { transform: translateX(500%) skewX(-12deg) }
  }
  @keyframes ld-scan {
    0%   { transform: translateY(-100%) }
    100% { transform: translateY(100vh)  }
  }
  @keyframes ld-rain {
    0%   { transform: translateY(-30px); opacity:0   }
    12%  { opacity:.75 }
    88%  { opacity:.55 }
    100% { transform: translateY(105vh); opacity:0   }
  }
  @keyframes ld-cw {
    to { transform: translate(-50%,-50%) rotate(360deg) }
  }
  @keyframes ld-ccw {
    to { transform: translate(-50%,-50%) rotate(-360deg) }
  }
  @keyframes ld-ring {
    0%   { transform:translate(-50%,-50%) scale(1);   opacity:.55 }
    100% { transform:translate(-50%,-50%) scale(2.6); opacity:0   }
  }
  @keyframes ld-holo {
    0%,100% { opacity:.18 }
    50%     { opacity:.65 }
  }
  @keyframes ld-float {
    0%,100% { transform: translateY(0px)  }
    50%     { transform: translateY(-7px) }
  }
  @keyframes ld-twinkle {
    0%,100% { opacity:.14; transform:scale(1)   }
    50%     { opacity:.9;  transform:scale(1.5) }
  }
  @keyframes ld-conic {
    to { transform: translate(-50%,-50%) rotate(360deg) }
  }
  @keyframes ld-breathe {
    0%,100% { opacity:.55; transform:scale(1)    }
    50%     { opacity:.85; transform:scale(1.015) }
  }
  @keyframes ld-dot-bounce {
    0%,80%,100% { transform:scale(0.6); opacity:.4 }
    40%         { transform:scale(1);   opacity:1   }
  }
  @keyframes ld-bar-glow {
    0%,100% { box-shadow: 0 0 8px currentColor  }
    50%     { box-shadow: 0 0 22px currentColor  }
  }
  @keyframes ld-pill-in {
    from { opacity:0; transform:translateY(10px) scale(.85) }
    to   { opacity:1; transform:translateY(0)    scale(1)   }
  }

  /* ── Utility classes ── */
  .ld-orb-a   { animation: ld-orb-a   6s ease-in-out infinite alternate }
  .ld-orb-b   { animation: ld-orb-b   8s ease-in-out infinite alternate }
  .ld-shimmer { animation: ld-shimmer 2s ease-in-out infinite }
  .ld-float   { animation: ld-float   3.8s ease-in-out infinite }
  .ld-holo    { animation: ld-holo    3s   ease-in-out infinite }
  .ld-breathe { animation: ld-breathe 3.2s ease-in-out infinite }

  /* ── GPU-only properties ── */
  .ld-gpu {
    will-change: transform, opacity;
    transform: translateZ(0);
    backface-visibility: hidden;
  }

  /* ── Scrollbar hidden ── */
  .ld-root { overflow: hidden }

  /* ── Reduced motion ── */
  @media (prefers-reduced-motion: reduce) {
    .ld-orb-a, .ld-orb-b, .ld-shimmer,
    .ld-float, .ld-holo, .ld-breathe,
    .ld-gpu { animation: none !important }
  }

  /* ── Mobile touch ── */
  .ld-touch { -webkit-tap-highlight-color: transparent }
`
