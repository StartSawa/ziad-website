'use client'
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* The one continuous line. Faint track spanning the whole page;
   a blue fill that tracks total scroll progress. */
export default function ThroughLine() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set('.throughline-fill', { scaleY: 1 })
        return
      }
      gsap.fromTo('.throughline-fill', { scaleY: 0 }, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: '.page', start: 'top top', end: 'bottom bottom', scrub: 0.4 },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div className="throughline" aria-hidden="true" ref={ref}>
      <div className="throughline-fill" />
    </div>
  )
}
