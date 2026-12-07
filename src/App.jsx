import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Education from './components/Education'
import Organization from './components/Organization'
import Publication from './components/Publication'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A0A0A] text-[#F4F4F0] selection:bg-[#D49B4B]/30 selection:text-[#F4F4F0]">
        <Navbar />
        <main>
          <Hero />
          <Experience />
          <Education />
          <Organization />
          <Publication />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
