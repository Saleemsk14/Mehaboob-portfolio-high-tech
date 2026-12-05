import { useEffect, useRef } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import MainPortfolio from './components/MainPortfolio'

function CustomCursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const pos     = useRef({ x: -100, y: -100 })
  const ring    = useRef({ x: -100, y: -100 })
  const raf     = useRef(null)

  useEffect(() => {
    const onMove = e => { pos.current = { x: e.clientX, y: e.clientY } }
    const onOver = e => {
      if (e.target.closest('a, button, [role="button"]')) {
        ringRef.current?.classList.add('hovered')
      }
    }
    const onOut = e => {
      if (e.target.closest('a, button, [role="button"]')) {
        ringRef.current?.classList.remove('hovered')
      }
    }
    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)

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

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <>
      <div ref={dotRef}  className="cursor-dot hidden md:block"  style={{ position: 'fixed', top: 0, left: 0, zIndex: 99999, pointerEvents: 'none' }} />
      <div ref={ringRef} className="cursor-ring hidden md:block" style={{ position: 'fixed', top: 0, left: 0, zIndex: 99998, pointerEvents: 'none' }} />
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <CustomCursor />
      <MainPortfolio />
    </ThemeProvider>
  )
}


