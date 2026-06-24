import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Footer from './components/Footer'
import MatrixBackground from './components/MatrixBackground'
import { FaWhatsapp } from 'react-icons/fa'

function App() {
  return (
    <div className="relative min-h-screen bg-black text-white font-sans overflow-x-hidden selection:bg-green-500 selection:text-black">
      {/* Dynamic Interactive Matrix Rain Canvas Background */}
      <MatrixBackground />

      {/* Futuristic Fixed Navigation Bar */}
      <Navbar />

      {/* Main Content Layout */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
      </main>

      {/* Futuristic Fixed WhatsApp Floating Badge */}
      <a
        href="https://wa.me/918639462003"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-400 text-black px-5 py-4 rounded-full font-bold flex items-center gap-2 hover:scale-110 active:scale-95 transition-all duration-300 glow hover:shadow-[0_0_30px_rgba(0,255,136,0.5)] border border-green-300/20 group cursor-pointer"
      >
        <FaWhatsapp className="text-xl group-hover:rotate-12 transition duration-300" />
        <span className="hidden sm:inline font-mono text-xs font-bold uppercase tracking-wider">Ping Developer</span>
      </a>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
