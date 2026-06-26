import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Github, Linkedin, Mail, Instagram, MessageCircle } from 'lucide-react'
import Hero from './components/Hero'
import About from './components/About'
import Achievements from './components/Achievements'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Navigation from './components/Navigation'

function App() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="bg-dark-950 text-white overflow-hidden">
      {/* Navigation */}
      <Navigation isScrolled={isScrolled} />

      {/* Main Content */}
      <main>
        <Hero />
        <About />
        <Achievements />
        <Projects />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-dark-900/50 backdrop-blur-xl">
        <div className="container-custom section-padding">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <h3 className="text-2xl font-bold gradient-text mb-2">Tanav</h3>
              <p className="text-gray-400">Building the future, one project at a time.</p>
            </div>
            <div className="flex gap-6">
              <a href="https://instagram.com/itseileenyang" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent-blue transition-colors">
                <Instagram size={24} />
              </a>
              <a href="mailto:your-email@example.com" className="text-gray-400 hover:text-accent-blue transition-colors">
                <Mail size={24} />
              </a>
              <a href="https://wa.me/your-number" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent-blue transition-colors">
                <MessageCircle size={24} />
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
            <p>© 2026 Tanav. Crafted with curiosity and drive.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
