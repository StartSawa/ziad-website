'use client'
import { useState } from 'react'

/* Renders the real logo image; falls back to a styled text wordmark only if the
   file is missing/broken. Drop official assets at /public/images/logos/<file>
   (SVG or transparent/white PNG-JPG) and they appear automatically. */
const LOGOS = [
  { name: 'Northeastern',            file: 'northeastern.png' },
  { name: 'BCG',                     file: 'bcg.png' },
  { name: 'Amazon',                  file: 'amazon.png' },
  { name: 'Harvard Business School', file: 'harvard.jpeg' },
  { name: 'Early Admit',             file: 'early-admit.jpeg' },
  { name: 'Sawa',                    file: 'sawa.svg' }, // no file yet → text fallback
]
// repeat 4× so the CSS marquee (-50%) loops seamlessly with no gap
const LOOP = Array.from({ length: 4 }).flatMap(() => LOGOS)

function LogoChip({ logo }) {
  const [failed, setFailed] = useState(false)
  return (
    <span className="logostrip-item">
      {failed ? (
        <span className="logostrip-fallback">{logo.name}</span>
      ) : (
        <img
          className="logostrip-logo"
          src={`/images/logos/${logo.file}`}
          alt={logo.name}
          // catches already-broken cached images (SSR hydration race) + live errors
          ref={(el) => { if (el && el.complete && el.naturalWidth === 0) setFailed(true) }}
          onError={() => setFailed(true)}
        />
      )}
    </span>
  )
}

export default function LogoStrip() {
  return (
    <section className="logostrip" aria-label="Background and affiliations">
      <span className="logostrip-label" data-reveal>Background</span>
      <div className="logostrip-viewport">
        <div className="logostrip-track" aria-hidden="true">
          {LOOP.map((logo, i) => <LogoChip logo={logo} key={i} />)}
        </div>
      </div>
    </section>
  )
}
