function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative mt-20 border-t border-green-500/10 bg-neutral-950/80 backdrop-blur-md text-gray-500 py-12 px-6 overflow-hidden">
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