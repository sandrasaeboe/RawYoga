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
  <p className="philosophy-lead">
    Come as you are.<br />
    Leave as you are.
  </p>

  <div className="philosophy-manifesto">
    <p>
      Yoga is not a competition. It’s not a personality, a perfect
      outfit, a perfect body or a perfect morning routine.
    </p>

    <p>
      Life is busy. Things happen. You might arrive late, have a bad
      day, struggle with a pose or leave before Savasana. That’s life.
    </p>

    <p>
      As a teacher, I want to make yoga feel more human. An invitation,
      never another obligation. A space where every body, mood and
      level of experience belongs — without pressure to fit a
      particular mould.
    </p>

    <p>
      You don’t have to earn your place on the mat. You don’t need
      to change who you are to belong here.
    </p>

    <p>No bullshit. No judgement. No expectations.</p>

    <p>
      Just you, your body, your breath and a little space to reconnect.
    </p>
  </div>
</div>
      </section>
    </div>
  )
}
