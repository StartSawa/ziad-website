'use client'
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const MILESTONES = [
  {
    era: 'The origin',
    title: 'El Jadida, Morocco',
    text: 'A small coastal city. A childhood spent in cybercafés and Mathematics Olympiads. One belief formed early and never left: talent is universal, opportunity is not.',
  },
  {
    era: 'Northeastern University',
    title: 'On a scholarship, then Summa Cum Laude',
    text: 'A full scholarship to Boston. A Bachelor and a Master of Science in Industrial Engineering, finished at the top of his class.',
  },
  {
    era: 'Before the first company',
    title: 'BCG and Amazon',
    text: 'Consulting and high-growth operations. The proving grounds where the instinct to build started to outweigh the instinct to climb.',
    logos: ['BCG', 'Amazon'],
  },
  {
    era: 'Sold, 2023',
    title: 'Early Admit',
    text: 'His first company. An admissions coaching marketplace connecting students with mentors across categories. Built, grown, and exited.',
  },
]

export default function Timeline() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      gsap.utils.toArray('.milestone').forEach((row) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: row, start: 'top 76%', once: true },
        })
        tl.fromTo(row.querySelector('.milestone-tick'),
          { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' })
          .fromTo(
            row.querySelectorAll('.milestone-era, .milestone-title, .milestone-text, .milestone-logos, .milestone-note'),
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, ease: 'power3.out' },
            0.05,
          )
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="timeline" id="story" ref={root}>
      <div className="kicker">02 / The story</div>
      <h2 className="timeline-head">
        He has been building, and winning, his <em>whole life.</em>
      </h2>

      <div className="milestones">
        {MILESTONES.map((m) => (
          <article className="milestone" key={m.title}>
            <span className="milestone-tick" aria-hidden="true" />
            <div className="milestone-era">{m.era}</div>
            <div>
              <h3 className="milestone-title">{m.title}</h3>
              <p className="milestone-text">{m.text}</p>
              {m.logos && (
                <div className="milestone-logos">
                  {m.logos.map((l) => (
                    <span className="milestone-logo" key={l}>{l}</span>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
