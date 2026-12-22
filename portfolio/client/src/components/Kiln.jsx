import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import sectionTop from '../lib/sectionTop'
import { smooth } from '../lib/motion'

const pots = [
  { name: 'GlobalBridge', note: 'Platform for international students', href: 'https://global-bridge-nu.vercel.app' },
  { name: 'Noventra Technologies', note: 'Software venture', href: 'https://noventra-rho.vercel.app' },
  { name: 'Crescendo', note: 'Music streaming app' },
]

/* Fixed positions, so the embers do not jump around between renders. */
const embers = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 41 + 7) % 100}%`,
  size: 2 + (i % 4) * 2,
  duration: 3 + (i % 5) * 1.1,
  delay: -((i * 0.71) % 6),
}))

/* The firebox opening, in the drawing's 400 x 400 space. */
const MOUTH = 'M128 360 V272 a72 72 0 0 1 144 0 V360 Z'

function KilnArt() {
  return (
    <svg viewBox="0 0 400 400" className="w-full h-full" aria-hidden="true">
      <defs>
        <pattern id="kiln-brick" width="40" height="36" patternUnits="userSpaceOnUse">
          <rect width="40" height="36" fill="#6b2a18" />
          <g fill="#a4472a">
            <rect x="1" y="1" width="38" height="16" rx="2" />
            <rect x="-19" y="19" width="38" height="16" rx="2" />
            <rect x="21" y="19" width="38" height="16" rx="2" />
          </g>
        </pattern>
        <radialGradient id="kiln-fire" cx="50%" cy="85%" r="80%">
          <stop offset="0" stopColor="#fff4c2" />
          <stop offset="0.3" stopColor="#ffb224" />
          <stop offset="0.65" stopColor="#e0480f" />
          <stop offset="1" stopColor="#2a0a04" />
        </radialGradient>
        <linearGradient id="kiln-shade" x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.45" />
          <stop offset="0.35" stopColor="#000" stopOpacity="0" />
          <stop offset="0.7" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.5" />
        </linearGradient>
      </defs>
      {/* chimney, then the dome over it */}
      <rect x="174" y="18" width="52" height="90" fill="url(#kiln-brick)" />
      <rect x="166" y="12" width="68" height="14" rx="3" fill="#5a2415" />
      <path d="M40 368 V230 C40 130 112 74 200 74 s160 56 160 156 V368 Z" fill="url(#kiln-brick)" />
      <path d="M40 368 V230 C40 130 112 74 200 74 s160 56 160 156 V368 Z" fill="url(#kiln-shade)" />
      {/* arch stones around the mouth */}
      <path d={MOUTH} fill="none" stroke="#d9a066" strokeWidth="26" strokeDasharray="30 3" />
      <path d={MOUTH} fill="url(#kiln-fire)" />
      <rect x="20" y="364" width="360" height="22" rx="3" fill="#4a3f3a" />
    </svg>
  )
}

function Pot({ name, note, href }) {
  const body = (
    <>
      <svg viewBox="0 0 80 96" className="w-14 sm:w-24 shrink-0 drop-shadow-[0_0_18px_rgba(255,178,36,0.8)]" aria-hidden="true">
        <path d="M27 6 h26 v8 c-4 2-4 10 0 14 14 8 19 20 19 31 0 17-10 27-16 33 H24 C18 86 8 76 8 59 c0-11 5-23 19-31 4-4 4-12 0-14 Z" fill="#2a0a04" stroke="#ffd36b" strokeWidth="2.5" />
      </svg>
      <span className="sm:text-center">
        <span className="block text-base sm:text-step-1 font-semibold">{name}</span>
        <span className="block text-[0.85rem] text-orange-100/80">{note}</span>
      </span>
    </>
  )
  const cls = 'flex sm:flex-col items-center gap-4 text-left'
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={`${cls} hover:text-amber-200 transition-colors duration-fast`}>{body}</a>
  ) : (
    <div className={cls}>{body}</div>
  )
}

/* Opening scene: scrolling carries the visitor through the mouth of a kiln to
   what is being fired inside. Skipped entirely for reduced motion. */
function KilnScene() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, smooth)

  const scale = useTransform(p, [0, 0.6], [1, 14])
  /* Brings the mouth (68% down the drawing) to the middle of the screen. */
  const y = useTransform(p, [0, 0.35], ['0%', '-18%'])
  const titleOpacity = useTransform(p, [0, 0.14], [1, 0])
  const inside = useTransform(p, [0.42, 0.58], [0, 1])
  const insideVisibility = useTransform(inside, (v) => (v > 0.01 ? 'visible' : 'hidden'))
  const potsY = useTransform(p, [0.55, 0.78], [80, 0])
  const potsOpacity = useTransform(p, [0.55, 0.75], [0, 1])

  const skip = () => window.scrollTo({ top: sectionTop('hero'), behavior: 'smooth' })

  return (
    <section ref={ref} aria-label="Into the kiln" className="relative z-10 h-[320vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div style={{ opacity: titleOpacity }} className="absolute inset-x-0 top-24 text-center px-6">
          <p className="text-step-3 md:text-step-5 font-bold">Eric Asante</p>
          <p className="text-ink-2 mt-1">Scroll to step into the kiln</p>
        </motion.div>

        <div className="absolute inset-0 grid place-items-center pt-24">
          <motion.div
            style={{ scale, y, originX: 0.5, originY: 0.79, width: 'min(92vw, 62svh)' }}
            className="aspect-square"
          >
            <KilnArt />
          </motion.div>
        </div>

        <motion.div
          style={{ opacity: inside, visibility: insideVisibility }}
          className="absolute inset-0 flex flex-col items-center justify-center gap-10 px-6 text-orange-50 kiln-inside"
        >
          {embers.map((e, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="kiln-ember"
              style={{ left: e.left, width: e.size, height: e.size, animationDuration: `${e.duration}s`, animationDelay: `${e.delay}s` }}
            />
          ))}
          <motion.div style={{ y: potsY, opacity: potsOpacity }} className="relative flex flex-col items-center gap-10">
            <h2 className="text-step-3 md:text-step-4 font-bold text-center">What&apos;s in the fire</h2>
            <ul className="grid sm:grid-cols-3 gap-6 sm:gap-14 list-none">
              {pots.map((pot) => <li key={pot.name}><Pot {...pot} /></li>)}
            </ul>
          </motion.div>
        </motion.div>

        <motion.button
          type="button"
          onClick={skip}
          style={{ opacity: titleOpacity }}
          className="absolute bottom-5 right-5 h-11 px-4 rounded-ctl border border-line bg-bg-base/80 text-sm text-ink-2 hover:text-cyan"
        >
          Skip intro
        </motion.button>
      </div>
    </section>
  )
}

export default function Kiln() {
  return useReducedMotion() ? null : <KilnScene />
}
