import { ConfettiCanvas } from './components/common/ConfettiCanvas'
import { ScrollProgress } from './components/common/ScrollProgress'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Skills } from './components/sections/Skills'
import { Work } from './components/sections/Work'
import { SECTION_IDS } from './constants/sections'
import { useActiveNav } from './hooks/useActiveNav'
import { useConfetti } from './hooks/useConfetti'

export default function App() {
  useActiveNav(SECTION_IDS)
  const { canvasRef, burst } = useConfetti()

  return (
    <>
      <ScrollProgress />
      <ConfettiCanvas canvasRef={canvasRef} />
      <Navbar />
      <Hero />

      <main>
        <About />
        <Work />
        <Skills />
        <Experience />
        <Contact onSubmitSuccess={burst} />
        <Footer />
      </main>
    </>
  )
}
