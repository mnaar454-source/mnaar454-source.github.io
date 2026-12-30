import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Journey from './components/Journey.jsx'
import GitHubSection from './components/GitHubSection.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <GitHubSection />
        <Contact />
      </main>
      <footer className="border-t border-white/5 px-5 py-8 text-center text-sm text-mist">
        © {new Date().getFullYear()} MNAAR · Built with React, Vite and Tailwind CSS
      </footer>
    </>
  )
}
