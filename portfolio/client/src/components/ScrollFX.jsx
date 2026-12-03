import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Cube } from './ThreeD'
import { smooth } from '../lib/motion'

/* Thick gradient bar showing how far down the page you are. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, smooth)
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-1.5 origin-left bg-gradient-to-r from-cyan via-purple-lt to-neon shadow-glow-sm"
      style={{ scaleX }}
    />
  )
}

/* Swings a whole section in like a 3D panel as it scrolls into view, and reverses
   on the way back. Only transform and opacity change, which keeps it smooth.
   The outer div is never transformed, so it gives navigation a stable position
   (see lib/sectionTop.js). */
export function ScrollScene({ from = 'left', children }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.3'] })
  const p = useSpring(scrollYProgress, smooth)
  const side = from === 'left' ? -1 : 1

  const x = useTransform(p, [0, 1], [`${side * 14}%`, '0%'])
  const y = useTransform(p, [0, 1], [140, 0])
  const scale = useTransform(p, [0, 1], [0.82, 1])
  const rotateX = useTransform(p, [0, 1], [-24, 0])
  const rotateY = useTransform(p, [0, 1], [side * -26, 0])
  const rotate = useTransform(p, [0, 1], [side * 4, 0])
  const opacity = useTransform(p, [0, 0.7], [0, 1])

  return (
    <div ref={ref} data-scene className="overflow-x-clip">
      {reduce ? (
        children
      ) : (
        <motion.div
          style={{
            x, y, scale, rotateX, rotateY, rotate, opacity,
            transformPerspective: 1400, transformOrigin: '50% 35vh',
          }}
        >
          {children}
        </motion.div>
      )}
    </div>
  )
}

/* Two rows of oversized words that slide in opposite directions while the whole
   band rolls over in 3D. */
export function ScrollBand({ top, bottom }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const p = useSpring(scrollYProgress, smooth)
  const left = useTransform(p, [0, 1], ['0%', '-45%'])
  const right = useTransform(p, [0, 1], ['-45%', '0%'])
  const rotateX = useTransform(p, [0, 0.5, 1], [55, 0, -55])
  const rotate = useTransform(p, [0, 1], [-5, 5])
  const scale = useTransform(p, [0, 0.5, 1], [0.85, 1.08, 0.85])

  const row = (words) => Array(4).fill(words.join('  ✦  ')).join('  ✦  ')
  const rowCls = 'w-max whitespace-pre text-[clamp(3.5rem,11vw,10rem)] font-bold uppercase leading-[1.05] will-change-transform'

  return (
    <div ref={ref} aria-hidden="true" className="relative overflow-hidden py-20 md:py-32 select-none">
      <motion.div style={reduce ? undefined : { rotateX, rotate, scale, transformPerspective: 900 }}>
        <motion.div style={reduce ? undefined : { x: left }} className={`${rowCls} gradient-text`}>
          {row(top)}
        </motion.div>
        <motion.div
          style={{ x: reduce ? 0 : right, WebkitTextStroke: '2px rgb(var(--cyan) / 0.7)' }}
          className={`${rowCls} text-transparent`}
        >
          {row(bottom)}
        </motion.div>
      </motion.div>
      <Cube size={64} duration={13} className="left-[8%] top-3 md:top-8" />
      <Cube size={42} duration={9} className="right-[12%] bottom-3 md:bottom-8" />
    </div>
  )
}
