import { motion } from 'framer-motion'
import TrueFocus from './TrueFocus'
import Icon from './Icon'

const topSkills = ['Bash', 'Internet Security', 'Cybersecurity']

const skills = [
  {
    icon: 'fa-shield-halved',
    tone: 'cyan',
    title: 'Cybersecurity & Network Administration',
    desc: 'Threat monitoring, security protocols, incident support, and reliable network operations.',
    tags: ['Cybersecurity', 'Internet Security', 'Bash', 'Firewalls', 'Routers & switches'],
  },
  {
    icon: 'fa-chart-bar',
    tone: 'purple',
    title: 'Data Analysis & Databases',
    desc: 'Working with data integrity, diagnostics, and practical analytics in IT environments.',
    tags: ['Data Analysis', 'SQL', 'MySQL', 'MongoDB', 'Troubleshooting'],
  },
  {
    icon: 'fa-code',
    tone: 'neon',
    title: 'Web & Development',
    desc: 'Full-stack web development and application building with Python, C#, JavaScript, and modern tooling.',
    tags: ['Python', 'C#', 'JavaScript', 'HTML', 'CSS', 'Web development'],
  },
  {
    icon: 'fa-layer-group',
    tone: 'orange',
    title: 'Frameworks & Platforms',
    desc: 'Building on modern frameworks and platforms, with working knowledge of cloud computing and Web3 fundamentals.',
    tags: ['.NET', 'Node.js', 'Firebase', 'Web3 / Blockchain', 'Cloud'],
  },
]

const languages = ['English', 'French', 'Twi']

const tone = {
  cyan:   { box: 'bg-cyan/10 text-cyan',    bar: 'from-cyan to-cyan-dk' },
  purple: { box: 'bg-purple-lt/10 text-purple-lt', bar: 'from-purple-lt to-purple' },
  neon:   { box: 'bg-neon/10 text-neon',    bar: 'from-neon to-emerald-600' },
  orange: { box: 'bg-orange-400/10 text-orange-400', bar: 'from-orange-400 to-orange-600' },
}

const card = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  }),
}

const section = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }

function SkillCard({ skill, index }) {
  const t = tone[skill.tone]
  return (
    <motion.div
      custom={index}
      variants={card}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      className="group relative glass rounded-card p-7 overflow-hidden
        hover:shadow-glow hover:-translate-y-1 transition-all duration-200"
    >
      <span
        className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${t.bar}
          scale-x-0 group-hover:scale-x-100 origin-left transition-transform ease-out`}
      />
      <div className={`w-11 h-11 rounded-ctl grid place-items-center mb-4 ${t.box}`}>
        <Icon name={skill.icon} size={20} />
      </div>
      <h4 className="text-step-1 font-semibold mb-2">{skill.title}</h4>
      <p className="text-ink-2 text-[0.92rem] leading-relaxed mb-4">{skill.desc}</p>
      <div className="flex flex-wrap gap-1.5">
        {skill.tags.map((t2) => (
          <span key={t2} className="px-2 py-0.5 rounded text-[0.75rem] font-mono text-ink-3
            bg-ink/[0.03] border border-ink/[0.07]">
            {t2}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative section-pad bg-bg-base">
      <motion.div variants={section} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
        <p className="eyebrow mb-3">// expertise</p>
        <h2 className="text-step-3 md:text-step-4 font-bold mb-4">
          <TrueFocus
            sentence="Technical Skills"
            manualMode={false}
            blurAmount={4}
            borderColor="#22d3ee"
            glowColor="rgba(34, 211, 238, 0.5)"
            animationDuration={0.6}
            pauseBetweenAnimations={1.2}
          />
        </h2>
        <p className="text-ink-2 max-w-lg leading-relaxed">
          Cybersecurity, networking, data, development, and Web3 — aligned with my work at VRA, GRA, and KNUST.
        </p>
      </motion.div>

      <motion.div variants={section} initial="hidden" whileInView="visible" viewport={{ once: true }} className="glass rounded-card p-7 mb-8">
        <p className="eyebrow mb-3">// top skills</p>
        <div className="flex flex-wrap gap-2">
          {topSkills.map((s, i) => (
            <motion.span
              key={s}
              className="px-4 py-2 rounded-pill text-[0.88rem] font-semibold font-mono text-cyan
                bg-cyan/8 border border-cyan/25 cursor-default transition-colors duration-fast hover:bg-cyan/15"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, type: 'spring', stiffness: 260, damping: 18 }}
              whileHover={{ scale: 1.06 }}
            >
              {s}
            </motion.span>
          ))}
        </div>
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-6 mb-10">
        {skills.map((skill, i) => (
          <SkillCard key={skill.title} skill={skill} index={i} />
        ))}
      </div>

      <motion.div variants={section} initial="hidden" whileInView="visible" viewport={{ once: true }} className="glass rounded-card p-7">
        <p className="eyebrow mb-3">// languages</p>
        <div className="flex flex-wrap gap-2">
          {languages.map((lang, i) => (
            <motion.span
              key={lang}
              className="px-3 py-1.5 rounded-pill text-[0.85rem] font-mono text-ink-2
                bg-ink/[0.03] border border-cyan/15 cursor-default transition-colors duration-fast hover:border-cyan/40"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
            >
              {lang}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
