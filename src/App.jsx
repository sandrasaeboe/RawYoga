import { useEffect, useRef, useState } from 'react'
import { Brand } from './components/Logo.jsx'
import Intro from './components/Intro.jsx'
import Home from './components/Home.jsx'
import Classes from './components/Classes.jsx'
import PrivateClasses from './components/PrivateClasses.jsx'

const titles = {
  start: 'RAWYOGAOLIVIA — Yoga without bullshit.',
  pass: 'Classes & schedule — RAWYOGAOLIVIA',
  privat: 'Private yoga — RAWYOGAOLIVIA',
}
function readRoute() {
  const hash = window.location.hash.slice(1)
  return Object.hasOwn(titles, hash) ? hash : 'start'
}

export default function App() {
  const [route, setRoute] = useState(readRoute)
  const contentRef = useRef(null)

  useEffect(() => {
    function navigate() {
      // A skip link moves focus without changing the current view.
      if (window.location.hash === '#content') {
        contentRef.current?.focus()
        return
      }
      setRoute(readRoute())
      window.scrollTo({ top: 0, behavior: 'instant' })
      contentRef.current?.focus({ preventScroll: true })
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useEffect(() => { document.title = titles[route] }, [route])

  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <Intro />
      <header>
        <Brand />
        <nav aria-label="Main navigation">
          <a href="#pass" aria-current={route === 'pass' ? 'page' : undefined}>Classes & schedule</a>
          <a href="#privat" className="nav-cta" aria-current={route === 'privat' ? 'page' : undefined}>Book a private class</a>
        </nav>
      </header>
      <main id="content" ref={contentRef} tabIndex={-1}>
        <div hidden={route !== 'start'}><Home /></div>
        <div hidden={route !== 'pass'}><Classes /></div>
        <div hidden={route !== 'privat'}><PrivateClasses /></div>
      </main>
      <footer><a href="#start">RAWYOGAOLIVIA</a></footer>
    </>
  )
}
