'use client'

/* A modal trigger. Defaults to the "book a call" popup; pass a different `event`
   (e.g. "open-reach-out") to open another modal config. Works from server
   components since it just fires a window event the shared modal listens for. */
export default function BookACallButton({ className = '', children, event = 'open-book-call' }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent(event))}
    >
      {children}
    </button>
  )
}
