export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative bg-[#020510]">
      {/* Glass border strip */}
      <div style={{
        height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.3), rgba(139,92,246,0.3), transparent)',
      }} />
      <div className="py-8 bg-white/[0.02] backdrop-blur-xl">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="font-grotesk font-bold text-white text-base tracking-tight">
              LEESHARK <span className="text-slate-400 font-normal">| SYED MEHABOOB</span>
            </div>
            <div className="font-mono text-[10px] text-slate-400 tracking-widest uppercase mt-0.5">
              AI FULL-STACK DEVELOPER · AVIATION SECURITY PROFESSIONAL
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
            <a href="https://github.com/leeshark21/" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
              GitHub
            </a>
            <span>•</span>
            <a href="https://www.linkedin.com/in/leeshark-p-1a9642291/" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
              LinkedIn
            </a>
            <span>•</span>
            <a href="https://www.youtube.com/@leeshark" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
              YouTube
            </a>
            <span>•</span>
            <a href="https://www.instagram.com/lema.web/" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
              Instagram
            </a>
          </div>

          {/* Copyright & Back to Top */}
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] text-slate-400 tracking-wider">
              © {year} · Hyderabad, India
            </span>

            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-mono text-[10px] font-medium tracking-widest uppercase text-slate-300 bg-white/5 hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-400/40 hover:text-cyan-300 px-4 py-2 rounded-full transition-all cursor-pointer"
            >
              ↑ Top
            </button>
          </div>

        </div>
      </div>
    </footer>
  )
}
