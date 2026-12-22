import Navbar from './components/Navbar'
import Kiln from './components/Kiln'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Education from './components/Education'
import EventGallery from './components/EventGallery'
import Activities from './components/Activities'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ParticleCanvas from './components/ParticleCanvas'
import { ThemeProvider } from './context/ThemeContext'
import { ScrollProgress, ScrollScene, ScrollBand } from './components/ScrollFX'

export default function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-bg-base text-ink antialiased">
        {/* Single global background layer */}
        <ParticleCanvas />
        <ScrollProgress />
        <Navbar />
        <main>
          <Kiln />
          <Hero />
          <ScrollBand top={['Software Engineering', 'Cybersecurity']} bottom={['Python', 'C# / .NET', 'Node.js', 'React']} />
          <ScrollScene from="left"><About /></ScrollScene>
          <ScrollScene from="right"><Skills /></ScrollScene>
          <ScrollScene from="left"><Experience /></ScrollScene>
          <ScrollScene from="right"><Education /></ScrollScene>
          <ScrollBand top={['Community', 'Robotics', 'DevFest']} bottom={['Build', 'Secure', 'Lead']} />
          <ScrollScene from="left"><EventGallery /></ScrollScene>
          <ScrollScene from="right"><Activities /></ScrollScene>
          <ScrollScene from="left"><Contact /></ScrollScene>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}
