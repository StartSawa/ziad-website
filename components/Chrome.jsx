'use client'
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Chrome() {
  const cta = useRef(null)

  useLayoutEffect(() => {
    const el = cta.current
    // The ask appears only after the visitor has earned the story.
    const st = ScrollTrigger.create({
      trigger: '#journey',
      start: 'top 70%',
      onEnter: () => el.classList.add('revealed'),
      onLeaveBack: () => el.classList.remove('revealed'),
    })
    return () => st.kill()
  }, [])

  return (
    <>
      <a className="wordmark" href="#top" aria-label="Ziad Hassan, back to top">
        <b>Ziad Hassan</b>
        <span>Founder</span>
      </a>
      {/* TODO: book-a-call link routes to Ziad */}
      <a className="float-cta" href="#contact" ref={cta}>Book a call</a>
    </>
  )
}
