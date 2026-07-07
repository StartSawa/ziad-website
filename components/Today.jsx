'use client'
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Today() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.fromTo('.today .reveal', { y: 34, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: root.current, start: 'top 64%', once: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="today" id="today" ref={root}>
      <div className="kicker reveal">04 / Today</div>
      <h2 className="today-lead reveal">
        He is building his second company.
      </h2>

      <div className="today-grid">
        <div className="today-col reveal">
          <span className="label">In school</span>
          <h3>Harvard Business School</h3>
          <p>Completing his MBA, admitted through the 2+2 Deferred Admission program for founders from non-traditional paths.</p>
        </div>
        <div className="today-col reveal">
          <span className="label">In motion</span>
          <h3>Sawa</h3>
          <p>An AI-native email marketing agency for ecommerce brands. His second company, built while still in school.</p>
        </div>
      </div>

      <a className="today-handoff reveal" href="#sawa">More on Sawa below &darr;</a>
    </section>
  )
}
