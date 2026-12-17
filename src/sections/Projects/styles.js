
/* ═══ CSS injecté ═══ */
export const STYLES = `
  @keyframes pj-grad{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
  @keyframes pj-spin{to{transform:rotate(360deg)}}
  @keyframes pj-spin-r{to{transform:rotate(-360deg)}}
  @keyframes pj-cube{from{transform:rotateX(-20deg) rotateY(0)}to{transform:rotateX(-20deg) rotateY(360deg)}}
  #projects a:focus-visible,#projects button:focus-visible{outline:2px solid #22d3ee;outline-offset:2px}
  .pj-gt{background-size:300% 100%;animation:pj-grad 6s ease infinite;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
  .pj-spin{animation:pj-spin 18s linear infinite}.pj-spin-r{animation:pj-spin-r 18s linear infinite}
  .pj-box{transition:transform .3s ease,border-color .3s ease,box-shadow .3s ease}
  .pj-box:hover{transform:translateY(-4px);border-color:var(--hc)!important;box-shadow:0 24px 60px var(--gl)!important}
  .rk-scene{perspective:900px}
  .rk-cube{position:relative;width:var(--s);height:var(--s);transform-style:preserve-3d;animation:pj-cube 12s linear infinite}
  .rk-f{position:absolute;inset:0;border-radius:calc(var(--s)/10);box-shadow:inset 0 0 0 calc(var(--s)/12) rgba(10,10,20,.55),inset 0 0 0 calc(var(--s)/11) rgb(var(--fg)/calc(.09*var(--fk)))}
  .rk-f1{background:#e63946;transform:translateZ(calc(var(--s)/2))}
  .rk-f2{background:#f4a300;transform:rotateY(180deg) translateZ(calc(var(--s)/2))}
  .rk-f3{background:#2563eb;transform:rotateY(90deg) translateZ(calc(var(--s)/2))}
  .rk-f4{background:#16a34a;transform:rotateY(-90deg) translateZ(calc(var(--s)/2))}
  .rk-f5{background:var(--n-f8fafc);transform:rotateX(90deg) translateZ(calc(var(--s)/2))}
  .rk-f6{background:#facc15;transform:rotateX(-90deg) translateZ(calc(var(--s)/2))}
  @media (prefers-reduced-motion:reduce){.pj-gt,.pj-spin,.pj-spin-r,.rk-cube{animation:none!important}.pj-box,.pj-box:hover{transition:none;transform:none}}
`
