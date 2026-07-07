'use client'
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const split = (text) =>
  text.split(' ').map((w, i) => (
    <span className="w" key={i}>{w}&nbsp;</span>
  ))

export default function Philosophy() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set('.ph2 .w', { opacity: 1, y: 0, filter: 'none' })
        return
      }
      // one sentence breaks apart, the next assembles from its dust
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current, start: 'top top', end: '+=160%',
          pin: true, scrub: 0.7,
        },
      })
      tl.fromTo('.ph1 .w',
          { y: 0, opacity: 1, filter: 'blur(0px)' },
          { y: (i) => (i % 2 ? -90 : 70), x: (i) => (i - 1.5) * 60, opacity: 0, filter: 'blur(10px)', stagger: 0.04, duration: 0.45, ease: 'power2.in' })
        .fromTo('.ph2 .w',
          { y: (i) => (i % 2 ? 90 : -70), opacity: 0, filter: 'blur(10px)' },
          { y: 0, x: 0, opacity: 1, filter: 'blur(0px)', stagger: 0.05, duration: 0.5, ease: 'power3.out' }, 0.4)
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="philosophy" ref={root}>
      <h2 className="ph ph1">{split('Talent is universal.')}</h2>
      <h2 className="ph ph2 blue-ink">{split('Opportunity is not.')}</h2>
    </section>
  )
}
