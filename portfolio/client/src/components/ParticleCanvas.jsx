import { useEffect, useRef } from 'react'

export default function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    const mouse = { x: -1000, y: -1000 }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const handleMouse = (e) => { mouse.x = e.clientX; mouse.y = e.clientY }
    const handleLeave = () => { mouse.x = -1000; mouse.y = -1000 }
    window.addEventListener('mousemove', handleMouse, { passive: true })
    window.addEventListener('mouseleave', handleLeave)

    const COLORS = ['#22d3ee', '#7c3aed', '#34d399', '#a78bfa']
    const COUNT = window.innerWidth < 768 ? 26 : 46

    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6,
      baseAlpha: Math.random() * 0.35 + 0.12,
      alpha: 0,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      pulseSpeed: Math.random() * 0.02 + 0.01,
      pulseOffset: Math.random() * Math.PI * 2,
    }))

    let time = 0

    const draw = () => {
      if (document.hidden) { animId = requestAnimationFrame(draw); return }
      time += 0.016
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const dist = Math.hypot(dx, dy)
        if (dist < 140) {
          p.vx -= (dx / dist) * 0.015
          p.vy -= (dy / dist) * 0.015
          p.vx *= 0.98
          p.vy *= 0.98
        }

        p.vx = Math.min(Math.max(p.vx, -0.9), 0.9)
        p.vy = Math.min(Math.max(p.vy, -0.9), 0.9)
        p.alpha = p.baseAlpha + Math.sin(time * p.pulseSpeed + p.pulseOffset) * 0.08

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.alpha
        ctx.fill()
        ctx.globalAlpha = 1
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.hypot(dx, dy)
          if (dist < 130) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = '#22d3ee'
            ctx.globalAlpha = (1 - dist / 130) * 0.12
            ctx.lineWidth = 0.6
            ctx.stroke()
            ctx.globalAlpha = 1
          }
        }
      }

      if (reduceMotion) return
      animId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouse)
      window.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full z-0 opacity-30 pointer-events-none"
    />
  )
}
