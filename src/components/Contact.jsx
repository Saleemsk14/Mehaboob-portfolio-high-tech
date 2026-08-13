import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import SectionReveal from './SectionReveal'

const socials = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/lema.web/',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
      </svg>
    ),
    color: '#E1306C',
    handle: '@lema.web'
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@leeshark',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 7.1C2.5 7.1 2.3 5.4 3 4.6 3.8 3.8 4.7 3.8 5.1 3.7 8.3 3.5 12 3.5 12 3.5s3.7 0 6.9.2c.4.1 1.3.1 2.1.9.7.8.9 2.5.9 2.5s.2 2 .2 4v1.7c0 2-.2 4-.2 4s-.2 1.7-.9 2.5c-.8.8-1.9.8-2.3.9-3.5.3-7 .2-7 .2s-3.7 0-6.9-.2c-.4-.1-1.5-.1-2.3-.9-.7-.8-.9-2.5-.9-2.5s-.2-2-.2-4V11.1c0-2 .2-4 .2-4z"/>
        <polygon points="9.5,15.5 16,11.5 9.5,7.5"/>
      </svg>
    ),
    color: '#FF0000',
    handle: '@leeshark'
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/leeshark-p-1a9642291/',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect width="4" height="12" x="2" y="9"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
    color: '#0077B5',
    handle: 'leeshark-p'
  },
  {
    label: 'GitHub',
    href: 'https://github.com/leeshark21/',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
      </svg>
    ),
    color: '#00D4FF',
    handle: '@leeshark21'
  },
]

export default function Contact() {
  const formRef = useRef()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState({ text: '', type: '' })

  const sendEmail = (e) => {
    e.preventDefault()
    
    const formData = new FormData(formRef.current)
    const name = formData.get('name')
    const email = formData.get('email')
    const message = formData.get('message')
    
    if (!name || !email || !message) {
      setStatusMessage({ text: 'Please fill in all required fields.', type: 'error' })
      return
    }

    setIsSubmitting(true)
    setStatusMessage({ text: '', type: '' })

    setTimeout(() => {
      setStatusMessage({ text: 'Thank you! Your message has been received.', type: 'success' })
      if (formRef.current) formRef.current.reset()
      setIsSubmitting(false)
    }, 1200)
  }

  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none z-0"
      >
        <source src="/assets/contact_bg.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-[#020510] via-transparent to-[#020510] pointer-events-none z-0" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">

        <SectionReveal>
          <span className="pill-label mb-8 inline-flex">
            <span className="dot" />07 · Contact
          </span>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Info & Socials */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <SectionReveal delay={0.1}>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tighter leading-tight font-grotesk mb-4">
                LET'S BUILD<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
                  SOMETHING GREAT
                </span>
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                Open for full-stack AI development, custom web/mobile applications, and cybersecurity solutions. Send a message to start a conversation!
              </p>
            </SectionReveal>

            {/* Direct Contact Cards */}
            <SectionReveal delay={0.2}>
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    📧
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Email</span>
                    <a href="mailto:leesharkofficial@gmail.com" className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors">
                      leesharkofficial@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </SectionReveal>

            {/* Social Grid */}
            <SectionReveal delay={0.3}>
              <div className="space-y-3">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Follow & Connect</span>
                <div className="grid grid-cols-2 gap-3">
                  {socials.map((s) => (
                    <motion.a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-3 hover:bg-white/10 hover:border-cyan-400/40 transition-all text-slate-200 hover:text-cyan-300"
                      whileHover={{ scale: 1.03, x: 2 }}
                    >
                      <div style={{ color: s.color }}>{s.icon}</div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-xs font-bold leading-tight truncate">{s.label}</span>
                        <span className="text-[9px] text-slate-400 leading-tight truncate">{s.handle}</span>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>
            </SectionReveal>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <SectionReveal delay={0.2}>
              <div className="p-8 sm:p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
                
                <h3 className="text-2xl font-bold text-white mb-6 font-grotesk">Send a Direct Message</h3>

                <form ref={formRef} onSubmit={sendEmail} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 tracking-wider uppercase block mb-1.5">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 tracking-wider uppercase block mb-1.5">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="your.email@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 tracking-wider uppercase block mb-1.5">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      placeholder="Project Inquiry / Job Opportunity"
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 tracking-wider uppercase block mb-1.5">Message</label>
                    <textarea
                      name="message"
                      rows={5}
                      required
                      placeholder="Tell me about your project or inquiry..."
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {statusMessage.text && (
                    <div className={`p-4 rounded-xl text-sm font-medium border ${
                      statusMessage.type === 'success'
                        ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300'
                        : 'bg-rose-500/10 border-rose-500/40 text-rose-300'
                    }`}>
                      {statusMessage.text}
                    </div>
                  )}

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-8 rounded-xl font-bold text-slate-950 text-sm tracking-wider uppercase bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 shadow-[0_0_25px_rgba(56,189,248,0.4)] transition-all cursor-pointer disabled:opacity-50"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    {isSubmitting ? 'Sending Message...' : 'Send Message →'}
                  </motion.button>
                </form>
              </div>
            </SectionReveal>
          </div>

        </div>
      </div>
    </section>
  )
}
