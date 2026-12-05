import { useState } from 'react'
import { Eye } from 'lucide-react'
import SectionReveal from './SectionReveal'
import DocumentModal from './DocumentModal'

const certificates = [
  {
    id: 'google-cyber',
    title: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google',
    logo: '/logos/google.svg',
    logoAlt: 'Google official logo',
    imageSrc: '/certificates/google-cybersecurity.png',
    downloadName: 'Syed_Mehaboob_Google_Cybersecurity_Certificate.png',
    points: [
      'SIEM threat detection & log investigation',
      'Network security, Linux & incident response',
    ],
  },
  {
    id: 'isc2-cc',
    title: 'Certified in Cybersecurity (CC)',
    issuer: 'ISC2',
    logo: '/logos/isc2.svg',
    logoAlt: 'ISC2 official logo',
    imageSrc: '/certificates/isc2-cc.png',
    downloadName: 'Syed_Mehaboob_ISC2_CC_Certificate.png',
    points: [
      'Security principles & business continuity',
      'Access controls, network & SecOps fundamentals',
    ],
  },
  {
    id: 'tryhackme-soc',
    title: 'SOC Level 1 Path',
    issuer: 'TryHackMe',
    logo: '/logos/tryhackme.svg',
    logoAlt: 'TryHackMe official logo',
    imageSrc: '/certificates/tryhackme-soc-level-1.png',
    downloadName: 'Syed_Mehaboob_TryHackMe_SOC_Level_1.png',
    points: [
      'Hands-on alert triage & SIEM traffic analysis',
      'Phishing investigation & threat intelligence',
    ],
  },
]

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null)

  return (
    <section id="certifications" className="relative py-20 lg:py-24 scroll-mt-20 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Compact Section Header */}
        <div className="mb-10 max-w-2xl">
          <SectionReveal>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="pill-label">
                <span className="dot" />
                05 · CERTIFICATIONS
              </span>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.08}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.06] font-grotesk uppercase">
              VERIFIED <span className="grad-cyan">CERTIFICATIONS.</span>
            </h2>
          </SectionReveal>
        </div>

        {/* Clean 3-Column Compact Certificate Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {certificates.map((cert, index) => (
            <SectionReveal key={cert.id} delay={0.08 + index * 0.06} className="h-full">
              <article
                className="relative h-full rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 group border border-sky-400/15 hover:border-cyan/45 backdrop-blur-xl"
                style={{
                  background: 'linear-gradient(155deg, rgba(10, 22, 48, 0.82) 0%, rgba(5, 11, 28, 0.88) 100%)',
                  boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(125, 211, 252, 0.08)',
                }}
              >
                <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-sky-400/45 to-transparent" />

                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-white/[0.95] border border-white/20 p-2 flex items-center justify-center shadow-sm flex-shrink-0">
                      <img
                        src={cert.logo}
                        alt={cert.logoAlt}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      aria-label={`View ${cert.title}`}
                      title="View Certificate"
                      className="w-8 h-8 rounded-lg border border-sky-400/20 bg-sky-950/40 text-slate-300 hover:text-cyan hover:border-cyan/50 hover:bg-cyan/10 flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="font-mono text-[11px] font-medium text-sky-300/90 uppercase tracking-wider mb-1">
                    {cert.issuer}
                  </div>
                  <h3 className="font-grotesk font-bold text-base sm:text-lg text-white leading-snug tracking-tight mb-3">
                    {cert.title}
                  </h3>
                </div>

                <ul className="pt-3 border-t border-white/[0.08] space-y-1.5">
                  {cert.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs text-slate-300 font-light leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan/80 mt-1.5 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>

      <DocumentModal
        item={selectedCert}
        onClose={() => setSelectedCert(null)}
        missingHintPrefix="Certificate image"
      />
    </section>
  )
}
