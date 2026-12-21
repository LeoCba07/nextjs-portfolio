import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import TimelineSection from '@/components/Timeline'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Background from '@/components/Background'

export default function Home() {
  return (
    <main className="bg-ink relative overflow-hidden">
      <Background />
      <Navbar />
      <Hero />
      <About />
      <TimelineSection id="experience" />
      <Projects />
      <TimelineSection id="education" />
      <Contact />
      <Footer />
    </main>
  )
}
