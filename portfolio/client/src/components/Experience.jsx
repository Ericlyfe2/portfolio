import { motion } from 'framer-motion'
import Icon from './Icon'

const jobs = [
  {
    role: 'Head, Academic Board',
    company: 'Computer Science Department, KNUST',
    icon: 'fa-university',
    period: '2025 / 2026',
    location: 'Kumasi, Ghana · On-site',
    type: 'Leadership',
    badge: { label: 'Leadership', cls: 'bg-cyan/10 text-cyan border border-cyan/20' },
    dot: 'bg-cyan',
    bullets: [
      'Led the board’s academic agenda, chaired meetings, and coordinated departmental initiatives.',
      'Represented student academic interests to faculty leadership within the CS department.',
      'Elected liaison (Course Rep, Class of 2026) for 500+ students from Jan 2023 to Sep 2026, presenting course feedback at departmental and academic board meetings.',
    ],
    tags: ['Leadership', 'Academics', 'KNUST'],
  },
  {
    role: 'Software Engineering & Cybersecurity Intern',
    company: 'Volta River Authority · DTI Office',
    icon: 'fa-bolt',
    period: 'Oct – Dec 2025',
    location: 'Accra, Ghana · On-site',
    type: 'Internship',
    badge: { label: 'Internship', cls: 'bg-cyan/10 text-cyan border border-cyan/20' },
    dot: 'bg-purple-lt',
    bullets: [
      'Built and secured applications inside a national critical-infrastructure environment, developing front-end and back-end components in Python, C# .NET and Node.js.',
      'Reduced exposure to security threats through vulnerability assessments, log review and access-control audits across internal systems, and remediated findings.',
      'Improved system and process reliability by supporting incident response, security documentation and network device configuration (routers, switches, firewalls).',
    ],
    tags: ['Python', 'C# / .NET', 'Node.js', 'Cybersecurity', 'Network Admin'],
  },
  {
    role: 'Hardware Technician & Database Analyst Intern',
    company: 'Ghana Revenue Authority',
    icon: 'fa-landmark',
    period: 'Sep – Dec 2024 · 4 mos',
    location: 'Accra, Ghana · On-site',
    type: 'Internship',
    badge: { label: 'Internship', cls: 'bg-cyan/10 text-cyan border border-cyan/20' },
    dot: 'bg-neon',
    bullets: [
      'Returned workstations and peripherals to full service by diagnosing component-level hardware faults and performing repairs, cutting end-user downtime.',
      'Sustained availability of routers, switches, firewalls and servers by monitoring network performance daily and escalating faults before they interrupted operations.',
      'Reduced unauthorised-access risk to taxpayer data by implementing security protocols and reviewing user permissions.',
      'Restored database integrity by diagnosing and resolving data issues in MySQL.',
    ],
    tags: ['Data Analysis', 'IT Support', 'MySQL', 'Networking'],
  },
]

const item = {
  hidden: { opacity: 0, x: -24 },
  visible: (i) => ({ opacity: 1, x: 0, transition: { delay: i * 0.12, duration: 0.5, ease: [0.16, 1, 0.3, 1] } }),
}

function TimelineItem({ job, index }) {
  return (
    <motion.div custom={index} variants={item} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }} className="relative pl-9 pb-11 last:pb-0">
      <span className={`absolute left-[-5px] top-1.5 w-3 h-3 rounded-full border-2 border-bg-2 ${job.dot} shadow-glow-sm`} />

      <motion.div className="glass rounded-card p-7 hover:shadow-glow transition-all duration-200" whileHover={{ x: 5 }}>
        <div className="flex flex-wrap justify-between items-start gap-3 mb-2">
          <span className="text-step-1 font-semibold">{job.role}</span>
          <span className={`px-3 py-1 rounded-pill text-[0.72rem] font-medium border ${job.badge.cls}`}>
            {job.badge.label}
          </span>
        </div>

        <div className="flex items-center gap-2 text-cyan text-[0.9rem] mb-1">
          <Icon name={job.icon} size={15} /> {job.company}
        </div>
        <div className="font-mono text-[0.78rem] text-ink-3 mb-5">
          {job.period} · {job.type} · {job.location}
        </div>

        <ul className="space-y-2 mb-5">
          {job.bullets.map((b, i) => (
            <motion.li
              key={i}
              className="text-ink-2 text-[0.92rem] leading-relaxed flex gap-2"
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.05, duration: 0.3 }}
            >
              <span className="text-cyan mt-0.5 shrink-0">▸</span>
              {b}
            </motion.li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5">
          {job.tags.map((t) => (
            <span key={t} className="px-2 py-0.5 rounded text-[0.75rem] font-mono text-ink-3
              bg-ink/[0.03] border border-ink/[0.07]">
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="relative section-pad bg-bg-2">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-12">
        <p className="eyebrow mb-3">// experience</p>
        <h2 className="text-step-3 md:text-step-4 font-bold mb-4">Work <span className="gradient-text">Experience</span></h2>
        <p className="text-ink-2 max-w-lg leading-relaxed">
          Internships in cybersecurity and data, plus academic leadership at KNUST.
        </p>
      </motion.div>

      <div className="relative pl-4 border-l-2" style={{ borderImage: 'linear-gradient(to bottom, #22d3ee, #7c3aed, transparent) 1' }}>
        {jobs.map((job, i) => (
          <TimelineItem key={`${job.role}-${job.company}`} job={job} index={i} />
        ))}
      </div>
    </section>
  )
}
