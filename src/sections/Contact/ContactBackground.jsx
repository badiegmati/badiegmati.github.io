

export default function ContactBackground() {

  return (
    <>
        {/*
         * ── Dot grid — aligné Skills.jsx ──
         * Skills : opacity .038 / 28px
         * Contact : idem (était .048 / 32px → corrigé)
         */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            backgroundImage: 'radial-gradient(circle,rgba(148,163,184,0.038) 1px,transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/*
         * ── Vignette — alignée Skills.jsx ──
         * Skills : ellipse 82% 68% / rgb(var(--s-base)/.52)
         * Contact : idem (était 85% 85% / .72 → corrigé)
         */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background: 'radial-gradient(ellipse 82% 68% at 50% 50%,transparent 38%,rgb(var(--s-base)/0.52) 100%)',
          }}
        />

        {/*
         * ── Orb A — aligné Skills.jsx ──
         * Skills  : #1e40af,#6d28d9 / -top-32 -left-32 / 380px / blur-[88px] / opacity-[0.06]
         * Contact : idem (était #1d4ed8 / 700px / classes App.css → corrigé)
         * Animation : ct-orb-drift-a (12s) = sk-orb-drift-a
         */}
        <div
          className="ct-orb-a absolute -top-32 -left-32 w-[380px] h-[380px]
                     rounded-full blur-[88px] opacity-[0.06] pointer-events-none"
          style={{ background: 'radial-gradient(circle,#1e40af,#6d28d9)' }}
          aria-hidden="true"
        />

        {/*
         * ── Orb B — aligné Skills.jsx ──
         * Skills  : #7c3aed,#0891b2 / -bottom-32 -right-32 / 320px / blur-[88px] / opacity-[0.05]
         * Contact : idem (était #be185d / 600px → corrigé, couleur cyan alignée GlobalBackground)
         * Animation : ct-orb-drift-b (15s) = sk-orb-drift-b
         */}
        <div
          className="ct-orb-b absolute -bottom-32 -right-32 w-[320px] h-[320px]
                     rounded-full blur-[88px] opacity-[0.05] pointer-events-none"
          style={{ background: 'radial-gradient(circle,#7c3aed,#0891b2)' }}
          aria-hidden="true"
        />
    </>
  )
}
