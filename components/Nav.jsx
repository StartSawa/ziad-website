'use client'
import { useEffect, useState } from 'react'
import BookACallButton from './BookACallButton'

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'sawa', label: 'Sawa' },
  { id: 'writing', label: 'Writing' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('top')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    // scrollspy: highlight the link for whichever section owns the viewport middle
    const ids = ['top', ...LINKS.map((l) => l.id)]
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); obs.disconnect() }
  }, [])

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`}>
      <a className="nav-brand" href="#top" aria-label="Ziad Hassan, back to top">
        <b>Ziad Hassan</b>
        <span>Founder</span>
      </a>
      <div className="nav-right">
        <nav className="nav-links">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'active' : ''}>{l.label}</a>
          ))}
        </nav>
        <BookACallButton className="nav-cta" event="open-reach-out">Get in touch</BookACallButton>
      </div>
    </header>
  )
}
