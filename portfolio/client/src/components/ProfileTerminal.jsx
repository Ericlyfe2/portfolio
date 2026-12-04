import { motion, useReducedMotion } from 'framer-motion'
import Icon from './Icon'
import sectionTop from '../lib/sectionTop'

const session = [
  {
    cmd: 'whoami',
    out: [['Eric Asante', 'security-minded full-stack developer, Accra']],
  },
  {
    cmd: 'cat journey.log',
    out: [
      ['2022 – 2026', 'BSc Computer Science, KNUST'],
      ['2024', 'Intern, Ghana Revenue Authority'],
      ['2025', 'Intern, Volta River Authority (DTI Office)'],
      ['2025 / 26', 'Head of the CS Academic Board'],
    ],
  },
  {
    cmd: 'ls ~/builds',
    out: [['GlobalBridge', 'Noventra Technologies', 'Crescendo']],
    chips: true,
  },
  {
    cmd: './proud-of.sh',
    out: [
      ['500+', 'students represented as Course Rep'],
      ['Award', 'Best Course Representative, 2024'],
    ],
  },
  {
    cmd: 'echo $LANGUAGES',
    out: [['English · French · Twi']],
  },
]

const TYPE = 0.045   // seconds per typed character
const LINE = 0.12    // seconds between output lines

/* Start time of each command, so they play one after another. */
const starts = session.reduce((acc, { cmd, out }) => {
  const last = acc[acc.length - 1]
  acc.push(last + cmd.length * TYPE + out.length * LINE + 0.3)
  return acc
}, [0.3])

const char = {
  hidden: { opacity: 0 },
  show: (at) => ({ opacity: 1, transition: { delay: at, duration: 0.01 } }),
}
const line = {
  hidden: { opacity: 0, x: -14 },
  show: (at) => ({ opacity: 1, x: 0, transition: { delay: at, duration: 0.45, ease: [0.16, 1, 0.3, 1] } }),
}

function Block({ cmd, out, chips, at }) {
  const typed = at + cmd.length * TYPE
  return (
    <div>
      <p className="flex gap-2">
        <span className="text-neon" aria-hidden="true">$</span>
        <span className="sr-only">{cmd}</span>
        <span className="text-ink whitespace-pre" aria-hidden="true">
          {[...cmd].map((c, i) => (
            <motion.span key={i} variants={char} custom={at + i * TYPE}>{c}</motion.span>
          ))}
        </span>
      </p>
      <div className="mt-1 pl-4 space-y-0.5">
        {out.map((row, i) => (
          <motion.div key={row[0]} variants={line} custom={typed + i * LINE} className={`flex gap-x-3 gap-y-1.5 ${chips ? 'flex-wrap' : ''}`}>
            {chips ? (
              row.map((name) => (
                <span key={name} className="px-2 py-0.5 rounded border border-cyan/30 bg-cyan/5 text-cyan">{name}</span>
              ))
            ) : row.length === 2 ? (
              <>
                <span className="text-cyan shrink-0">{row[0]}</span>
                <span className="text-ink-2 min-w-0">{row[1]}</span>
              </>
            ) : (
              <span className="text-ink-2">{row[0]}</span>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/* A terminal that types out who I am when it scrolls into view. */
export default function ProfileTerminal() {
  const reduce = useReducedMotion()

  const contact = () => {
    const y = sectionTop('contact')
    if (y !== null) window.scrollTo({ top: y - 60, behavior: 'smooth' })
  }

  return (
    <motion.div
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
      className="glass rounded-card overflow-hidden border border-cyan/20 shadow-card text-left"
    >
      <div className="flex items-center gap-2 px-4 h-11 border-b border-line bg-ink/[0.03]">
        <span className="w-3 h-3 rounded-full bg-red-400" />
        <span className="w-3 h-3 rounded-full bg-orange-400" />
        <span className="w-3 h-3 rounded-full bg-neon" />
        <span className="ml-2 font-mono text-[0.75rem] text-ink-3">eric@accra: ~</span>
      </div>

      <div className="p-5 sm:p-6 space-y-4 font-mono text-[0.8rem] leading-relaxed">
        {session.map((block, i) => (
          <Block key={block.cmd} {...block} at={starts[i]} />
        ))}

        <motion.div variants={line} custom={starts[session.length]} className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-line">
          <p className="flex items-center gap-2 text-neon">
            <span className="w-2 h-2 rounded-full bg-neon animate-pulse" />
            Open to opportunities
          </p>
          <button
            type="button"
            onClick={contact}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-ctl font-semibold text-bg-base
              bg-gradient-to-r from-cyan to-cyan-dk hover:shadow-glow-sm transition-shadow duration-fast"
          >
            <Icon name="fa-paper-plane" size={14} /> Contact me
          </button>
        </motion.div>
      </div>
    </motion.div>
  )
}
