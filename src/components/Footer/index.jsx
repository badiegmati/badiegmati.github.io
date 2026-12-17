import { useReducedMotion } from 'framer-motion'
import { Rocket, Terminal } from 'lucide-react'
import ScrollTopBtn from './ScrollTopBtn'
import { FOOTER_STYLES } from './styles'
import StyleInject from '../common/StyleInject'
import FooterBackground from './FooterBackground'
import FooterBottom from './FooterBottom'
import FooterBrand from './FooterBrand'
import FooterMadeWith from './FooterMadeWith'
import FooterNav from './FooterNav'
import FooterSocials from './FooterSocials'
import FooterStats from './FooterStats'

/* ─────────────────────── Footer (main) ─────────────────── */
export default function Footer() {
  const reduced = useReducedMotion();

  return (
    <>
      <StyleInject id="ft-bg-v1" css={FOOTER_STYLES} />

      <footer
        className="relative overflow-hidden"
        style={{
          /*
           * ── ALIGNEMENT Skills.jsx / Contact.jsx ──
           * Transparent en haut → semi-opaque en bas
           * GlobalBackground canvas (fixed) transparaît → cohérence totale
           * Remplace : bg-gray-950 (solide, bloquait le canvas)
           */
          background:
            'linear-gradient(180deg,rgb(var(--s-base)/0) 0%,rgb(var(--s-base)/0.55) 40%,rgb(var(--s-base)/0.85) 100%)',
        }}
      >
        <FooterBackground />

        <div className="container relative mx-auto px-4 md:px-8 py-16 z-10">
          <div className="max-w-6xl mx-auto">

            <FooterBrand />
            <FooterStats />

            {/* ── Main grid : socials + nav ── */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-14">
              <FooterSocials />
              <FooterNav />
            </div>

            <FooterMadeWith />
            <FooterBottom />

          </div>
        </div>

        {/* Corner icons décoratifs */}
        <div className="absolute bottom-5 left-5 opacity-[0.06] pointer-events-none">
          <Terminal size={36} className="text-indigo-400" />
        </div>
        <div className="absolute bottom-5 right-5 opacity-[0.06] pointer-events-none">
          <Rocket size={36} className="text-violet-400" />
        </div>
      </footer>

      <ScrollTopBtn reduced={reduced} />
    </>
  );
}

