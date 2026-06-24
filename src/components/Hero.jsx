import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from 'react-icons/fa'

function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const childVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 10 },
    },
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-24 overflow-hidden cyber-grid"
    >
      {/* Absolute Decorative Glowing Neon Blob */}
      <div className="neon-glow-blob top-[20%] left-[20%]"></div>
      <div className="neon-glow-blob bottom-[20%] right-[20%]"></div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center max-w-4xl"
      >
        {/* Profile Image with Futuristic Glowing HUD Border */}
        <motion.div
          variants={childVariants}
          className="relative mb-8 group"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          {/* Neon spinning outer ring */}
          <div className="absolute inset-0 rounded-full border border-dashed border-green-400/40 animate-[spin_20s_linear_infinite] p-1"></div>
          {/* Solid glow shadow */}
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 opacity-20 blur-lg group-hover:opacity-40 transition duration-300"></div>
          <img
            src="/profile.png"
            alt="Nuthakki Chaitran Sai"
            className="relative w-44 h-44 md:w-52 md:h-52 rounded-full border-2 border-green-400 glow object-cover bg-black"
          />
        </motion.div>

        {/* Stunning Glow Typography */}
        <motion.h1
          variants={childVariants}
          className="text-4xl md:text-7xl font-extrabold tracking-tight text-white mb-2"
        >
          Nuthakki <span className="text-green-400 glow-text">Chaitran Sai</span>
        </motion.h1>

        {/* Dynamic Typing Animation */}
        <motion.div
          variants={childVariants}
          className="min-h-[40px] text-green-400 text-lg md:text-2xl font-mono font-bold tracking-tight mb-6"
        >
          <TypeAnimation
            sequence={[
              '> AI/ML Engineer',
              1500,
              '> Generative AI Specialist',
              1500,
              '> Python Full-Stack Developer',
              1500,
              '> LLM & LangChain Architect',
              1500,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </motion.div>

        {/* Elevating Description */}
        <motion.p
          variants={childVariants}
          className="max-w-2xl text-sm md:text-base text-gray-400 font-sans leading-relaxed mb-10"
        >
          Specialized in engineering advanced AI automation pipelines, large language model (LLM) agents,
          retrieval-augmented generation (RAG) structures, and high-velocity FastAPI backend architectures.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          variants={childVariants}
          className="flex gap-4 md:gap-6 flex-wrap justify-center font-mono text-sm"
        >
          <a
            href="/resume.pdf"
            download
            className="px-8 py-3.5 border border-green-400/50 hover:border-green-400 rounded-xl text-green-400 hover:bg-green-400/10 transition-all duration-300 font-semibold shadow-[0_0_15px_rgba(0,255,136,0.02)]"
          >
            Download Resume
          </a>

          <a
            href="https://wa.me/918639462003"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 bg-green-400 text-black hover:bg-green-300 rounded-xl font-bold transition-all duration-300 shadow-[0_0_20px_rgba(0,255,136,0.2)] hover:scale-105"
          >
            Let's Chat
          </a>
        </motion.div>

        {/* Quick Social Links */}
        <motion.div
          variants={childVariants}
          className="flex gap-8 mt-12 text-2xl text-gray-400"
        >
          <a
            href="https://github.com/NChaitransai"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-400 transition-colors duration-300"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/nuthakki-chaitran-sai-315818296"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-400 transition-colors duration-300"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:nuthakkichaitrans@gmail.com"
            className="hover:text-green-400 transition-colors duration-300"
          >
            <FaEnvelope />
          </a>

          <a
            href="https://wa.me/918639462003"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-400 transition-colors duration-300"
          >
            <FaWhatsapp />
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero