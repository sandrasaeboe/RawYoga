import { useEffect, useRef, useState } from 'react'
import { classes } from '../content.js'

const filters = [['all', 'All classes'], ['movement', 'Movement'], ['slow', 'Slow down']]

export default function Classes() {
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const dialogRef = useRef(null)
  const triggerRef = useRef(null)

  useEffect(() => {
    if (selected && !dialogRef.current.open) dialogRef.current.showModal()
  }, [selected])

  function closeDialog() { dialogRef.current.close() }
  function handleClose() {
    setSelected(null)
    triggerRef.current?.focus()
  }

  return (
    <div id="pass-view" className="view">
      <section className="page-heading">
        <a className="back" href="#start">Back to home</a>
        <h1>CLASSES <br /></h1>                               {/*header 2 om */}
        <p> Hatha · Power · Private </p>
      </section>
      <section className="classes">
        <div className="filters" role="group" aria-label="Filter classes">
          {filters.map(([id, label]) => (
            <button type="button" key={id} className={filter === id ? 'active' : ''} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
          ))}
        </div>
        <div id="class-list">
          {classes.filter(item => filter === 'all' || item.type === filter).map(item => (
            <article className="class-row" key={item.id}>
              <div className="class-time"><strong>SAMPLE</strong>Time to be confirmed</div>
              <div><h2>{item.title}</h2><p>{item.meta}</p></div>
              <span className="class-place">Venue to be confirmed</span>
              <button type="button" aria-label={`Read about ${item.title}`} onClick={event => { triggerRef.current = event.currentTarget; setSelected(item) }}>Class details</button>
            </article>
          ))}
        </div>
      </section>
      <dialog ref={dialogRef} id="class-dialog" onClose={handleClose} aria-labelledby="class-title" onClick={event => {
        if (event.target !== event.currentTarget) return
        const rect = event.currentTarget.getBoundingClientRect()
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeDialog()
      }}>
        <button type="button" className="close" aria-label="Close" onClick={closeDialog}>×</button>
        <span className="eyebrow">SAMPLE CLASS</span>
        <h2 id="class-title">{selected?.title}</h2>
        <p>{selected?.description}</p>
        <p className="dialog-note">Dates, prices and venues are not confirmed yet. This sample class cannot be booked.</p>
        <a className="pill" href="#privat" onClick={closeDialog}>Explore private yoga</a>
      </dialog>
    </div>
  )
}
