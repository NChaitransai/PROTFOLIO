import { motion } from 'framer-motion'

function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto relative">
      <div className="absolute top-[30%] left-[-10%] w-72 h-72 bg-[radial-gradient(circle_at_center,rgba(0,255,136,0.05)_0,transparent_75%)] pointer-events-none blur-3xl"></div>

      <h2 className="section-title">About Me</h2>

      {/* Terminal Style Glassmorphic Card Container */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, type: 'spring', bounce: 0.15 }}
        className="bg-neutral-900/40 border border-green-500/10 rounded-3xl overflow-hidden backdrop-blur-md glow relative"
      >
        {/* Terminal Title Bar */}
        <div className="bg-black/40 border-b border-green-500/10 px-6 py-4 flex items-center justify-between font-mono text-xs text-gray-500">
          <div className="flex gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/40"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/40"></span>
            <span className="w-3 h-3 rounded-full bg-green-500/40"></span>
          </div>
          <span className="text-gray-400">chaitransai.dev</span>
          <span className="opacity-0 md:opacity-100 font-mono text-[10px] text-green-400/50">UTF-8</span>
        </div>

        {/* Terminal Body */}
        <div className="p-8 md:p-10 font-sans">
          <p className="text-base md:text-lg leading-relaxed text-gray-300 mb-8 font-mono">
            "I am a highly motivated AI/ML Engineer with dedicated expertise in building high-fidelity Generative AI pipelines, LangChain agents, FastAPI servers, event-driven streaming with Apache Kafka, and production microservices using Docker. My engineering focus is on building robust intelligent frameworks that bridge advanced cognitive capabilities with high-performance operational backend layers."
          </p>

          <div className="grid md:grid-cols-2 gap-6 pt-6 border-t border-green-500/10 font-mono text-sm">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-green-400 font-bold">» Status:</span>
                <span className="text-gray-400">Actively seeking AI/ML Engineer Roles</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-green-400 font-bold">» Education:</span>
                <span className="text-gray-400">B.Tech in AI & ML (CGPA: 7.75)</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-green-400 font-bold">» Location:</span>
                <span className="text-gray-400">Hyderabad, India</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-green-400 font-bold">» Core Passion:</span>
                <span className="text-gray-400">Agentic RAG & LangGraph Pipelines</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-green-400 font-bold">» Code Style:</span>
                <span className="text-gray-400">Async, scalable, clean, automated</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-green-400 font-bold">» Tech Stack:</span>
                <span className="text-gray-400">Python // Docker // FastAPI // GenAI</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default About