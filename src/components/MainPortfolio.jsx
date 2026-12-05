import TacticalBackground from './TacticalBackground'
import ScrollProgress from './ScrollProgress'
import Navbar from './Navbar'
import Hero from './Hero'
import MarqueeBanner from './MarqueeBanner'
import Story from './Story'
import Timeline from './Timeline'
import Expertise from './Expertise'
import Certifications from './Certifications'
import Achievements from './Achievements'
import Simulations from './Simulations'
import Contact from './Contact'
import Footer from './Footer'

export default function MainPortfolio() {
  return (
    <div className="relative min-h-screen bg-[#020510] text-[#EEF4FF]">
      <TacticalBackground />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <MarqueeBanner />
        <Story />
        <div className="sep max-w-[1400px] mx-auto" />
        <Timeline />
        <div className="sep max-w-[1400px] mx-auto" />
        <Expertise />
        <div className="sep max-w-[1400px] mx-auto" />
        <Certifications />
        <div className="sep max-w-[1400px] mx-auto" />
        <Achievements />
        <div className="sep max-w-[1400px] mx-auto" />
        <Simulations />
        <div className="sep max-w-[1400px] mx-auto" />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
