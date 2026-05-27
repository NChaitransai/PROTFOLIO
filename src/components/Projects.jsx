import { motion } from 'framer-motion'
import { FaGithub, FaCode, FaCalendarAlt } from 'react-icons/fa'

const projects = [
  {
    title: 'Predictive Security Framework',
    subtitle: 'Anticipating & Preventing Cyber Threats',
    duration: 'Dec 2025 – Apr 2026',
    desc: 'Developed an AI-driven framework to predict and mitigate cyber threats using machine learning techniques. Built scalable FastAPI backend services with real-time threat monitoring and risk analysis modules. Improved security intelligence using automated data processing and predictive analytics workflows.',
    tags: ['Python', 'Machine Learning', 'FastAPI', 'MySQL'],
    github: 'https://github.com/NChaitransai',
  },
  {
    title: 'CartCrafters',
    subtitle: 'AI Product Description Generator',
    duration: 'Jan 2025 – Apr 2025',
    desc: 'Built an AI-powered platform to generate SEO-optimized product descriptions. Integrated multiple LLMs for marketing-focused content generation. Designed a sleek Streamlit user interface for real-time AI-assisted content creation.',
    tags: ['Python', 'Streamlit', 'BERT', 'Gemini API'],
    github: 'https://github.com/NChaitransai',
  },
  {
    title: 'Kafka Real-Time Inventory System',
    subtitle: 'Distributed Event-Driven Event Streamer',
    duration: 'Aug 2024 – Dec 2024',
    desc: 'Designed an event-driven system for real-time inventory monitoring. Implemented robust Kafka producers and consumers for event streaming and containerized microservices using Docker for scalable deployment.',
    tags: ['Python', 'Apache Kafka', 'Docker'],
    github: 'https://github.com/NChaitransai',
  },
]

function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const projectVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 90, damping: 15 },
    },
  }

  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="section-title">Featured Engineering</h2>
        <p className="text-gray-400 max-w-2xl mx-auto mt-4 font-mono text-sm">
          // Custom models and microservice systems demonstrating artificial intelligence models, event streaming, and secure backends.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid md:grid-cols-3 gap-8"
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            variants={projectVariants}
            whileHover={{ y: -8 }}
            className="bg-neutral-900/40 border border-green-500/10 rounded-3xl p-8 flex flex-col justify-between backdrop-blur-md glow relative overflow-hidden group hover:border-green-400/30 transition-all duration-300"
          >
            {/* Top Glowing bar */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-green-400/40 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

            <div>
              {/* Project Card Header */}
              <div className="flex items-center justify-between mb-5">
                <div className="p-2.5 bg-green-500/5 border border-green-500/20 rounded-xl">
                  <FaCode className="text-green-400 text-base" />
                </div>

                <div className="flex gap-4 text-gray-400 text-sm">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-green-400 transition-colors duration-300"
                  >
                    <FaGithub />
                  </a>
                </div>
              </div>

              {/* Title & Subtitle */}
              <h3 className="text-lg font-bold font-mono tracking-tight text-white group-hover:text-green-400 transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-[10px] text-green-400/80 font-mono font-bold uppercase tracking-wider mb-2">
                {project.subtitle}
              </p>

              {/* Date */}
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-gray-500 mb-4">
                <FaCalendarAlt className="text-green-400/40" />
                <span>{project.duration}</span>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-xs leading-relaxed mb-6 font-sans">
                {project.desc}
              </p>
            </div>

            {/* Tags footer */}
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-green-500/10 font-mono text-[9px]">
              {project.tags.map((tag, tIndex) => (
                <span
                  key={tIndex}
                  className="px-2 py-0.5 rounded bg-green-500/5 border border-green-500/10 text-gray-400 hover:text-green-400 hover:border-green-400/20 transition-all duration-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default Projects