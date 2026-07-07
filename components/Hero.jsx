'use client'
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

/* Techy word-bubbles scattered around the portrait. left/top place them,
   `dur/dx/dy` seed the idle drift, `hide` trims the set on mobile. */
/* All tops sit below ~46% so nothing overlaps the giant name up top. */
const BUBBLES = [
  { t: 'Morocco',      left: '6%',  top: '47%' },
  { t: 'Operator',     left: '3%',  top: '59%', hide: true },
  { t: 'Founder',      left: '8%',  top: '71%', accent: true },
  { t: 'Builder',      left: '13%', top: '84%' },
  { t: 'Growth',       left: '21%', top: '53%', hide: true },
  { t: 'AI',           left: '25%', top: '67%', hide: true },
  { t: 'Harvard',      left: '82%', top: '46%' },
  { t: 'Storyteller',  left: '77%', top: '56%', hide: true },
  { t: 'Sawa',         left: '84%', top: '66%', accent: true },
  { t: 'Entrepreneur', left: '71%', top: '58%', hide: true },
  { t: 'Marketing',    left: '80%', top: '76%', hide: true },
  { t: 'Email',        left: '69%', top: '85%' },
]

export default function Hero() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const portrait = root.current.querySelector('.hero-portrait')
      const nameParts = gsap.utils.toArray('.hn')
      const rise = gsap.utils.toArray('.hero-foot > *')
      const bubbles = gsap.utils.toArray('.bubble')

      if (reduced) {
        gsap.set([portrait, ...nameParts, ...rise, ...bubbles], { clearProps: 'all', opacity: 1 })
        return
      }

      gsap.set(nameParts, { yPercent: 118 })
      gsap.set(portrait, { clipPath: 'inset(100% 0 0 0)', opacity: 1 })
      gsap.set(rise, { y: 18, opacity: 0 })
      gsap.set(bubbles, { opacity: 0, scale: 0.85, y: 10 })

      const tl = gsap.timeline({ delay: 0.15 })
      // name reveal
      tl.to(nameParts, { yPercent: 0, duration: 1.05, stagger: 0.12, ease: 'power4.out' }, 0)
      // portrait reveal (masked, not a fade)
      tl.to(portrait, { clipPath: 'inset(0%)', duration: 1.15, ease: 'power4.inOut' }, 0.15)
      // bubbles pop in, then drift forever
      tl.to(bubbles, { opacity: 1, scale: 1, y: 0, duration: 0.7, stagger: 0.06, ease: 'back.out(1.6)' }, 0.75)
      // tagline + CTA last
      tl.to(rise, { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' }, 1.35)

      bubbles.forEach((b, i) => {
        gsap.to(b, {
          y: i % 2 ? 12 : -12, x: i % 3 ? 6 : -6,
          duration: 4.5 + (i % 4) * 0.8, repeat: -1, yoyo: true,
          ease: 'sine.inOut', delay: 1.6 + i * 0.1,
        })
      })

      window.__heroTl = tl
      tl.pause()
      const start = () => tl.play()
      if (document.fonts?.ready) document.fonts.ready.then(start)
      else start()
      const safety = setTimeout(start, 900)
      return () => clearTimeout(safety)
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <header className="hero" id="top" ref={root}>
      <div className="hero-frame" aria-hidden="true"><i /><i /><i /><i /></div>

      <h1 className="hero-name" aria-label="Ziad Hassan">
        <span className="mask"><span className="hn">Ziad&nbsp;</span></span>
        <span className="mask"><span className="hn">Hassan</span></span>
      </h1>

      <div className="hero-portrait" aria-hidden="true">
        {/* cutout headshot — feathered mask integrates it into the layout.
            TODO: swap for a high-res upper-body cutout (ideally transparent PNG). */}
        <img className="hero-cutout" src="/images/ziad-portrait.jpg" alt="" />
      </div>

      <div className="hero-bubbles" aria-hidden="true">
        {BUBBLES.map((b) => (
          <span
            className={`bubble b-${b.t.toLowerCase()}${b.accent ? ' accent' : ''}${b.hide ? ' mobile-hide' : ''}`}
            style={{ left: b.left, top: b.top }}
            key={b.t}
          >
            {b.t}
          </span>
        ))}
      </div>

      <div className="hero-foot">
        <p className="hero-tagline">Founder. Entrepreneur. Builder.</p>
        <a className="btn hero-cta" href="#about">Learn about his story</a>
      </div>

      <span className="hero-index" aria-hidden="true">01 / Founder</span>
    </header>
  )
}
