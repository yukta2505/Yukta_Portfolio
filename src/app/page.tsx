import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Achievements from '../components/Achievements'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen">
      <Navbar />
      <Hero />
      <div className="h-px bg-[#2a2a2a] max-w-5xl mx-auto" />
      <About />
      <div className="h-px bg-[#2a2a2a] max-w-5xl mx-auto" />
      <Skills />
      <div className="h-px bg-[#2a2a2a] max-w-5xl mx-auto" />
      <Projects />
      <div className="h-px bg-[#2a2a2a] max-w-5xl mx-auto" />
      <Achievements />
      <div className="h-px bg-[#2a2a2a] max-w-5xl mx-auto" />
      <Contact />
    </main>
  )
}
