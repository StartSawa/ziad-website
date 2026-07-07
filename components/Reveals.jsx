'use client'
import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* One place that fades every [data-reveal] element up as it enters view. */
export default function Reveals() {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set('[data-reveal]', { opacity: 1, y: 0 })
        return
      }
      gsap.set('[data-reveal]', { opacity: 0, y: 26 })
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 88%',
        onEnter: (batch) =>
          gsap.to(batch, { opacity: 1, y: 0, duration: 0.85, stagger: 0.09, ease: 'power3.out', overwrite: true }),
      })
      ScrollTrigger.refresh()
    })
    return () => ctx.revert()
  }, [])
  return null
}
