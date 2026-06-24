import { motion } from 'framer-motion'
import { FaBriefcase, FaGraduationCap, FaCertificate, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'

const workExperience = [
  {
    role: 'Full Stack Python Developer Intern',
    company: 'Gen AI Lakes',
    duration: 'Jul 2025 – Feb 2026',
    location: 'Remote',
    bullets: [
      'Contributed to AI automation systems using LLM-powered workflows.',
      'Developed REST APIs using FastAPI and integrated LangChain pipelines.',
      'Built scalable AI services connected with MySQL databases.',
      'Collaborated with teams to optimize backend performance and deployment.',
    ],
  },
]

const education = [
  {
    degree: 'B.Tech – Artificial Intelligence & Machine Learning',
    institution: 'Sreenidhi Institute of Science & Technology',
    duration: '2022 – 2026',
    grade: 'CGPA: 7.75 / 10',
    details: 'Key Coursework: Deep Learning, Data Structures & Algorithms, Database Management Systems.',
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'New Vision Junior College',
    duration: '2020 – 2022',
    grade: 'Marks: 795 / 1000',
    details: 'Mathematics, Physics, Chemistry.',
  },
  {
    degree: 'SSC',
    institution: 'New Vision School, Khammam',
    duration: '2019 – 2020',
    grade: 'CGPA: 10 / 10',
    details: 'Graduated with a perfect academic score.',
  },
]

const certifications = [
  {
    title: 'AI-ML Virtual Internship',
    provider: 'NEAT, AICTE',
    date: '2024',
  },
  {
    title: 'Data Engineering Internship',
    provider: 'AWS Academy, AICTE',
    date: '2024',
  },
  {
    title: 'Generative AI for Executives',
    provider: 'IBM Coursera',
    date: '2024',
  },
]

function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  }

  return (
    <>
      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 max-w-6xl mx-auto relative">
        <div className="absolute top-[20%] right-[-10%] w-72 h-72 bg-[radial-gradient(circle_at_center,rgba(0,255,136,0.03)_0,transparent_75%)] pointer-events-none blur-3xl"></div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left Column: Work Experience */}
          <div className="lg:col-span-7">
            <h2 className="section-title">Experience</h2>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="mt-8 space-y-6"
            >
              {workExperience.map((work, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-neutral-900/40 border border-green-500/10 p-6 md:p-8 rounded-3xl backdrop-blur-md glow relative overflow-hidden group hover:border-green-400/30 transition duration-300"
                >
                  <div className="absolute top-0 left-0 w-[3px] h-full bg-gradient-to-b from-green-400 to-transparent"></div>
                  
                  <div className="flex justify-between items-start flex-wrap gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-bold font-mono text-white group-hover:text-green-400 transition duration-300">
                        {work.role}
                      </h3>
                      <p className="text-sm font-semibold text-gray-300 mt-1">{work.company}</p>
                    </div>
                    <div className="text-left font-mono text-xs text-gray-400">
                      <div className="flex items-center gap-1.5 justify-end">
                        <FaCalendarAlt className="text-green-400/60" />
                        <span>{work.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5 justify-end mt-1.5">
                        <FaMapMarkerAlt className="text-green-400/60" />
                        <span>{work.location}</span>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-3 text-xs md:text-sm text-gray-400 leading-relaxed font-sans mt-6">
                    {work.bullets.map((bullet, bIndex) => (
                      <li key={bIndex} className="flex gap-2.5 items-start">
                        <span className="text-green-400 font-mono font-bold mt-0.5">▶</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Certifications */}
          <div className="lg:col-span-5">
            <h2 className="section-title">Certifications</h2>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="mt-8 space-y-4"
            >
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="group flex gap-4 p-4 bg-neutral-900/30 border border-green-500/5 rounded-2xl hover:border-green-400/25 transition duration-300"
                >
                  <div className="p-2.5 bg-green-500/5 border border-green-500/10 rounded-xl h-fit">
                    <FaCertificate className="text-green-400 text-lg" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-green-400 transition duration-300">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-gray-400 font-mono mt-1">
                      {cert.provider} // {cert.date}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 px-6 max-w-4xl mx-auto relative border-t border-green-500/10">
        <div className="absolute top-[20%] left-[-10%] w-72 h-72 bg-[radial-gradient(circle_at_center,rgba(0,255,136,0.03)_0,transparent_75%)] pointer-events-none blur-3xl"></div>

        <div className="text-center mb-16">
          <h2 className="section-title">Education</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mt-4 font-mono text-sm">
            // Academic milestones and educational trajectory.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="border-l border-green-500/20 pl-6 md:pl-8 space-y-8 relative max-w-3xl mx-auto"
        >
          {education.map((edu, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative group bg-neutral-900/30 border border-green-500/5 p-6 rounded-2xl hover:border-green-400/25 transition duration-300"
            >
              {/* Timeline node */}
              <div className="absolute -left-[31px] md:-left-[39px] top-6 w-4 h-4 rounded-full bg-black border-2 border-green-400 shadow-[0_0_8px_rgba(0,255,136,0.6)]"></div>
              
              <div className="flex items-center gap-2.5 mb-2">
                <FaGraduationCap className="text-green-400 text-lg" />
                <h3 className="text-base md:text-lg font-bold text-white group-hover:text-green-400 transition duration-300">
                  {edu.degree}
                </h3>
              </div>
              <p className="text-xs md:text-sm font-semibold text-gray-300 pl-7">{edu.institution}</p>
              
              <div className="flex justify-between items-center mt-4 pl-7 text-[10px] md:text-xs font-mono text-gray-400">
                <div className="flex items-center gap-1.5">
                  <FaCalendarAlt className="text-green-400/60" />
                  <span>{edu.duration}</span>
                </div>
                <span className="text-green-400 px-2 py-0.5 rounded border border-green-500/10 bg-green-500/5">
                  {edu.grade}
                </span>
              </div>
              
              {edu.details && (
                <p className="mt-4 text-xs text-gray-400 leading-relaxed font-sans border-t border-green-500/5 pt-3 pl-7">
                  {edu.details}
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>
      </section>
    </>
  )
}

export default Experience