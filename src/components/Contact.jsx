import { useState } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  FileText,
  CheckCircle2,
  Copy,
  Terminal,
  Send,
  ArrowUpRight,
} from 'lucide-react'
import SectionReveal from './SectionReveal'

// Place your PDF file inside the "public" folder (public/Syed_Mehaboob_CV.pdf)
const CV_URL = '/Syed_Mehaboob_CV.pdf'
const EMAIL = 'annusyed.ashu@gmail.com'
const PHONE = '+918367729016'

const inquiryTopics = ['SOC / Cybersecurity', 'Aviation Security', 'Collaboration']

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null)
  const [topic, setTopic] = useState(inquiryTopics[0])
  const [name, setName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sentNotice, setSentNotice] = useState(false)

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text)
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 2000)
  }

  const handleDispatch = (e) => {
    e.preventDefault()
    const subject = `[Portfolio · ${topic}] Message from ${name.trim() || 'Visitor'}`
    const bodyLines = [
      name.trim() ? `Name: ${name.trim()}` : null,
      senderEmail.trim() ? `Reply-To: ${senderEmail.trim()}` : null,
      `Topic: ${topic}`,
      '',
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n')

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`
    setSentNotice(true)
    setTimeout(() => setSentNotice(false), 4000)
  }

  return (
    <section id="contact" className="relative py-20 lg:py-24 scroll-mt-20 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: Header, Availability, Direct Channels & Links */}
          <div className="lg:col-span-5 space-y-7">
            <SectionReveal>
              <div className="space-y-4">
                <span className="pill-label">
                  <span className="dot" />
                  08 · LET'S CONNECT
                </span>

                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.02] font-grotesk uppercase">
                  LET'S <span className="grad-cyan">CONNECT.</span>
                </h2>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                  Open to Aviation Security leadership, SOC Analyst roles, and security operations collaborations.
                </p>

                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 font-mono text-[11px] text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Available · Hyderabad, India</span>
                </div>
              </div>
            </SectionReveal>

            {/* Clean Direct Channel List */}
            <SectionReveal delay={0.1}>
              <div className="space-y-3">
                {/* Email Row */}
                <div className="hud-panel rounded-2xl p-4 flex items-center justify-between gap-3 hover:border-cyan/40 transition-colors">
                  <a href={`mailto:${EMAIL}`} className="flex items-center gap-3.5 min-w-0 flex-1 group">
                    <div className="w-10 h-10 rounded-xl bg-cyan/10 border border-cyan/25 flex items-center justify-center text-cyan flex-shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">Email</div>
                      <div className="font-sans font-semibold text-sm text-white group-hover:text-cyan transition-colors truncate">
                        {EMAIL}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(EMAIL, 'email')}
                    className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer font-mono text-[11px] flex items-center gap-1.5 flex-shrink-0"
                    title="Copy Email"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone Row */}
                <div className="hud-panel rounded-2xl p-4 flex items-center justify-between gap-3 hover:border-emerald-400/40 transition-colors">
                  <a href={`tel:${PHONE}`} className="flex items-center gap-3.5 min-w-0 flex-1 group">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 flex-shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">Phone</div>
                      <div className="font-mono font-semibold text-sm text-white group-hover:text-emerald-300 transition-colors truncate">
                        +91 8367729016
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PHONE, 'phone')}
                    className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer font-mono text-[11px] flex items-center gap-1.5 flex-shrink-0"
                    title="Copy Phone"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Location Row */}
                <div className="hud-panel rounded-2xl p-4 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-violet/10 border border-violet/25 flex items-center justify-center text-violet flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">Base Sector</div>
                    <div className="font-sans font-semibold text-sm text-white">Hyderabad, Telangana, India</div>
                  </div>
                </div>
              </div>
            </SectionReveal>

            {/* Compact Profiles + Resume Bar */}
            <SectionReveal delay={0.16}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href="https://www.linkedin.com/in/syed-mehaboob-596346222"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hud-panel rounded-2xl px-4 py-3.5 flex items-center justify-between hover:border-cyan/45 transition-all group"
                >
                  <span className="font-grotesk font-semibold text-sm text-white group-hover:text-cyan transition-colors">
                    LinkedIn
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan transition-colors" />
                </a>

                <a
                  href="https://tryhackme.com/p/syedmehaboob"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hud-panel rounded-2xl px-4 py-3.5 flex items-center justify-between hover:border-violet/50 transition-all group"
                >
                  <span className="inline-flex items-center gap-2 font-grotesk font-semibold text-sm text-white group-hover:text-violet transition-colors">
                    <Terminal className="w-3.5 h-3.5 text-violet" />
                    TryHackMe
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-violet transition-colors" />
                </a>

                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl px-4 py-3.5 bg-cyan/15 border border-cyan/35 hover:border-cyan hover:bg-cyan/20 flex items-center justify-between transition-all group"
                >
                  <span className="inline-flex items-center gap-2 font-grotesk font-semibold text-sm text-cyan">
                    <FileText className="w-3.5 h-3.5" />
                    Resume CV
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-cyan transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </SectionReveal>
          </div>

          {/* RIGHT COLUMN: Sleek Interactive Message Console */}
          <div className="lg:col-span-7">
            <SectionReveal delay={0.14}>
              <form
                onSubmit={handleDispatch}
                className="relative hud-panel-accent rounded-3xl p-6 sm:p-8 lg:p-10 space-y-6 overflow-hidden"
              >
                <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-cyan to-transparent" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10">
                  <div>
                    <div className="font-mono text-[11px] text-cyan uppercase tracking-widest">
                      Direct Message Console
                    </div>
                    <h3 className="font-grotesk font-bold text-xl sm:text-2xl text-white mt-1">
                      Send a Quick Note
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">
                    Opens pre-filled email
                  </span>
                </div>

                {/* Inquiry Topic Selector */}
                <div className="space-y-2">
                  <label className="block font-mono text-[11px] text-slate-400 uppercase tracking-wider">
                    Topic
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {inquiryTopics.map((item) => {
                      const active = topic === item
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTopic(item)}
                          className={`px-3.5 py-1.5 rounded-full font-mono text-xs transition-all cursor-pointer border ${
                            active
                              ? 'bg-cyan/20 border-cyan text-cyan shadow-[0_0_14px_rgba(0,212,255,0.2)]'
                              : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {item}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block font-mono text-[11px] text-slate-400 uppercase tracking-wider">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter / Hiring Manager"
                      className="w-full rounded-xl bg-black/40 border border-white/10 focus:border-cyan/60 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block font-mono text-[11px] text-slate-400 uppercase tracking-wider">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full rounded-xl bg-black/40 border border-white/10 focus:border-cyan/60 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block font-mono text-[11px] text-slate-400 uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, interview availability, or collaboration inquiry..."
                    className="w-full rounded-xl bg-black/40 border border-white/10 focus:border-cyan/60 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors resize-none"
                  />
                </div>

                {/* Submit Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan via-sky-300 to-cyan text-slate-950 font-grotesk font-bold text-xs tracking-wider uppercase inline-flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(0,212,255,0.28)] hover:shadow-[0_0_36px_rgba(0,212,255,0.48)] transition-all hover:scale-[1.01] cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Compose &amp; Send Email</span>
                  </button>

                  {sentNotice ? (
                    <span className="font-mono text-xs text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      Mail client triggered
                    </span>
                  ) : (
                    <span className="font-mono text-[11px] text-slate-400">
                      Direct reply to {EMAIL}
                    </span>
                  )}
                </div>
              </form>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
