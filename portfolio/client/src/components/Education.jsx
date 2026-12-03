import { motion } from 'framer-motion'
import Icon from './Icon'

const entries = [
  {
    emoji: '🎓',
    title: "Bachelor's degree — Computer Science",
    institution: 'Kwame Nkrumah University of Science and Technology',
    location: 'Kumasi, Ghana',
    period: 'Sep 2022 – Sep 2026',
    status: 'In Progress',
    tags: ['Computer Science', 'BSc', 'KNUST'],
  },
]

const card = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } }

function EducationCard({ entry }) {
  return (
    <motion.div
      variants={card}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="glass rounded-card p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start md:items-center
        hover:shadow-glow transition-all duration-200"
      whileHover={{ y: -4 }}
    >
      <motion.div
        className="w-20 h-20 shrink-0 rounded-card grid place-items-center text-4xl
          bg-gradient-to-br from-cyan/15 to-purple/15 border border-cyan/15"
        whileHover={{ rotate: [0, -8, 8, -4, 0], transition: { duration: 0.5 } }}
      >
        {entry.emoji}
      </motion.div>

      <div className="flex-1">
        <h3 className="text-step-2 font-semibold mb-2">{entry.title}</h3>

        <div className="flex items-center gap-2 text-cyan text-[0.9rem] mb-1">
          <Icon name="fa-university" size={15} /> {entry.institution}
        </div>
        <div className="flex items-center gap-2 text-ink-2 text-[0.9rem] mb-2">
          <Icon name="fa-map-marker-alt" size={15} className="text-cyan" /> {entry.location}
        </div>

        <div className="font-mono text-[0.78rem] text-ink-3 flex flex-wrap items-center gap-4 mb-4">
          <span className="flex items-center gap-2">
            <Icon name="fa-calendar" size={14} className="text-cyan" /> {entry.period}
          </span>
          {entry.status && (
            <motion.span className="flex items-center gap-1.5 text-neon font-medium" animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 2, repeat: Infinity }}>
              <span className="w-1.5 h-1.5 rounded-full bg-neon" /> {entry.status}
            </motion.span>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {entry.tags.map((t) => (
            <span key={t} className="px-2 py-0.5 rounded text-[0.75rem] font-mono text-ink-3
              bg-ink/[0.03] border border-ink/[0.07] cursor-default transition-colors duration-fast hover:border-cyan/30">
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Education() {
  return (
    <section id="education" className="relative section-pad bg-bg-base">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-12">
        <p className="eyebrow mb-3">// academic background</p>
        <h2 className="text-step-3 md:text-step-4 font-bold mb-4"><span className="gradient-text">Education</span></h2>
        <p className="text-ink-2 max-w-lg leading-relaxed">
          Undergraduate degree in Computer Science at KNUST.
        </p>
      </motion.div>

      <div className="max-w-2xl flex flex-col gap-6">
        {entries.map((entry) => (
          <EducationCard key={entry.institution} entry={entry} />
        ))}
      </div>
    </section>
  )
}
