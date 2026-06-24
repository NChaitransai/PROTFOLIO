import { motion } from 'framer-motion'
import { FaBrain, FaCode, FaServer, FaCogs } from 'react-icons/fa'

const skillCategories = [
  {
    title: 'AI/ML & LLMs',
    icon: <FaBrain className="text-3xl text-green-400" />,
    skills: ['Generative AI', 'RAG (Retrieval-Augmented Generation)', 'LangChain', 'LLM Applications'],
  },
  {
    title: 'Languages & Web Technologies',
    icon: <FaCode className="text-3xl text-green-400" />,
    skills: ['Python', 'HTML', 'CSS', 'React.js', 'FastAPI', 'Flask'],
  },
  {
    title: 'Tools & DevOps',
    icon: <FaCogs className="text-3xl text-green-400" />,
    skills: ['Docker', 'Kafka', 'REST APIs', 'VS Code', 'GitHub'],
  },
  {
    title: 'Databases',
    icon: <FaServer className="text-3xl text-green-400" />,
    skills: ['MongoDB', 'MySQL'],
  },
]

function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 80, damping: 15 },
    },
  }

  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="section-title">Technical Expertise</h2>
        <p className="text-gray-400 max-w-2xl mx-auto mt-4 font-mono text-sm">
          // Architecting intelligent backend architectures, agentic pipelines, and full-stack solutions.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid md:grid-cols-2 gap-8"
      >
        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            whileHover={{ y: -5, boxShadow: '0 10px 30px -10px rgba(0, 255, 136, 0.15)' }}
            className="bg-neutral-900/40 border border-green-500/10 backdrop-blur-md rounded-3xl p-8 transition duration-300 hover:border-green-400/40 group relative overflow-hidden"
          >
            {/* Corner Decorative Glowing Dot */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-[radial-gradient(circle_at_center,rgba(0,255,136,0.08)_0,transparent_70%)] pointer-events-none"></div>

            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-green-500/5 rounded-2xl border border-green-500/20 group-hover:scale-110 transition duration-300">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold font-mono tracking-tight text-white group-hover:text-green-400 transition-colors duration-300">
                {category.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, sIndex) => (
                <span
                  key={sIndex}
                  className="px-4 py-2 text-sm font-mono bg-black/40 border border-green-500/10 hover:border-green-400/30 rounded-xl text-gray-300 hover:text-green-400 transition duration-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default Skills