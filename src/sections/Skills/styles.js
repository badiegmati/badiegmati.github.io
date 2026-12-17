
/* ═══════════════════════════════════════════════════════════
   CSS INJECTION — Palette identique à GlobalBackground
   Bleu #3b82f6 · Violet #8b5cf6 · Cyan #06b6d4 · Indigo #6366f1
═══════════════════════════════════════════════════════════ */
export const STYLES = `
  /* ── Keyframes ── */
  @keyframes sk-grad {
    0%,100% { background-position: 0% 50% }
    50%      { background-position: 100% 50% }
  }
  @keyframes sk-orb-drift-a {
    0%,100% { transform: translate(0,0) scale(1) }
    33%     { transform: translate(28px,-18px) scale(1.06) }
    66%     { transform: translate(-14px,22px) scale(0.97) }
  }
  @keyframes sk-orb-drift-b {
    0%,100% { transform: translate(0,0) scale(1) }
    40%     { transform: translate(-22px,16px) scale(1.05) }
    75%     { transform: translate(18px,-12px) scale(0.96) }
  }
  @keyframes sk-spin-cw  { to { transform: rotate(360deg) } }
  @keyframes sk-spin-ccw { to { transform: rotate(-360deg) } }
  @keyframes sk-ping-ring {
    0%   { transform: scale(1); opacity: .55 }
    100% { transform: scale(2.1); opacity: 0 }
  }
  @keyframes sk-sweep {
    0%   { left: -80% }
    100% { left: 130% }
  }
  @keyframes sk-float {
    0%,100% { transform: translateY(0) }
    50%     { transform: translateY(-5px) }
  }
  @keyframes sk-holo-border {
    0%,100% { opacity: .25 }
    50%     { opacity: .65 }
  }
  @keyframes sk-scan {
    0%   { transform: translateY(-100%) }
    100% { transform: translateY(100vh) }
  }

  /* ── Gradient animated text ── */
  .sk-gt {
    background-size: 280% 280%;
    animation: sk-grad 5s ease infinite;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* ── Orbs ── */
  .sk-orb-a { animation: sk-orb-drift-a 12s ease-in-out infinite }
  .sk-orb-b { animation: sk-orb-drift-b 15s ease-in-out infinite }

  /* ── Spin ── */
  .sk-spin   { animation: sk-spin-cw  18s linear infinite }
  .sk-spin-r { animation: sk-spin-ccw 18s linear infinite }
  .sk-float  { animation: sk-float 4s ease-in-out infinite }

  /* ── Ping ── */
  .sk-ping { animation: sk-ping-ring 2.6s ease-out infinite }

  /* ── Holo border pulse ── */
  .sk-holo { animation: sk-holo-border 3s ease-in-out infinite }

  /* ══════════════════════════════════════════
     SKILL CARD — compact, GPU-only hover
  ══════════════════════════════════════════ */
  .sk-card {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 11px 8px 10px;
    gap: 7px;
    border-radius: 13px;
    border: 1px solid rgb(var(--fg)/calc(.052*var(--fk)));
    cursor: default;
    user-select: none;
    overflow: hidden;
    transition:
      transform .26s cubic-bezier(.34,1.56,.64,1),
      box-shadow .26s ease,
      border-color .22s ease;
    will-change: transform;
    background: linear-gradient(
      150deg,
      rgb(var(--s-1)/.97) 0%,
      rgb(var(--s-2)/.99)  100%
    );
    box-shadow:
      0 2px 10px rgb(var(--sh)/calc(.38*var(--sk))),
      inset 0 1px 0 rgb(var(--fg)/calc(.022*var(--fk)));
  }
  .sk-card:hover {
    transform: translateY(-6px) scale(1.055);
    border-color: rgba(99,102,241,.28);
    box-shadow:
      0 16px 36px rgb(var(--sh)/calc(.52*var(--sk))),
      0  0   20px rgba(99,102,241,.08),
      inset 0 1px 0 rgb(var(--fg)/calc(.04*var(--fk)));
  }
  .sk-card:active {
    transform: translateY(-1px) scale(.95);
    transition-duration: .1s;
  }

  /* AI variant */
  .sk-card-ai {
    background: linear-gradient(
      150deg,
      rgb(var(--s-ai1)/.96) 0%,
      rgb(var(--s-ai2)/.99) 100%
    );
    border-color: rgba(139,92,246,.13);
    box-shadow:
      0 2px 12px rgba(109,40,217,.13),
      inset 0 1px 0 rgba(167,139,250,.04);
  }
  .sk-card-ai:hover {
    border-color: rgba(139,92,246,.32);
    box-shadow:
      0 16px 36px rgba(109,40,217,.22),
      0  0   24px rgba(139,92,246,.1),
      inset 0 1px 0 rgba(167,139,250,.06);
  }

  /* Sweep shimmer */
  .sk-card::before {
    content: '';
    position: absolute;
    top: 0; bottom: 0;
    width: 38%;
    background: linear-gradient(
      90deg,
      transparent,
      rgb(var(--fg)/calc(.062*var(--fk))),
      transparent
    );
    transform: skewX(-14deg);
    left: -80%;
    pointer-events: none;
  }
  .sk-card:hover::before {
    animation: sk-sweep .5s ease forwards;
  }

  /* Top holographic accent */
  .sk-card::after {
    content: '';
    position: absolute;
    top: 0; left: 18%; right: 18%;
    height: 1px;
    border-radius: 999px;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(99,102,241,.55),
      transparent
    );
    opacity: 0;
    transition: opacity .24s ease;
  }
  .sk-card:hover::after { opacity: 1 }
  .sk-card-ai::after {
    background: linear-gradient(
      90deg,
      transparent,
      rgba(167,139,250,.65),
      transparent
    );
  }

  /* Icon box */
  .sk-ico {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px; height: 36px;
    border-radius: 10px;
    background: rgb(var(--fg)/calc(.055*var(--fk)));
    border: 1px solid rgb(var(--fg)/calc(.058*var(--fk)));
    transition:
      background .24s ease,
      transform  .26s cubic-bezier(.34,1.56,.64,1),
      box-shadow .24s ease;
    flex-shrink: 0;
  }
  .sk-card:hover .sk-ico {
    background: rgba(99,102,241,.14);
    transform: rotate(7deg) scale(1.14);
    box-shadow: 0 0 12px rgba(99,102,241,.2);
  }
  .sk-ico-ai {
    background: rgba(139,92,246,.17);
    border-color: rgba(139,92,246,.22);
  }
  .sk-card-ai:hover .sk-ico-ai {
    background: rgba(139,92,246,.3);
    box-shadow: 0 0 14px rgba(139,92,246,.25);
  }

  /* Label */
  .sk-lbl {
    font-size: 9.5px;
    font-weight: 600;
    color: rgb(var(--fg)/calc(.68*var(--fk)));
    text-align: center;
    line-height: 1.2;
    letter-spacing: .025em;
    transition: color .22s ease;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    padding: 0 2px;
  }
  .sk-card:hover .sk-lbl { color: rgb(var(--fg)/calc(.96*var(--fk))) }

  /* Bottom indicator */
  .sk-bar {
    height: 2px;
    border-radius: 999px;
    background: rgba(99,102,241,.35);
    width: 14px;
    transition:
      width   .38s cubic-bezier(.16,1,.3,1),
      background .26s ease,
      opacity .26s ease;
  }
  .sk-card:hover .sk-bar {
    width: 26px;
    background: rgba(99,102,241,.75);
  }
  .sk-card-ai .sk-bar  { background: rgba(139,92,246,.42) }
  .sk-card-ai:hover .sk-bar { background: rgba(167,139,250,.8) }

  /* ══════════════════════════════════════════
     STAT CARD
  ══════════════════════════════════════════ */
  .sk-stat {
    transition:
      transform .3s cubic-bezier(.34,1.56,.64,1),
      box-shadow .3s ease;
    will-change: transform;
  }
  .sk-stat:hover {
    transform: translateY(-7px) scale(1.038);
  }

  /* ══════════════════════════════════════════
     FILTER BUTTON
  ══════════════════════════════════════════ */
  .sk-flt {
    transition:
      transform .22s cubic-bezier(.34,1.56,.64,1),
      background .18s ease,
      border-color .18s ease,
      color .18s ease;
    will-change: transform;
  }
  .sk-flt:hover  { transform: translateY(-2px) scale(1.06) }
  .sk-flt:active { transform: scale(.92); transition-duration: .08s }

  /* ══════════════════════════════════════════
     CATEGORY
  ══════════════════════════════════════════ */
  .sk-cat-ico {
    transition: transform .3s cubic-bezier(.34,1.56,.64,1);
    will-change: transform;
  }
  .sk-cat-ico:hover { transform: rotate(10deg) scale(1.14) }

  /* ══════════════════════════════════════════
     COLLAPSE
  ══════════════════════════════════════════ */
  .sk-collapse {
    overflow: hidden;
    will-change: height;
    transition:
      height  .46s cubic-bezier(.16,1,.3,1),
      opacity .36s cubic-bezier(.16,1,.3,1);
  }

  .sk-chev {
    display: block;
    transition: transform .4s cubic-bezier(.16,1,.3,1);
  }

  /* ── Bottom bar expand ── */
  .sk-expand-bar {
    transition: width .44s cubic-bezier(.16,1,.3,1), opacity .3s ease;
  }

  /* ══════════════════════════════════════════
     Reduced motion
  ══════════════════════════════════════════ */
  @media (prefers-reduced-motion: reduce) {
    .sk-gt, .sk-orb-a, .sk-orb-b, .sk-spin, .sk-spin-r,
    .sk-float, .sk-ping, .sk-holo, .sk-card, .sk-stat,
    .sk-flt, .sk-cat-ico {
      animation: none !important;
      transition: none !important;
      transform: none !important;
    }
  }
`
