import { useEffect, useState, useRef, useSyncExternalStore } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Icon from './Icon'
import { Cube, Tilt } from './ThreeD'
import sectionTop from '../lib/sectionTop'

const phrases = [
  'Software Engineering & Cybersecurity',
  'Computer Science graduate · KNUST',
  'Full-stack: Python · C#/.NET · Node.js',
  'Networks, firewalls & threat monitoring',
  'MySQL · MongoDB · Cloud & Web3',
]

function useTypewriter() {
  const [text, setText] = useState('')
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = phrases[phraseIdx]
    const speed = deleting ? 42 : 75

    const id = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, charIdx + 1))
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1800)
        } else {
          setCharIdx((c) => c + 1)
        }
      } else {
        setText(current.slice(0, charIdx - 1))
        if (charIdx - 1 === 0) {
          setDeleting(false)
          setPhraseIdx((i) => (i + 1) % phrases.length)
          setCharIdx(0)
        } else {
          setCharIdx((c) => c - 1)
        }
      }
    }, speed)

    return () => clearTimeout(id)
  }, [charIdx, deleting, phraseIdx])

  return text
}

/* True when the hero is side by side. Stacked on small screens, the parallax
   would push the stats and photo away just as they are being read. */
const wideQuery = '(min-width: 1024px)'
function useWide() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(wideQuery)
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    },
    () => window.matchMedia(wideQuery).matches,
  )
}

function StatItem({ target, label, suffix = '' }) {
  return (
    <div className="min-w-[6.5rem]">
      <div className="font-mono text-step-2 font-semibold text-cyan tabular-nums">
        {target}{suffix}
      </div>
      <div className="text-step--1 text-ink-3 mt-0.5">{label}</div>
    </div>
  )
}

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, y: 44, rotateX: -75, transformPerspective: 800 },
  visible: { opacity: 1, y: 0, rotateX: 0, transformPerspective: 800, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
}

function MagneticButton({ children, className, href }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const handleMouse = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setPos({ x: x * 0.18, y: y * 0.18 })
  }

  const handleClick = (e) => {
    e.preventDefault()
    const y = sectionTop(href)
    if (y === null) return
    window.scrollTo({ top: y - 60, behavior: 'smooth' })
  }

  return (
    <motion.a
      ref={ref}
      href={`#${href}`}
      onClick={handleClick}
      className={className}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 180, damping: 14, mass: 0.1 }}
      onMouseMove={handleMouse}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
    >
      {children}
    </motion.a>
  )
}

export default function Hero() {
  const typed = useTypewriter()
  const reduce = useReducedMotion()
  const wide = useWide()
  const k = wide ? 1 : 0
  const ref = useRef(null)
  /* Parallax counts from the hero's own top, since the kiln sits above it. */
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', '700px start'] })
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, 700])
  const textY = useTransform(scrollY, [0, 700], [0, -220 * k])
  const textX = useTransform(scrollY, [0, 700], [0, -160 * k])
  const fade = useTransform(scrollY, [150, 700], [1, 1 - k])
  const photoY = useTransform(scrollY, [0, 700], [0, 160 * k])
  const photoScale = useTransform(scrollY, [0, 700], [1, 1 + 0.3 * k])
  const photoRotate = useTransform(scrollY, [0, 700], [0, 12 * k])
  const textTurn = useTransform(scrollY, [0, 700], [0, 35 * k])
  const photoTurn = useTransform(scrollY, [0, 700], [0, -40 * k])

  return (
    <section ref={ref} id="hero" className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-14 lg:gap-12 overflow-hidden section-pad pt-32 pb-28">
      {/* Static background accents - no animations */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute -top-40 -left-40 w-[70vw] h-[70vw] max-w-[820px] max-h-[820px] rounded-full blur-[110px] opacity-50"
          style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.16), transparent 62%)' }}
        />
        <div
          className="absolute -bottom-52 -right-32 w-[62vw] h-[62vw] max-w-[760px] max-h-[760px] rounded-full blur-[120px] opacity-40"
          style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.18), transparent 62%)' }}
        />
        <div className="absolute inset-0 grid-bg opacity-30"
          style={{ maskImage: 'radial-gradient(80% 60% at 50% 0%, #000, transparent 75%)' }} />
      </div>

      <Cube size={84} duration={16} className="hidden lg:block right-[4%] top-24" />
      <Cube size={46} duration={11} className="hidden lg:block left-[50%] top-28" />

      <motion.div
        className="relative z-10 w-full max-w-2xl"
        style={reduce ? undefined : { x: textX, y: textY, opacity: fade, rotateY: textTurn, transformPerspective: 1200 }}
      >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div
          variants={item}
          className="inline-flex items-center gap-2 h-9 pl-3 pr-4 rounded-pill border border-cyan/25
            bg-cyan/5 text-cyan text-[0.82rem] font-mono mb-7"
        >
          <span className="w-2 h-2 rounded-full bg-neon" />
          Accra, Ghana · Open to opportunities
        </motion.div>

        <motion.h1 variants={item} className="text-step-5 md:text-step-6 font-bold leading-[1.05] mb-5">
          Hi, I&apos;m <span className="gradient-text">Eric Asante</span>
        </motion.h1>

        <motion.div
          variants={item}
          className="font-mono text-cyan text-[0.95rem] md:text-step-0 mb-6 min-h-[1.75rem]"
        >
          {typed}
          <span className="inline-block w-[3px] h-[1.05em] bg-cyan ml-1 align-middle" />
        </motion.div>

        <motion.p variants={item} className="text-ink-2 leading-relaxed max-w-xl mb-9 text-step-0">
          Security-minded full-stack developer. I build and harden applications, from React
          front-ends to Python and .NET services, with experience inside critical environments
          like Ghana&apos;s national power grid.
        </motion.p>

        <motion.div variants={item} className="flex flex-wrap gap-3">
          <MagneticButton
            href="experience"
            className="inline-flex items-center gap-2 h-12 px-6 rounded-ctl font-semibold
              text-bg-base bg-gradient-to-r from-cyan to-cyan-dk hover:shadow-glow-sm
              transition-shadow duration-fast"
          >
            <Icon name="fa-briefcase" size={17} /> View Experience
          </MagneticButton>
          <MagneticButton
            href="contact"
            className="inline-flex items-center gap-2 h-12 px-6 rounded-ctl font-semibold
              border border-cyan/30 text-cyan hover:bg-cyan/10 transition-colors duration-fast"
          >
            <Icon name="fa-paper-plane" size={17} /> Get in Touch
          </MagneticButton>
          <motion.a
            href="https://wa.me/233278245061"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 h-12 px-6 rounded-ctl font-semibold
              border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366]/10 transition-colors duration-fast"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <Icon name="fa-whatsapp" size={17} /> WhatsApp
          </motion.a>
        </motion.div>

        <motion.div
          variants={item}
          className="flex flex-wrap gap-x-10 gap-y-6 mt-14 pt-8 border-t border-line"
        >
          <StatItem target={2} label="Internships" />
          <StatItem target={3} label="Featured builds" />
          <StatItem target={3} label="Languages spoken" />
          <StatItem target={500} suffix="+" label="Students represented" />
        </motion.div>
      </motion.div>
      </motion.div>

      <motion.div
        className="relative z-10 w-full max-w-[20rem] xl:max-w-[25rem] shrink-0 lg:mr-[2vw]"
        style={reduce ? undefined : { y: photoY, scale: photoScale, rotate: photoRotate, rotateY: photoTurn, transformPerspective: 1200 }}
      >
      <motion.figure
        className="relative"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={reduce ? undefined : 'float-3d'}>
        <Tilt max={16}>
        <div className="absolute -inset-3 rounded-[1.75rem] bg-gradient-to-br from-cyan/30 to-purple/30 blur-2xl" aria-hidden="true" />
        <div className="relative glass rounded-card p-2 shadow-card">
          <img
            src="/profile.webp"
            alt="Eric Asante in a graduation gown and kente stole."
            width={682}
            height={1024}
            className="w-full aspect-[4/5] object-cover object-[50%_18%] rounded-ctl"
          />
        </div>
        {/* Sits in front of the photo, so it shifts further as the photo tilts. */}
        <span
          className="absolute left-3 sm:-left-5 bottom-8 rounded-pill px-4 py-2 text-[0.78rem] font-mono font-medium text-ink
            bg-bg-base/90 border border-cyan/50 backdrop-blur shadow-card"
          style={{ transform: 'translateZ(70px)' }}
        >
          KNUST · Computer Science
        </span>
        </Tilt>
        </div>
      </motion.figure>
      </motion.div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-ink-3 text-[0.72rem] font-mono">
        <span>scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-cyan to-transparent" />
      </div>
    </section>
  )
}
