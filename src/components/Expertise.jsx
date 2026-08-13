import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionReveal from './SectionReveal'

const servicesData = [
  {
    id: '01',
    title: 'AI FULL STACK DEVELOPMENT',
    description: 'I build scalable, high-performance web applications by combining modern frontend frameworks, robust backend systems, and AI-powered solutions. From planning and architecture to deployment, I create secure, responsive, and production-ready digital experiences.',
    capabilities: [
      'Develop responsive web applications with React.js & Next.js',
      'Build secure REST APIs using FastAPI & Node.js',
      'Design scalable backend architecture and databases',
      'Integrate AI-powered features and automation',
      'Deliver clean, maintainable, production-ready code'
    ],
    color: '#00D4FF',
  },
  {
    id: '02',
    title: 'FRONTEND DEVELOPMENT',
    description: 'I create fast, responsive, and visually engaging user interfaces that provide seamless user experiences across desktop, tablet, and mobile devices.',
    capabilities: [
      'React.js & Next.js Architecture',
      'TypeScript & JavaScript (ES6+)',
      'Tailwind CSS & Modern Styling',
      'Framer Motion & GSAP Animations',
      'Responsive Mobile-First UX'
    ],
    color: '#8B5CF6',
  },
  {
    id: '03',
    title: 'BACKEND & API DEVELOPMENT',
    description: 'I develop secure and scalable backend systems with well-structured APIs, efficient databases, and authentication mechanisms to power modern web applications.',
    capabilities: [
      'FastAPI & Python Services',
      'Node.js & Express.js Microservices',
      'PostgreSQL & MongoDB Database Design',
      'RESTful & GraphQL API Endpoints',
      'JWT & OAuth2 Security Authentication'
    ],
    color: '#10B981',
  },
  {
    id: '04',
    title: 'AI & AUTOMATION',
    description: 'I integrate artificial intelligence into applications to automate workflows, improve productivity, and create intelligent user experiences using modern AI technologies.',
    capabilities: [
      'OpenAI API & Claude Integrations',
      'LangChain & Agentic AI Workflows',
      'MCP (Model Context Protocol)',
      'Prompt Engineering & Fine-tuning',
      'AI Chatbots & Automated Pipelines'
    ],
    color: '#F59E0B',
  },
  {
    id: '05',
    title: 'MOBILE DEVELOPMENT',
    description: 'I build responsive cross-platform mobile applications with smooth performance, intuitive interfaces, and seamless integration with backend services.',
    capabilities: [
      'React Native & Flutter Apps',
      'Native Device API Integration',
      'Cross-Platform UI/UX Performance',
      'Redux / Zustand State Management',
      'Mobile App Store Deployment'
    ],
    color: '#EC4899',
  },
  {
    id: '06',
    title: 'DEVOPS & TOOLS',
    description: 'I streamline development workflows with modern tools for version control, deployment, testing, and collaboration, ensuring reliable and efficient software delivery.',
    capabilities: [
      'Git & GitHub Collaborative CI/CD',
      'Docker Containerization',
      'Postman API Testing & Specs',
      'VS Code & Cursor AI Development',
      'Cloud Deployment (Vercel, AWS)'
    ],
    color: '#3B82F6',
  }
]

export default function Expertise() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="expertise" className="relative py-28 bg-[#020510] overflow-hidden">
      <div className="sep" />

      {/* Ambient background glows */}
      <div className="orb" style={{ width: 500, height: 500, background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)', right: '-5%', top: '10%' }} />
      <div className="orb" style={{ width: 450, height: 450, background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)', left: '-5%', bottom: '10%' }} />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">

        <SectionReveal>
          <span className="pill-label mb-8 inline-flex">
            <span className="dot" />05 · Services & Capabilities
          </span>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16">
          <SectionReveal delay={0.1} className="lg:col-span-6">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tighter leading-tight font-grotesk">
              WHAT WE CAN<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
                BUILD & DELIVER
              </span>
            </h2>
          </SectionReveal>

          <SectionReveal delay={0.2} className="lg:col-span-6">
            <p className="text-slate-300 text-base lg:text-lg leading-relaxed pt-2">
              From full-stack AI platforms to responsive mobile apps and automated workflows, I deliver production-ready software solutions built with modern technology stacks.
            </p>
          </SectionReveal>
        </div>

        {/* Interactive Services List / Accordion Cards */}
        <div className="space-y-4">
          {servicesData.map((service, index) => {
            const isOpen = activeIndex === index

            return (
              <SectionReveal key={service.id} delay={index * 0.08}>
                <motion.div
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  className={`rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden backdrop-blur-xl ${
                    isOpen
                      ? 'bg-white/10 border-cyan-400/50 shadow-[0_10px_30px_rgba(0,212,255,0.15)]'
                      : 'bg-white/5 border-white/10 hover:bg-white/[0.08] hover:border-white/20'
                  }`}
                >
                  {/* Header Row */}
                  <div className="p-6 sm:p-8 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-6 sm:gap-10 min-w-0">
                      <span
                        className="text-lg sm:text-2xl font-mono font-bold"
                        style={{ color: service.color }}
                      >
                        {service.id}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight font-grotesk uppercase truncate">
                        {service.title}
                      </h3>
                    </div>

                    <motion.div
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white flex-shrink-0"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                      </svg>
                    </motion.div>
                  </div>

                  {/* Expanded Capabilities & Description */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="px-6 sm:px-8 pb-8 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-6 border-t border-white/10 mt-2">
                          
                          {/* Description */}
                          <div className="lg:col-span-6">
                            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                              {service.description}
                            </p>
                          </div>

                          {/* Capabilities List */}
                          <div className="lg:col-span-6 space-y-2">
                            <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase block mb-3">Key Capabilities</span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {service.capabilities.map((cap, i) => (
                                <div key={i} className="flex items-center gap-2 text-xs text-slate-200">
                                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: service.color }} />
                                  <span>{cap}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </SectionReveal>
            )
          })}
        </div>

      </div>
    </section>
  )
}
