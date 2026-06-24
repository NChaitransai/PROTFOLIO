import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTerminal, FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Track scrolling to change background opacity
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Projects', href: '#projects' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/85 backdrop-blur-md border-b border-green-500/30 py-3 shadow-[0_4px_30px_rgba(0,255,136,0.05)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
        {/* Futuristic Brand Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <FaTerminal className="text-green-400 group-hover:rotate-12 transition duration-300 text-xl" />
          <h1 className="text-xl md:text-2xl font-bold font-mono tracking-tight text-white">
            Chaitran<span className="text-green-400 glow-text">Sai.dev</span>
          </h1>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <ul className="flex gap-6 text-sm uppercase tracking-widest font-mono">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="relative py-2 text-gray-400 hover:text-green-400 transition-colors duration-300 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-green-400 transition-all duration-300 group-hover:w-full glow-bg"></span>
                </a>
              </li>
            ))}
          </ul>
          
          <div className="h-4 w-[1px] bg-green-500/30"></div>
          
          <div className="flex gap-4 text-gray-400 text-base">
            <a
              href="https://github.com/NChaitransai"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-400 transition-colors duration-300"
              title="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/nuthakki-chaitran-sai-315818296"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-400 transition-colors duration-300"
              title="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:nuthakkichaitrans@gmail.com"
              className="hover:text-green-400 transition-colors duration-300"
              title="Email"
            >
              <FaEnvelope />
            </a>
            <a
              href="tel:+918639462003"
              className="hover:text-green-400 transition-colors duration-300"
              title="Phone"
            >
              <FaPhone />
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 focus:outline-none z-50"
          aria-label="Toggle Menu"
        >
          <span
            className={`w-6 h-[2px] bg-green-400 transition-all duration-300 transform ${
              isOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          ></span>
          <span
            className={`w-6 h-[2px] bg-green-400 transition-all duration-300 ${
              isOpen ? 'opacity-0' : 'opacity-100'
            }`}
          ></span>
          <span
            className={`w-6 h-[2px] bg-green-400 transition-all duration-300 transform ${
              isOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          ></span>
        </button>
      </div>

      {/* Mobile Drawer Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden w-full bg-black/95 border-b border-green-500/20 backdrop-blur-lg px-6 py-6"
          >
            <ul className="flex flex-col gap-6 text-lg uppercase tracking-widest font-mono text-center">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block py-2 text-gray-300 hover:text-green-400 transition duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            <div className="my-6 border-t border-green-500/10 w-1/2 mx-auto"></div>
            
            <div className="flex justify-center gap-6 text-gray-400 text-xl">
              <a
                href="https://github.com/NChaitransai"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="hover:text-green-400 transition duration-300"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/nuthakki-chaitran-sai-315818296"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="hover:text-green-400 transition duration-300"
              >
                <FaLinkedin />
              </a>
              <a
                href="mailto:nuthakkichaitrans@gmail.com"
                onClick={() => setIsOpen(false)}
                className="hover:text-green-400 transition duration-300"
              >
                <FaEnvelope />
              </a>
              <a
                href="tel:+918639462003"
                onClick={() => setIsOpen(false)}
                className="hover:text-green-400 transition duration-300"
              >
                <FaPhone />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
