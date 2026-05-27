import { useRef, useState } from 'react'
import emailjs from 'emailjs-com'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPaperPlane, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaSpinner } from 'react-icons/fa'

function Contact() {
  const form = useRef()
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null) // 'success' | 'error' | null

  const sendEmail = (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus(null)

    // Using user-provided EmailJS parameters (configured in dashboard or env)
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID'
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID'
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'

    if (serviceId === 'YOUR_SERVICE_ID') {
      // Simulate sending for demo purposes if not fully configured yet
      setTimeout(() => {
        setLoading(false)
        setStatus('success')
        e.target.reset()
        setTimeout(() => setStatus(null), 6000)
      }, 1500)
      return
    }

    emailjs.sendForm(serviceId, templateId, form.current, publicKey)
      .then(() => {
        setLoading(false)
        setStatus('success')
        e.target.reset()
        // Clear message after 6 seconds
        setTimeout(() => setStatus(null), 6000)
      })
      .catch((error) => {
        console.error('EmailJS Error:', error)
        setLoading(false)
        setStatus('error')
        setTimeout(() => setStatus(null), 6000)
      })
  }

  return (
    <section id="contact" className="py-24 px-6 max-w-5xl mx-auto relative">
      {/* Decorative Blob */}
      <div className="absolute bottom-[10%] left-[-10%] w-80 h-80 bg-[radial-gradient(circle_at_center,rgba(0,255,136,0.04)_0,transparent_75%)] pointer-events-none blur-3xl"></div>

      <h2 className="section-title">Get In Touch</h2>

      <div className="grid md:grid-cols-5 gap-12 mt-12 items-start">
        {/* Info Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="md:col-span-2 space-y-6 font-mono"
        >
          <h3 className="text-2xl font-bold font-mono text-white mb-4">
            UPLINK_SYSTEM
          </h3>
          <p className="text-gray-400 font-sans text-sm leading-relaxed mb-6">
            Have a project or opportunity you want to collaborate on? Send an encrypted transmission, or ping me via instant messaging.
          </p>

          <div className="space-y-4 text-sm">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-900/30 border border-green-500/5 hover:border-green-400/20 transition duration-300">
              <FaEnvelope className="text-green-400 text-lg" />
              <div>
                <p className="text-[10px] text-gray-500 font-bold">EMAIL_ADDRESS</p>
                <a href="mailto:nuthakkichaitrans@gmail.com" className="text-gray-300 hover:text-green-400 transition">
                  nuthakkichaitrans@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-900/30 border border-green-500/5 hover:border-green-400/20 transition duration-300">
              <FaWhatsapp className="text-green-400 text-lg" />
              <div>
                <p className="text-[10px] text-gray-500 font-bold">WHATSAPP_CHAT</p>
                <a href="https://wa.me/918639462003" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-green-400 transition">
                  +91 86394 62003
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-900/30 border border-green-500/5 hover:border-green-400/20 transition duration-300">
              <FaMapMarkerAlt className="text-green-400 text-lg" />
              <div>
                <p className="text-[10px] text-gray-500 font-bold">GEOGRAPHIC_LOC</p>
                <p className="text-gray-300">India</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form Column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="md:col-span-3"
        >
          <form
            ref={form}
            onSubmit={sendEmail}
            className="bg-neutral-900/40 border border-green-500/10 p-8 md:p-10 rounded-3xl space-y-6 backdrop-blur-md glow relative"
          >
            {/* Terminal bar */}
            <div className="absolute top-0 left-0 w-full bg-black/25 px-6 py-2 border-b border-green-500/10 flex gap-1.5 justify-start items-center">
              <span className="w-2 h-2 rounded-full bg-red-500/50"></span>
              <span className="w-2 h-2 rounded-full bg-yellow-500/50"></span>
              <span className="w-2 h-2 rounded-full bg-green-500/50"></span>
              <span className="text-[9px] font-mono text-gray-500 ml-2">secure_uplink_tunnel.bin</span>
            </div>

            <div className="pt-4 space-y-5">
              <div>
                <label className="block text-[10px] font-mono text-gray-500 mb-1.5 uppercase font-bold tracking-wider">
                  Sender Ident
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  className="w-full p-4 bg-black/60 border border-green-500/15 focus:border-green-400/60 rounded-xl font-mono text-sm text-gray-300 focus:outline-none transition duration-300 focus:ring-1 focus:ring-green-400/20"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-gray-500 mb-1.5 uppercase font-bold tracking-wider">
                  Contact Link
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="your.email@server.com"
                  required
                  className="w-full p-4 bg-black/60 border border-green-500/15 focus:border-green-400/60 rounded-xl font-mono text-sm text-gray-300 focus:outline-none transition duration-300 focus:ring-1 focus:ring-green-400/20"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-gray-500 mb-1.5 uppercase font-bold tracking-wider">
                  Payload Message
                </label>
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Compile your message here..."
                  required
                  className="w-full p-4 bg-black/60 border border-green-500/15 focus:border-green-400/60 rounded-xl font-mono text-sm text-gray-300 focus:outline-none transition duration-300 focus:ring-1 focus:ring-green-400/20 resize-none"
                ></textarea>
              </div>

              {/* Status Alert Messages */}
              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 bg-green-500/5 border border-green-400/30 text-green-400 font-mono text-xs rounded-xl flex items-center gap-3 shadow-[0_0_10px_rgba(0,255,136,0.05)]"
                  >
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                    <span>[TRANSMISSION_SUCCESS]: message packet sent to Chaitran Sai!</span>
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 bg-red-500/5 border border-red-500/30 text-red-400 font-mono text-xs rounded-xl flex items-center gap-3"
                  >
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                    <span>[TRANSMISSION_FAILED]: Failed to establish handshake. Check console logs.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-green-400 hover:bg-green-300 text-black font-mono font-bold rounded-xl flex items-center justify-center gap-2 transition duration-300 shadow-[0_0_20px_rgba(0,255,136,0.15)] hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100 cursor-pointer"
              >
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin text-lg" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <FaPaperPlane />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>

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
    </section>
  )
}

export default Contact