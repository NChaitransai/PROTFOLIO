import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative mt-20 border-t border-green-500/10 bg-neutral-950/80 backdrop-blur-md text-gray-500 py-12 px-6 overflow-hidden">
      {/* Contact Details Grid */}
      <div className="max-w-7xl mx-auto mb-10 pb-8 border-b border-green-500/10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center font-mono text-xs">
        <div className="flex flex-col items-center gap-2 group">
          <div className="p-2 bg-green-500/5 border border-green-500/10 rounded-xl text-green-400 group-hover:scale-110 transition duration-300">
            <FaEnvelope className="text-base" />
          </div>
          <span className="text-[10px] text-gray-600 font-bold uppercase tracking-wider">Email Address</span>
          <a href="mailto:nuthakkichaitrans@gmail.com" className="text-gray-300 hover:text-green-400 transition duration-300">
            nuthakkichaitrans@gmail.com
          </a>
        </div>
        <div className="flex flex-col items-center gap-2 group">
          <div className="p-2 bg-green-500/5 border border-green-500/10 rounded-xl text-green-400 group-hover:scale-110 transition duration-300">
            <FaPhone className="text-base" />
          </div>
          <span className="text-[10px] text-gray-600 font-bold uppercase tracking-wider">Mobile Number</span>
          <a href="tel:+918639462003" className="text-gray-300 hover:text-green-400 transition duration-300">
            +91 86394 62003
          </a>
        </div>
        <div className="flex flex-col items-center gap-2 group">
          <div className="p-2 bg-green-500/5 border border-green-500/10 rounded-xl text-green-400 group-hover:scale-110 transition duration-300">
            <FaLinkedin className="text-base" />
          </div>
          <span className="text-[10px] text-gray-600 font-bold uppercase tracking-wider">LinkedIn Profile</span>
          <a href="https://www.linkedin.com/in/nuthakki-chaitran-sai-315818296" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-green-400 transition duration-300">
            nuthakki-chaitran-sai
          </a>
        </div>
        <div className="flex flex-col items-center gap-2 group">
          <div className="p-2 bg-green-500/5 border border-green-500/10 rounded-xl text-green-400 group-hover:scale-110 transition duration-300">
            <FaGithub className="text-base" />
          </div>
          <span className="text-[10px] text-gray-600 font-bold uppercase tracking-wider">GitHub Link</span>
          <a href="https://github.com/NChaitransai" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-green-400 transition duration-300">
            NChaitransai
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 font-mono text-xs">
        {/* Left copyright notice */}
        <div className="text-center md:text-left space-y-1">
          <p className="text-gray-400 font-bold">
            &copy; {currentYear} Nuthakki Chaitran Sai. All rights reserved.
          </p>
          <p className="text-[10px] text-gray-600 tracking-wider">
            LICENSED_UNDER_MIT_AUTOMATION // DESIGNED_FOR_SCALABILITY
          </p>
        </div>

        {/* Right status indicators */}
        <div className="flex flex-wrap justify-center gap-6 text-[10px] text-gray-600">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse glow-bg"></span>
            <span>UPLINK: ACTIVE</span>
          </div>
          <div>
            <span>PING: 14ms</span>
          </div>
          <div>
            <span>LOC: IN_DEL // IN</span>
          </div>
          <div>
            <span>REV: V4.1.0-PROD</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer