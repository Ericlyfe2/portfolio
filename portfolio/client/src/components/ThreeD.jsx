import { useRef } from 'react'
import {
  motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform,
} from 'framer-motion'
import { smooth } from '../lib/motion'

const pointer = { stiffness: 150, damping: 20, mass: 0.4 }

/* Leans toward the mouse, with a light glare following it. Touch is ignored. */
export function Tilt({ max = 10, glare = true, className = '', children }) {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const over = useMotionValue(0)
  const sx = useSpring(mx, pointer)
  const sy = useSpring(my, pointer)
  const lit = useSpring(over, pointer)
  const rotateX = useTransform(sy, [-0.5, 0.5], [max, -max])
  const rotateY = useTransform(sx, [-0.5, 0.5], [-max, max])
  const gx = useTransform(sx, [-0.5, 0.5], ['0%', '100%'])
  const gy = useTransform(sy, [-0.5, 0.5], ['0%', '100%'])
  const shine = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgb(var(--cyan) / 0.22), transparent 55%)`

  if (reduce || !max) return <div className={className}>{children}</div>

  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
    over.set(1)
  }
  const leave = () => { mx.set(0); my.set(0); over.set(0) }

  return (
    <motion.div
      className={`relative [transform-style:preserve-3d] ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      {children}
      {glare && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-card"
          style={{ background: shine, opacity: lit }}
        />
      )}
    </motion.div>
  )
}

/* Swings up out of the page as it scrolls into view, then tilts with the mouse.
   side: -1 turns in from the left, 1 from the right, 0 straight up.
   lag delays neighbours in the same row. The outer div is never transformed. */
export function Card3D({ side = 0, lag = 0, tilt = 9, className = '', children }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', `start ${0.74 - lag}`] })
  const p = useSpring(scrollYProgress, smooth)
  const rotateX = useTransform(p, [0, 1], [58, 0])
  const rotateY = useTransform(p, [0, 1], [side * 38, 0])
  const x = useTransform(p, [0, 1], [side * 70, 0])
  const y = useTransform(p, [0, 1], [110, 0])
  const scale = useTransform(p, [0, 1], [0.78, 1])
  const opacity = useTransform(p, [0, 0.75], [0, 1])

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="h-full"
        style={reduce ? undefined : { x, y, rotateX, rotateY, scale, opacity, transformPerspective: 1100 }}
      >
        <Tilt max={tilt} className="h-full">{children}</Tilt>
      </motion.div>
    </div>
  )
}

const faces = [
  'rotateY(0deg)', 'rotateY(90deg)', 'rotateY(180deg)', 'rotateY(-90deg)', 'rotateX(90deg)', 'rotateX(-90deg)',
]

/* A slowly tumbling wireframe cube. Pure CSS, so it stays smooth while scrolling. */
export function Cube({ size = 70, duration = 14, className = '' }) {
  return (
    <div aria-hidden="true" className={`absolute pointer-events-none float-3d ${className}`}
      style={{ width: size, height: size, perspective: 600 }}>
      <div className="cube-3d" style={{ animationDuration: `${duration}s` }}>
        {faces.map((turn) => (
          <span key={turn} className="cube-face" style={{ transform: `${turn} translateZ(${size / 2}px)` }} />
        ))}
      </div>
    </div>
  )
}
