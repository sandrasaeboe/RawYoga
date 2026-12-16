import { useEffect, useRef, useState } from 'react'
import { LogoSymbol } from './Logo.jsx'

function shouldShowIntro() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try { return sessionStorage.getItem('rawyoga-intro') !== '1' } catch { return true }
}

export default function Intro() {
  const [visible, setVisible] = useState(shouldShowIntro)
  const [leaving, setLeaving] = useState(false)
  const introRef = useRef(null)

  function finish() {
    try { sessionStorage.setItem('rawyoga-intro', '1') } catch { /* Storage is optional. */ }
    setLeaving(true)
  }

  useEffect(() => {
    if (!visible || leaving) return
    const timer = window.setTimeout(finish, 2600)
    return () => window.clearTimeout(timer)
  }, [visible, leaving])

  useEffect(() => {
    document.body.classList.toggle('intro-open', visible && !leaving)
    return () => document.body.classList.remove('intro-open')
  }, [visible, leaving])

  useEffect(() => {
    if (!leaving) return
    const timer = window.setTimeout(() => {
      if (introRef.current?.contains(document.activeElement)) {
        document.querySelector('.brand')?.focus()
      }
      setVisible(false)
    }, 900)
    return () => window.clearTimeout(timer)
  }, [leaving])

  if (!visible) return null
  return (
    <div ref={introRef} className={`intro${leaving ? ' leaving' : ''}`} aria-label="Welcome to RAWYOGAOLIVIA">
      <div className="intro-photo" />
      <div className="intro-shade" />
      <span className="intro-name">RAWYOGAOLIVIA</span>
      <LogoSymbol className="intro-symbol" />
      <div className="intro-bottom">
        <span>TAKE A BREATH.</span>
        <button type="button" onClick={finish}>Skip intro</button>
      </div>
      <div className="intro-line" />
    </div>
  )
}
