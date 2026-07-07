'use client'
import { useEffect, useRef } from 'react'

/*
 * Magnetic field lines. Nearly imperceptible currents that drift across
 * the hero and bend away from the cursor. Impact pulses (letter landings)
 * ripple outward through the field via window.__fieldImpact().
 */
export default function FlowField() {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    const host = cv.parentElement
    const ctx = cv.getContext('2d')
    const DPR = Math.min(window.devicePixelRatio || 1, 2)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let W, H, ps = [], raf, t = 0
    const mouse = { x: -9e3, y: -9e3 }

    const resize = () => {
      W = cv.width = host.clientWidth * DPR
      H = cv.height = host.clientHeight * DPR
      cv.style.width = host.clientWidth + 'px'
      cv.style.height = host.clientHeight + 'px'
      const N = Math.min(190, Math.floor(host.clientWidth / 8))
      ps = Array.from({ length: N }, () => ({
        x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0,
      }))
      ctx.fillStyle = '#fafaf7'
      ctx.fillRect(0, 0, W, H)
    }
    resize()

    const onMove = (e) => {
      const r = host.getBoundingClientRect()
      mouse.x = (e.clientX - r.left) * DPR
      mouse.y = (e.clientY - r.top) * DPR
    }
    const onLeave = () => { mouse.x = mouse.y = -9e3 }

    // impact pulse: letters landing shove the field outward
    window.__fieldImpact = (strength = 14) => {
      const cx = W * 0.42, cy = H * 0.44
      for (const p of ps) {
        const dx = p.x - cx, dy = p.y - cy
        const d = Math.hypot(dx, dy) || 1
        const f = strength * (1 - Math.min(1, d / (W * 0.55)))
        p.vx += (dx / d) * f
        p.vy += (dy / d) * f
      }
    }

    const angle = (x, y) =>
      (Math.sin(x * 0.0014 + t) + Math.cos(y * 0.0014 - t * 0.8)) * Math.PI

    const tick = () => {
      t += 0.0008
      ctx.fillStyle = 'rgba(250,250,247,0.03)'
      ctx.fillRect(0, 0, W, H)
      ctx.lineWidth = 1.1 * DPR
      ctx.lineCap = 'round'
      for (const p of ps) {
        const a = angle(p.x, p.y)
        p.vx += Math.cos(a) * 0.13
        p.vy += Math.sin(a) * 0.13
        const dx = p.x - mouse.x, dy = p.y - mouse.y
        const d2 = dx * dx + dy * dy, R = 140 * DPR
        if (d2 < R * R) {
          const d = Math.sqrt(d2) || 1, f = (R - d) / R
          p.vx += (dx / d) * f * 2.2
          p.vy += (dy / d) * f * 2.2
        }
        p.vx *= 0.94
        p.vy *= 0.94
        const nx = p.x + p.vx, ny = p.y + p.vy
        const sp = Math.min(1, (Math.abs(p.vx) + Math.abs(p.vy)) / 7)
        ctx.strokeStyle = `rgba(47,98,216,${0.045 + sp * 0.14})`
        ctx.beginPath()
        ctx.moveTo(p.x, p.y)
        ctx.lineTo(nx, ny)
        ctx.stroke()
        p.x = nx; p.y = ny
        if (p.x < 0 || p.x > W || p.y < 0 || p.y > H) {
          p.x = Math.random() * W
          p.y = Math.random() * H
          p.vx = p.vy = 0
        }
      }
      raf = requestAnimationFrame(tick)
    }

    if (!reduced) {
      host.addEventListener('mousemove', onMove)
      host.addEventListener('mouseleave', onLeave)
      window.addEventListener('resize', resize)
      raf = requestAnimationFrame(tick)
    }

    return () => {
      cancelAnimationFrame(raf)
      host.removeEventListener('mousemove', onMove)
      host.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('resize', resize)
      delete window.__fieldImpact
    }
  }, [])

  return <canvas ref={ref} className="field" aria-hidden="true" />
}
