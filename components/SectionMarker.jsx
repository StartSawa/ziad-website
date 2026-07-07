/* Recurring editorial motif: hairline + blue dot + counter + transition note.
   Applied at the top of each section so the site reads as one numbered set. */
export default function SectionMarker({ n, name, note }) {
  return (
    <div className="section-marker" data-reveal>
      <span className="sm-left">
        <span className="sm-dot" aria-hidden="true" />
        <span className="sm-n">{n}</span>
        <span className="sm-name">{name}</span>
      </span>
      {note ? <span className="sm-note">{note}</span> : null}
    </div>
  )
}
