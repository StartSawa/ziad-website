'use client'
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const MILESTONES = [
  { year: 'The origin', title: 'El Jadida, Morocco', text: 'A cybercafé, Math Olympiads, and one belief that never left: talent is universal, opportunity is not.' },
  { year: '2015', title: 'Northeastern University', text: 'A full scholarship. BS + MS in Industrial Engineering, Summa Cum Laude.' },
  { year: 'Internships', title: 'BCG & Amazon', text: 'Consulting and robotics. A thousand coffee chats that quietly became referrals.' },
  { year: 'Sold, 2023', title: 'Early Admit', text: 'First company. A coaching marketplace across five categories, built with two friends.' },
  { year: 'At 24', title: 'Risepoint', text: 'The youngest director at the firm. Trusted with more than the title suggested.' },
  { year: 'Now', title: 'Harvard Business School', text: 'Building Sawa at the Rock Center for Entrepreneurship, alongside 60 founders.', img: '/images/cannes-harvard.png' },
]

export default function Story() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      // the spine draws itself as the story is read
      gsap.fromTo('.spine i', { scaleY: 0 }, {
        scaleY: 1, ease: 'none', transformOrigin: 'top center',
        scrollTrigger: { trigger: '.story-rows', start: 'top 70%', end: 'bottom 45%', scrub: 0.6 },
      })

      gsap.utils.toArray('.srow').forEach((row) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: row, start: 'top 74%', once: true },
        })
        tl.fromTo(row.querySelector('.srow-dot'),
            { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' })
          .fromTo(row.querySelectorAll('.srow-year, .srow-title, .srow-text'),
            { y: 34, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.09, ease: 'power3.out' }, 0.05)
        const img = row.querySelector('.srow-img')
        if (img) {
          // photos are uncovered, not faded
          tl.fromTo(img, { clipPath: 'inset(0 100% 0 0)' },
            { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power4.inOut' }, 0.15)
          tl.fromTo(img.querySelector('img'), { scale: 1.18 },
            { scale: 1, duration: 1.4, ease: 'power3.out' }, 0.15)
        }
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="story" id="making" ref={root}>
      <div className="chapter-label">02 · The Making of Ziad Hassan</div>
      <h2 className="story-head">
        Nobody handed him the playbook.<br />
        <em>He wrote it.</em>
      </h2>

      <div className="story-rows">
        <div className="spine" aria-hidden="true"><i /></div>
        {MILESTONES.map((m) => (
          <article className="srow" key={m.title}>
            <span className="srow-dot" aria-hidden="true" />
            <div className="srow-year">{m.year}</div>
            <div className="srow-body">
              <h3 className="srow-title">{m.title}</h3>
              <p className="srow-text">{m.text}</p>
              {m.img && (
                <div className="srow-img">
                  <img src={m.img} alt={m.title} />
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
