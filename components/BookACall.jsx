'use client'
import { useEffect, useState } from 'react'

/* One shared modal, mounted once. Different triggers fire different window
   events, each mapped to a form config below. No backend — submit shows success. */
const CONFIGS = {
  'open-book-call': {
    kicker: 'Book a call',
    title: 'Book a call with Ziad',
    text: 'Leave your email and Ziad will follow up.',
    name: false,
    submit: 'Request a call',
    success: 'Thanks — we’ll be in touch.',
  },
  'open-reach-out': {
    kicker: 'Get in touch',
    title: 'Reach out to Ziad',
    text: 'Leave your details and Ziad will get back to you.',
    name: true,
    submit: 'Send',
    success: 'Thanks — Ziad will reach out soon.',
  },
}

export default function BookACall() {
  const [cfg, setCfg] = useState(null)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const handlers = Object.keys(CONFIGS).map((evt) => {
      const h = () => { setSent(false); setCfg(CONFIGS[evt]) }
      window.addEventListener(evt, h)
      return [evt, h]
    })
    const onKey = (e) => { if (e.key === 'Escape') setCfg(null) }
    window.addEventListener('keydown', onKey)
    return () => {
      handlers.forEach(([evt, h]) => window.removeEventListener(evt, h))
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = cfg ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [cfg])

  if (!cfg) return null

  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) setCfg(null) }}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={cfg.title}>
        <button className="modal-close" onClick={() => setCfg(null)} aria-label="Close">&times;</button>

        {sent ? (
          <div className="modal-success">
            <span className="modal-kicker">Sent</span>
            <p className="modal-title">{cfg.success}</p>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
            <span className="modal-kicker">{cfg.kicker}</span>
            <h3 className="modal-title">{cfg.title}</h3>
            <p className="modal-text">{cfg.text}</p>
            <div className="modal-fields">
              {cfg.name && (
                <div className="modal-row">
                  <input className="modal-input" type="text" required autoFocus placeholder="First name" aria-label="First name" />
                  <input className="modal-input" type="text" required placeholder="Last name" aria-label="Last name" />
                </div>
              )}
              <input className="modal-input" type="email" required autoFocus={!cfg.name} placeholder="you@email.com" aria-label="Email" />
            </div>
            <button className="btn primary modal-submit" type="submit">{cfg.submit}</button>
          </form>
        )}
      </div>
    </div>
  )
}
