import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import StyleInject from '../../components/common/StyleInject'
import { useDeepT, useT } from '../../context/SettingsContext'
import { ink } from '../../lib/accent'
import { CursorGlow, HeroGrid, HeroOrbs, Particles, ScanLine } from './Background'
import DownloadButton from './DownloadButton'
import FloatingBadges from './FloatingBadges'
import ProfileImage from './ProfileImage'
import TypeWriter from './TypeWriter'
import { CV_URL, INFO_PILLS as RAW_INFO_PILLS, SOCIAL_LINKS as RAW_SOCIAL_LINKS } from './data'
import { containerVar, itemVar } from './motion'
import { HERO_CSS } from './styles'

/* ═══════════════════════════════════════════════
   HERO — MAIN COMPONENT
═══════════════════════════════════════════════ */
export default function Hero() {
  const t = useT()
  const INFO_PILLS = useDeepT(RAW_INFO_PILLS)
  const SOCIAL_LINKS = useDeepT(RAW_SOCIAL_LINKS)
  const reduced = useReducedMotion()

  const downloadCV = async () => {
    try {
      const res = await fetch(CV_URL)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const blob = await res.blob()
      const url  = URL.createObjectURL(blob)
      const a    = document.createElement('a')
      a.href = url; a.download = 'CV-Badie-Gmati.pdf'
      a.style.display = 'none'
      document.body.appendChild(a)
      a.click()
      setTimeout(() => { URL.revokeObjectURL(url); a.remove() }, 300)
    } catch (err) {
      console.warn('[Hero] fallback →', err.message)
      window.open(CV_URL, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <>
      <StyleInject id="hero-styles-v2" css={HERO_CSS} />

      <section
        id="home"
        className="relative min-h-svh flex items-center justify-center
                   overflow-hidden mt-16"
        style={{ background: 'transparent' }}
      >
        {/* Layers */}
        <HeroGrid/>
        <HeroOrbs reduced={reduced}/>
        <ScanLine reduced={reduced}/>
        <Particles reduced={reduced}/>
        <CursorGlow/>
        <FloatingBadges reduced={reduced}/>

        {/* Main */}
        <div className="container mx-auto px-4 md:px-8 relative z-10 py-16">
          <motion.div
            variants={containerVar}
            initial="hidden"
            animate="visible"
            className="max-w-5xl mx-auto"
          >
            <div className="flex flex-col lg:flex-row items-center
                            gap-12 lg:gap-16 mb-10">
              <ProfileImage reduced={reduced}/>

              <motion.div variants={containerVar} className="flex-1 text-center lg:text-left">

                

                {/* Name */}
                <motion.div variants={itemVar} className="mb-3">
                  <h1
                    className="font-black tracking-tight leading-none text-white"
                    style={{ fontSize: 'clamp(2.6rem,6vw,4.2rem)' }}
                  >
                    <span
                      className="h-grad"
                      style={{
                        backgroundImage:
                          'linear-gradient(90deg,#60a5fa 0%,#818cf8 30%,#a78bfa 55%,#f472b6 80%,#60a5fa 100%)',
                      }}
                    >
                      {t('Badie Gmati')}
                    </span>
                  </h1>
                </motion.div>

                {/* Typewriter */}
                <motion.div
                  variants={itemVar}
                  className="mb-5 font-semibold"
                  style={{ height: '2.2rem', fontSize: 'clamp(1rem,2.2vw,1.35rem)' }}
                >
                  <TypeWriter/>
                </motion.div>

                {/* Description */}
                <motion.p
                  variants={itemVar}
                  className="mb-6 mx-auto lg:mx-0 max-w-lg leading-relaxed"
                  style={{ color: 'var(--n-94a3b8)', fontSize: '14px' }}
                >
                  {t('Diplômé')}{' '}
                  <span style={{ color: ink('#a78bfa'), fontWeight: 600 }}>
                    {t('Génie Logiciel Sciences Informatiques')}
                  </span>{' '}
                  {t('avec mention')}{' '}
                  <span style={{ color: ink('#fbbf24'), fontWeight: 700 }}>
                    {t('Très Bien (17/20)')}
                  </span>.
                  {' '}{t('Spécialisé en Full-Stack et en intelligence artificielle.')}
                </motion.p>

                {/* Info pills */}
                <motion.div
                  variants={itemVar}
                  className="flex flex-wrap justify-center lg:justify-start gap-2 mb-7"
                >
                  {INFO_PILLS.map(({ icon: Icon, text, color }, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                      style={{
                        background: 'rgb(var(--fg)/calc(.03*var(--fk)))',
                        border: '1px solid rgb(var(--fg)/calc(.07*var(--fk)))',
                        color: 'var(--n-94a3b8)',
                        fontSize: '11.5px',
                        backdropFilter: 'blur(8px)',
                      }}
                    >
                      <Icon size={12} style={{ color }}/>
                      <span>{text}</span>
                    </div>
                  ))}
                </motion.div>

                {/* Stats */}
                

                {/* CTA Buttons */}
                <motion.div
                  variants={itemVar}
                  className="flex flex-col sm:flex-row justify-center
                             lg:justify-start gap-3 mb-7"
                >
                  <DownloadButton onDownload={downloadCV}/>

                  <button
                    onClick={() =>
                      document.getElementById('about')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="group flex items-center justify-center gap-2.5
                               px-7 py-3.5 rounded-2xl font-semibold text-sm border"
                    style={{
                      background: 'rgb(var(--fg)/calc(.04*var(--fk)))',
                      borderColor: 'rgb(var(--fg)/calc(.09*var(--fk)))',
                      color: 'var(--n-cbd5e1)',
                      backdropFilter: 'blur(10px)',
                      transition: 'background .22s ease, border-color .22s ease, transform .24s cubic-bezier(.34,1.56,.64,1)',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'rgb(var(--fg)/calc(.07*var(--fk)))'
                      e.currentTarget.style.transform = 'translateY(-2px) scale(1.03)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'rgb(var(--fg)/calc(.04*var(--fk)))'
                      e.currentTarget.style.transform = ''
                    }}
                  >
                    <span>{t('Découvrir mon profil')}</span>
                    <ChevronDown size={16} style={{ opacity: .7 }}
                      className="group-hover:translate-y-1 transition-transform duration-300"/>
                  </button>
                </motion.div>

                {/* Social Links */}
                <motion.div
                  variants={itemVar}
                  className="flex justify-center lg:justify-start items-center gap-2.5"
                >
                  <span style={{ color: 'var(--n-475569)', fontSize: '11.5px', marginRight: 4 }}>
                    {t('Me retrouver sur')}
                  </span>
                  {SOCIAL_LINKS.map(({ href, icon: Icon, label, hoverColor }, i) => (
                    <a
                      key={i}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="h-social group relative p-2.5 rounded-xl border"
                      style={{
                        background: 'rgb(var(--fg)/calc(.035*var(--fk)))',
                        borderColor: 'rgb(var(--fg)/calc(.07*var(--fk)))',
                        backdropFilter: 'blur(8px)',
                      }}
                    >
                      <Icon size={18} style={{ color: 'var(--n-64748b)', transition: 'color .22s ease' }}
                        onMouseEnter={e => e.currentTarget.style.color = hoverColor}
                        onMouseLeave={e => e.currentTarget.style.color = 'var(--n-64748b)'}
                      />
                      {/* Tooltip */}
                      <span
                        className="absolute -top-8 left-1/2 -translate-x-1/2
                                   opacity-0 group-hover:opacity-100
                                   transition-opacity duration-200 pointer-events-none
                                   text-xs text-white px-2 py-1 rounded-lg whitespace-nowrap"
                        style={{
                          background: 'rgb(var(--s-1)/.95)',
                          border: '1px solid rgb(var(--fg)/calc(.08*var(--fk)))',
                        }}
                      >
                        {label}
                      </span>
                    </a>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.9, duration: .7 }}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10"
        >
          <div
            className="h-scroll-mouse flex flex-col items-center gap-2 cursor-pointer group"
            onClick={() =>
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            <div
              className="w-5 h-9 rounded-full border-2 flex items-start
                         justify-center pt-1.5"
              style={{ borderColor: 'rgba(99,102,241,.3)' }}
            >
              <motion.div
                animate={reduced ? {} : {
                  y: [0, 10, 0], opacity: [1, 0, 1],
                }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-[2px] h-2 rounded-full"
                style={{ background: '#818cf8' }}
              />
            </div>
            <span
              style={{ color: 'var(--n-475569)', fontSize: '9.5px',
                       letterSpacing: '.14em', textTransform: 'uppercase',
                       transition: 'color .22s ease' }}
              className="group-hover:!text-slate-400"
            >
              {t('Scroll')}
            </span>
          </div>
        </motion.div>
      </section>
    </>
  )
}
