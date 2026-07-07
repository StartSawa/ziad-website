'use client'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import SectionMarker from './SectionMarker'

const MILESTONES = [
  { era: '01 · Origin',       name: 'El Jadida, Morocco',      desc: 'Raised in a small coastal city — cybercafés, math olympiads, and an early pull toward building.', img: '/images/journey/el-jadida.jpeg', pos: '50% 40%' },
  { era: '02 · Education',     name: 'Northeastern University', desc: 'BS and MS in Industrial Engineering, Summa Cum Laude, on scholarship.', img: '/images/journey/northeastern.jpeg', pos: '50% 28%' },
  { era: '03 · Early career',  name: 'BCG + Amazon',            desc: 'Consulting, technology, and operations — the foundations of an operator.', img: '/images/journey/bcg-amazon.jpeg', pos: '50% 38%' },
  { era: '04 · First company', name: 'Early Admit',             desc: 'His first company: an admissions coaching marketplace. Built and sold in 2023.', img: '/images/journey/early-admit.png', pos: '50% 60%' },
  { era: '05 · Harvard',       name: 'Harvard Business School', desc: 'Admitted through the 2+2 deferred program — now completing his MBA while building Sawa.', img: '/images/journey/harvard.jpeg', pos: '50% 45%' },
]

export default function Journey() {
  const stage = useRef(null)
  const [active, setActive] = useState(0)
  const s = useRef({ pos: 0, dragging: false, startX: 0, startPos: 0, cool: 0 }).current

  // paint every card's 3D transform from a (possibly fractional) position
  const render = (pos) => {
    const cards = stage.current?.querySelectorAll('.jcard')
    if (!cards?.length) return
    const cw = cards[0].offsetWidth || 240
    const SP = cw * 0.82, DEPTH = cw * 0.95, ANG = 44
    const round = Math.round(pos)
    cards.forEach((c, i) => {
      const off = i - pos
      const a = Math.min(Math.abs(off), 3)
      c.style.transform =
        `translateY(-50%) translateX(${off * SP}px) translateZ(${-a * DEPTH}px) rotateY(${-off * ANG}deg) scale(${Math.max(1 - a * 0.08, 0.7)})`
      c.style.zIndex = String(120 - Math.round(a * 10))
      c.style.opacity = String(Math.max(1 - a * 0.34, 0.25))
      c.classList.toggle('is-active', round === i)
    })
  }

  // animate pos -> target index
  const go = (target) => {
    const n = MILESTONES.length
    const t = Math.max(0, Math.min(n - 1, target))
    setActive(t)
    gsap.killTweensOf(s)
    gsap.to(s, { pos: t, duration: 0.6, ease: 'power3.out', onUpdate: () => render(s.pos) })
  }

  useEffect(() => {
    const el = stage.current
    // defer first paint until layout (and fonts) settle so card widths are real
    const raf = requestAnimationFrame(() => render(s.pos))
    document.fonts?.ready.then(() => render(s.pos))
    const ro = new ResizeObserver(() => render(s.pos))
    ro.observe(el)

    const onDown = (e) => {
      s.dragging = true; s.startX = e.clientX; s.startPos = s.pos
      gsap.killTweensOf(s); el.classList.add('dragging'); el.setPointerCapture?.(e.pointerId)
    }
    const onMove = (e) => {
      if (!s.dragging) return
      const cw = el.querySelector('.jcard')?.offsetWidth || 240
      const n = MILESTONES.length
      let p = s.startPos - (e.clientX - s.startX) / (cw * 0.82)
      p = Math.max(-0.35, Math.min(n - 0.65, p)) // soft rubber at the ends
      s.pos = p; render(p)
    }
    const onUp = () => { if (!s.dragging) return; s.dragging = false; el.classList.remove('dragging'); go(Math.round(s.pos)) }

    // scroll / swipe to advance; let the page scroll through at the ends
    const onWheel = (e) => {
      const n = MILESTONES.length
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
      const atEnd = (d > 0 && active >= n - 1) || (d < 0 && active <= 0)
      if (atEnd) return
      e.preventDefault(); e.stopPropagation()
      const now = Date.now()
      if (now < s.cool || Math.abs(d) < 8) return
      s.cool = now + 460
      go(active + (d > 0 ? 1 : -1))
    }
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(active + 1)
      else if (e.key === 'ArrowLeft') go(active - 1)
    }

    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    el.addEventListener('wheel', onWheel, { passive: false })
    el.addEventListener('keydown', onKey)
    const onResize = () => render(s.pos)
    window.addEventListener('resize', onResize)
    return () => {
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(raf); ro.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  const m = MILESTONES[active]

  return (
    <section className="section journey" id="journey">
      <SectionMarker n="03" name="Journey" note="The path so far" />
      <div className="journey-stage">
        <div className="journey-topbar" data-reveal>
          <span>Milestones</span>
          <span>{String(active + 1).padStart(2, '0')} — {String(MILESTONES.length).padStart(2, '0')}</span>
        </div>

        <h2 className="mega journey-title" data-reveal>My Journey</h2>
        <p className="journey-hint" data-reveal>Swipe or scroll</p>

        <div className="journey-coverflow" ref={stage} tabIndex={0} role="listbox" aria-label="Career milestones">
          {MILESTONES.map((ms, i) => (
            <article
              className="jcard"
              key={ms.name}
              onClick={() => go(i)}
              role="option"
              aria-selected={i === active}
            >
              {ms.img
                ? <img className="journey-img" src={ms.img} alt={ms.name} style={ms.pos ? { objectPosition: ms.pos } : undefined} />
                : <div className="journey-img ph" data-label={ms.name} aria-hidden="true" />}
            </article>
          ))}
        </div>

        <div className="journey-caption" key={m.name}>
          <p className="journey-era kicker">{m.era}</p>
          <h3 className="journey-name">{m.name}</h3>
          <p className="journey-desc">{m.desc}</p>
        </div>

        {/* progress indicator + step counter */}
        <div className="journey-progress" role="tablist" aria-label="Milestones">
          {MILESTONES.map((ms, i) => (
            <button
              key={ms.name}
              type="button"
              className={`journey-prog${i === active ? ' is-active' : ''}`}
              onClick={() => go(i)}
              aria-label={ms.name}
              aria-selected={i === active}
            >
              <span className="journey-prog-n">{String(i + 1).padStart(2, '0')}</span>
              <span className="journey-prog-bar" />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
