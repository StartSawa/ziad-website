'use client'
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const WORDS = ['So,', 'what', 'is', 'Ziad', 'building', 'today?']

export default function Transition() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.fromTo('.transition-q .w',
        { opacity: 0.12, y: 12 },
        {
          opacity: 1, y: 0, ease: 'power2.out', stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: 'top 60%', end: 'center center', scrub: 0.6 },
        })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="transition" ref={root}>
      <p className="transition-q" aria-label="So, what is Ziad building today?">
        {WORDS.map((w, i) => (
          <span className="w" key={i} aria-hidden="true">
            {w === 'today?' ? <em>{w}</em> : w}{' '}
          </span>
        ))}
      </p>
    </section>
  )
}
