export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative z-10 bg-[#020510]/90 backdrop-blur-xl">
      <div
        className="h-px w-full"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.28), rgba(139,92,246,0.28), transparent)',
        }}
      />

      <div className="py-7">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <div>
            <div className="font-grotesk font-bold text-white text-sm tracking-wider uppercase">
              © {year} SYED MEHABOOB
            </div>
            <div className="font-mono text-[11px] text-slate-400 tracking-[0.14em] uppercase mt-1 flex items-center justify-center sm:justify-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              AVIATION SECURITY · CYBERSECURITY OPERATIONS
            </div>
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-mono text-[11px] font-medium tracking-widest uppercase text-slate-300 bg-white/[0.04] hover:bg-cyan/10 border border-white/10 hover:border-cyan/40 hover:text-cyan px-4 py-2 rounded-full transition-all cursor-pointer"
          >
            ↑ Back To Top
          </button>
        </div>
      </div>
    </footer>
  )
}
