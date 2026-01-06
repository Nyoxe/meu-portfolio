import React from 'react'
import { Toaster } from 'sonner'
import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen w-full overflow-hidden">
      {/* Background Premium com Glowing Orbs */}
      <Background />

      {/* Gradiente base */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700"></div>

      {/* Navbar fixa */}
      <Navbar />

      {/* Conteúdo principal */}
      <main className="relative z-10">
        <Hero />

        {/* Espaçamento entre seções */}
        <div className="py-8"></div>

        <Skills />

        {/* Espaçamento entre seções */}
        <div className="py-12"></div>

        <About />

        {/* Espaçamento entre seções */}
        <div className="py-12"></div>

        <Projects />

        {/* Espaçamento entre seções */}
        <div className="py-12"></div>

        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Toast Notifications */}
      <Toaster richColors position="top-right" />
    </div>
  )
}

export default App
