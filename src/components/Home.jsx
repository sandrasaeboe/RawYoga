import { Fragment } from 'react'
import { homeCopy } from '../content.js'
import { LogoSymbol } from './Logo.jsx'

function Lines({ lines }) {
  return lines.map((line, index) => <Fragment key={line}>{index > 0 && <br />}{line}</Fragment>)
}

export default function Home() {
  return (
    <div id="start-view" className="view">
      <section className="minimal-start">
        <LogoSymbol className="background-mark" background />
        <h1 className="raw-heading"><Lines lines={homeCopy.headline} /></h1>
        <p>{homeCopy.tagline}</p>
      </section>
      <section className="home-philosophy" aria-labelledby="philosophy-title">
        <div className="philosophy-section-heading"><h2 id="philosophy-title">{homeCopy.philosophyTitle}</h2></div>
        <div className="philosophy-section-body">
          <p className="philosophy-lead"><Lines lines={homeCopy.philosophyLead} /></p>
          <p>
            No pressure. No judgement.
            <br />
            Just space to reconnect.
          </p>
        </div>
      </section>
    </div>
  )
}
