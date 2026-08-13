import { useState, useEffect, useRef } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import IntroAnimation from './components/IntroAnimation'
import MainPortfolio from './components/MainPortfolio'

function CustomCursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const pos     = useRef({ x: -100, y: -100 })
  const ring    = useRef({ x: -100, y: -100 })
  const raf     = useRef(null)

  useEffect(() => {
    const onMove = e => { pos.current = { x: e.clientX, y: e.clientY } }
    window.addEventListener('mousemove', onMove)

    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12
      ring.current.y += (pos.current.y - ring.current.y) * 0.12
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px) translate(-50%, -50%)`
      }
      raf.current = requestAnimationFrame(animate)
    }
    raf.current = requestAnimationFrame(animate)

    const onEnter = () => ringRef.current?.classList.add('hovered')
    const onLeave = () => ringRef.current?.classList.remove('hovered')
    const interactives = document.querySelectorAll('a, button')
    interactives.forEach(el => { el.addEventListener('mouseenter', onEnter); el.addEventListener('mouseleave', onLeave) })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <>
      <div ref={dotRef}  className="cursor-dot"  style={{ position: 'fixed', top: 0, left: 0, zIndex: 99999, pointerEvents: 'none' }} />
      <div ref={ringRef} className="cursor-ring" style={{ position: 'fixed', top: 0, left: 0, zIndex: 99998, pointerEvents: 'none' }} />
    </>
  )
}

export default function App() {
  const [introDone, setIntroDone] = useState(false)

  return (
    <ThemeProvider>
      <CustomCursor />
      {!introDone ? (
        <IntroAnimation onComplete={() => setIntroDone(true)} />
      ) : (
        <MainPortfolio />
      )}
    </ThemeProvider>
  )
}
