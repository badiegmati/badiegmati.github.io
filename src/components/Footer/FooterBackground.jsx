

export default function FooterBackground() {

  return (
    <>
        {/*
         * ── Top border accent — gradient CSS ──
         * Remplace : border-t border-gray-800/50 (Tailwind)
         * Identique Contact.jsx top border glow
         */}
        <div
          className="absolute top-0 left-0 right-0 h-px pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg,transparent,rgba(99,102,241,0.40),rgba(96,165,250,0.25),transparent)',
          }}
          aria-hidden="true"
        />

        {/*
         * ── Dot grid — aligné Skills.jsx / Contact.jsx ──
         * opacity .038 / 28px (était .02 / 24px)
         */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            backgroundImage:
              'radial-gradient(circle,rgba(148,163,184,0.038) 1px,transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/*
         * ── Vignette — ajoutée (absente avant) ──
         * Identique Skills.jsx / Contact.jsx
         */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 82% 68% at 50% 50%,transparent 38%,rgb(var(--s-base)/0.52) 100%)',
          }}
        />

        {/*
         * ── Orb A — aligné Skills.jsx / Contact.jsx ──
         * #1e40af,#6d28d9 / 380px / blur-[88px] / opacity-[0.06]
         * + animation ft-orb-drift-a (12s)
         * Remplace : bg-blue-500/4 blur-[60px] w-64 h-64 (trop petit, statique)
         */}
        <div
          className="ft-orb-a absolute -top-32 -left-32 w-[380px] h-[380px]
                     rounded-full blur-[88px] opacity-[0.06] pointer-events-none"
          style={{ background: 'radial-gradient(circle,#1e40af,#6d28d9)' }}
          aria-hidden="true"
        />

        {/*
         * ── Orb B — aligné Skills.jsx / Contact.jsx ──
         * #7c3aed,#0891b2 / 320px / blur-[88px] / opacity-[0.05]
         * + animation ft-orb-drift-b (15s)
         * Remplace : bg-purple-500/4 blur-[60px] w-64 h-64 (trop petit, statique)
         */}
        <div
          className="ft-orb-b absolute -bottom-32 -right-32 w-[320px] h-[320px]
                     rounded-full blur-[88px] opacity-[0.05] pointer-events-none"
          style={{ background: 'radial-gradient(circle,#7c3aed,#0891b2)' }}
          aria-hidden="true"
        />
    </>
  )
}
