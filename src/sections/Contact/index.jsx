import StyleInject from '../../components/common/StyleInject'
import { CONTACT_STYLES } from './styles'
import ContactBackground from './ContactBackground'
import ContactForm from './ContactForm'
import ContactHeader from './ContactHeader'
import ContactSidebar from './ContactSidebar'

/* ─────────────────────── Contact (main) ─────────────────── */
export default function Contact() {
  return (
    <>
      {/*
       * StyleInject : keyframes ct-orb-drift-a/b + gradient-x
       * Même pattern d'injection que Skills.jsx (StyleInject)
       */}
      <StyleInject id="ct-bg-v1" css={CONTACT_STYLES} />

      <section
        id="contact"
        className="relative py-20 sm:py-28 lg:py-36 overflow-hidden"
        style={{
          /*
           * ── ALIGNEMENT Skills.jsx ──
           * Skills : linear-gradient(180deg, rgb(var(--s-base)/0) 0%, rgb(var(--s-base)/.55) 40%, rgb(var(--s-base)/.62) 100%)
           * Contact : même logique transparent → semi-opaque
           * GlobalBackground (canvas fixed) transparaît → cohérence totale
           */
          background: 'linear-gradient(180deg,rgb(var(--s-base)/0) 0%,rgb(var(--s-base)/0.55) 40%,rgb(var(--s-base)/0.62) 100%)',
        }}
      >
        <ContactBackground />

        <div className="container relative mx-auto px-4 md:px-10 z-10 max-w-[1400px]">

          <ContactHeader />

          {/* ── TWO COLUMNS ── */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-6xl mx-auto">
            <ContactSidebar />
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
