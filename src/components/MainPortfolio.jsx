import ScrollProgress from './ScrollProgress'
import Navbar from './Navbar'
import Hero from './Hero'
import MarqueeBanner from './MarqueeBanner'
import Story from './Story'
import Timeline from './Timeline'
import Expertise from './Expertise'
import Projects from './Projects'
import Learning from './Learning'
import Certifications from './Certifications'
import Contact from './Contact'
import Footer from './Footer'

export default function MainPortfolio() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 2 }}>
        <Hero />
        <MarqueeBanner />
        <Story />
        <Timeline />
        <Expertise />
        <Projects />
        <Learning />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
