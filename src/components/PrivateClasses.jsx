import { useEffect, useRef, useState } from 'react'
import { LogoSymbol } from './Logo.jsx'

export default function PrivateClasses() {
  const [fields, setFields] = useState({ name: '', email: '', group: 'Just me', message: '' })
  const [prepared, setPrepared] = useState(false)
  const [status, setStatus] = useState('Finish sending in your email app. Your class is confirmed only after Olivia replies.')
  const textRef = useRef(null)
  const nameRef = useRef(null)
  const enquiry = `Hi Olivia!\n\nI’m interested in a private class.\nWho’s joining: ${fields.group}\n\n${fields.message}\n\nBest,\n${fields.name}\n${fields.email}`

  const mailto = `mailto:kihlmanolivia@gmail.com?subject=${encodeURIComponent('Private yoga class enquiry')}&body=${encodeURIComponent(enquiry)}`

  useEffect(() => { if (prepared) textRef.current?.focus() }, [prepared])
  function update(event) { setFields(previous => ({ ...previous, [event.target.name]: event.target.value })) }
  async function copy() {
    try {
      await navigator.clipboard.writeText(enquiry)
      setStatus('Copied! Nothing has been sent or booked.')
    } catch {
      textRef.current?.select()
      setStatus('The text is selected. Please copy it manually. Nothing has been sent.')
    }
  }

  return (
    <div id="privat-view" className="view">
      <section className="private-page">
        <div className="private-copy">
          <a className="back" href="#start">Back home</a>
          <h1>
          MAKE ROOM<br />
          FOR<br />
          YOURSELF.
          </h1>
          <p>A class shaped for you, your body, your experience and what you need that day.<br/>
            Come on your own, bring a friend or make it a small group. 
            We’ll find the pace together. <br/>
            <br/> 
            No experience needed. <br/>
            No expectations to meet.</p>

          <br />
          <LogoSymbol className="private-symbol" />
        </div>
        <div className="form-panel">
          <span className="eyebrow">PRIVATE CLASS</span>
          <h2><br />Book a private class.</h2>
          <form id="request-form" hidden={prepared} onSubmit={event => {
            event.preventDefault()
            setStatus('Finish sending in your email app. Your class is confirmed only after Olivia replies.')
            setPrepared(true)
            window.location.href = mailto
          }}>
            <label>Your name<input ref={nameRef} required autoComplete="name" name="name" placeholder="What’s your name?" value={fields.name} onChange={update} /></label>
            <label>Email address<input required type="email" autoComplete="email" name="email" placeholder="you@example.com" value={fields.email} onChange={update} /></label>
            <label>Who’s joining?<select name="group" value={fields.group} onChange={update}><option>Just me</option><option>Me and a friend</option><option>A small group</option></select></label>
            <label>Tell me a little about your goals<textarea required name="message" rows={3} placeholder="Your preferred time, place and what you’d like to explore." value={fields.message} onChange={update} /></label>
            <p className="form-note">This opens a draft in your email app. Review it and press Send there.</p>
            <button className="pill" type="submit">Continue by email</button>
          </form>
          <p className="form-note">
            Prefer to email directly?{' '}
            <a className="underlined" style={{ overflowWrap: 'anywhere' }} href="mailto:kihlmanolivia@gmail.com">kihlmanolivia@gmail.com</a>
          </p>
          <div id="request-result" hidden={!prepared}>
            <h3>Finish in your email app.</h3>
            <p className="form-note">If your email app didn’t open, copy your enquiry below and email Olivia.</p>
            <a className="underlined" href={mailto}>Open email draft again</a>
            <textarea ref={textRef} readOnly id="request-text" rows={9} aria-label="Your prepared enquiry" value={enquiry} />
            <button type="button" className="pill" onClick={copy}>Copy text</button>
            <p role="status" className="form-note">{status}</p>
            <button type="button" id="edit-request" className="underlined text-button" onClick={() => { setPrepared(false); requestAnimationFrame(() => nameRef.current?.focus()) }}>Edit enquiry</button>
          </div>
        </div>
      </section>
    </div>
  )
}
