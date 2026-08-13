import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionReveal from './SectionReveal'

const projects = [
  {
    id: '01',
    name: 'INSTAGRAM AI AUTOMATION PLATFORM',
    tagline: 'Lead Generation & DM Automation',
    category: 'AI / Automation',
    description: 'An AI-powered Instagram chat automation platform that instantly responds to customer messages, qualifies leads, automates conversations, and helps businesses improve engagement while saving time through intelligent workflows.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2000&auto=format&fit=crop',
    tech: ['React.js', 'FastAPI', 'Node.js', 'OpenAI', 'Instagram API'],
    demoUrl: '#contact',
    githubUrl: 'https://github.com/leeshark21/',
  },
  {
    id: '02',
    name: 'LIVEMEET TRANSLATE',
    tagline: 'Real-time AI Google Meet Translator',
    category: 'AI / Speech',
    description: "A real-time AI-powered Google Meet translation platform that listens to live conversations, converts speech to text, translates it into the user's preferred language, and automatically generates organized meeting notes with AI-powered summaries and key action items.",
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2000&auto=format&fit=crop',
    tech: ['Next.js', 'Python', 'FastAPI', 'Whisper AI', 'LangChain'],
    demoUrl: '#contact',
    githubUrl: 'https://github.com/leeshark21/',
  },
  {
    id: '03',
    name: 'AI SMART KEYBOARD APP',
    tagline: 'Context-Aware AI Mobile Keyboard',
    category: 'Mobile / AI',
    description: 'An AI-powered mobile keyboard application built with Flutter that enhances typing through real-time grammar correction, spelling fixes, intelligent word prediction, and AI-driven sentence rewriting. Delivers fluent, natural English across mobile apps.',
    image: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?q=80&w=2000&auto=format&fit=crop',
    tech: ['React Native', 'Flutter', 'FastAPI', 'NLP', 'TypeScript'],
    demoUrl: '#contact',
    githubUrl: 'https://github.com/leeshark21/',
  },
  {
    id: '04',
    name: 'JARVIS AI DESKTOP ASSISTANT',
    tagline: 'Voice-Controlled Laptop Automation',
    category: 'Agentic AI',
    description: 'An AI-powered desktop assistant that enables hands-free laptop control through natural voice commands. Opens applications, manages files, browses the web, answers questions, automates tasks, and executes system commands using speech recognition and LLMs.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop',
    tech: ['Python', 'LangChain', 'MCP', 'SpeechRecognition', 'Cursor AI'],
    demoUrl: '#contact',
    githubUrl: 'https://github.com/leeshark21/',
  },
]

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const categories = ['All', 'AI / Automation', 'AI / Speech', 'Mobile / AI', 'Agentic AI']

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  return (
    <section id="project" className="relative py-28 bg-[#030714] overflow-hidden">
      <div className="sep" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">

        <SectionReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="pill-label mb-4 inline-flex">
                <span className="dot" />04 · Selected Work
              </span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tighter leading-tight font-grotesk">
                FEATURED<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
                  PROJECTS & LABS
                </span>
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                    activeFilter === cat
                      ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(56,189,248,0.4)]'
                      : 'bg-white/5 text-slate-400 border border-white/10 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </SectionReveal>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {filtered.map((proj, idx) => (
            <SectionReveal key={proj.id} delay={idx * 0.1}>
              <motion.div
                className="group relative rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl overflow-hidden flex flex-col justify-between h-full hover:border-cyan-400/40 transition-colors shadow-2xl"
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              >
                {/* Top glow beam */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Project Image Container */}
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
                  <img
                    src={proj.image}
                    alt={proj.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-85 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030714] via-transparent to-transparent opacity-90" />

                  {/* ID Badge */}
                  <span className="absolute top-4 left-4 text-xs font-bold font-mono px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 backdrop-blur-md">
                    {proj.id}
                  </span>

                  {/* Category Pill */}
                  <span className="absolute top-4 right-4 text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-black/60 border border-white/15 text-slate-300 backdrop-blur-md">
                    {proj.category}
                  </span>
                </div>

                {/* Content Details */}
                <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-white font-grotesk tracking-tight mb-2 group-hover:text-cyan-300 transition-colors">
                      {proj.name}
                    </h3>
                    <p className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4">
                      {proj.tagline}
                    </p>
                    <p className="text-slate-300 text-sm leading-relaxed mb-6 font-normal">
                      {proj.description}
                    </p>
                  </div>

                  {/* Tech stack badges */}
                  <div className="space-y-6 pt-4 border-t border-white/10">
                    <div className="flex flex-wrap gap-2">
                      {proj.tech.map(t => (
                        <span key={t} className="text-[10px] font-mono font-medium px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300">
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-3">
                      <a
                        href={proj.demoUrl}
                        className="px-5 py-2.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs tracking-wider uppercase transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(56,189,248,0.3)]"
                      >
                        Live Demo
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                          <polyline points="15 3 21 3 21 9"/>
                          <line x1="10" y1="14" x2="21" y2="3"/>
                        </svg>
                      </a>
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-xs tracking-wider uppercase transition-colors flex items-center gap-2"
                      >
                        GitHub
                        <svg className="w-3.5 h-3.5 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>

              </motion.div>
            </SectionReveal>
          ))}
        </div>

      </div>
    </section>
  )
}
