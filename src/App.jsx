// App.jsx — point d'entrée : Loading → site (Header + sections chargées à la demande)
import { useState, useEffect, useRef, lazy, Suspense, useCallback } from 'react'
import Header from './components/Header'
import Loading from './components/Loading'
import GlobalBackground from './components/common/GlobalBackground'
import useOffscreenPause from './hooks/useOffscreenPause'

const Hero = lazy(() => import('./sections/Hero'))
const About = lazy(() => import('./sections/About'))
const Skills = lazy(() => import('./sections/Skills'))
const Projects = lazy(() => import('./sections/Projects'))
const Contact = lazy(() => import('./sections/Contact'))
const Footer = lazy(() => import('./components/Footer'))

const SectionFallback = () => (
  <div className="min-h-screen" style={{ background: 'transparent' }} aria-hidden="true" />
)

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const rootRef = useRef(null)
  useOffscreenPause(rootRef)

  // Loading appelle onDone() quand sa séquence se termine
  const handleLoadingDone = useCallback(() => setIsLoading(false), [])

  // Filet de sécurité (laisse à l'animation de sortie de Loading le temps de se terminer)
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 6000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {isLoading ? (
        <Loading onDone={handleLoadingDone} />
      ) : (
        <div ref={rootRef} className="overflow-x-hidden" style={{ position: 'relative', zIndex: 1 }} id="Hero">
          <GlobalBackground />

          <div className="min-h-screen bg-transparent text-white overflow-x-hidden">
            <Header />

            <main>
              <Suspense fallback={<SectionFallback />}>
                <Hero />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <About />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Skills />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Projects />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Contact />
              </Suspense>
            </main>

            <Suspense fallback={null}>
              <Footer />
            </Suspense>
          </div>
        </div>
      )}
    </>
  )
}

export default App
