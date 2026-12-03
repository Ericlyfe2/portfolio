import { motion } from 'framer-motion'
import Icon from './Icon'

const activities = [
  {
    tag: { label: 'Certification', cls: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25' },
    tone: 'neon',
    icon: 'fa-certificate',
    date: 'Training program',
    title: 'JOHVIC FIBERTECH SOLUTIONS',
    desc: 'Industry certification through JOHVIC Fibertech Solutions, complementing my cybersecurity and network administration learning path.',
    footer: [
      { icon: 'fa-certificate', label: 'Certified' },
      { icon: 'fa-network-wired', label: 'Fibertech' },
      { icon: 'fa-graduation-cap', label: 'Professional dev.' },
    ],
  },
  {
    tag: { label: 'Achievement & Award', cls: 'bg-neon/10 text-neon border border-neon/30' },
    tone: 'neon',
    icon: 'fa-trophy',
    date: '25 Aug 2024',
    title: 'Best Course Representative',
    desc: 'Recognized at KNUST for outstanding service and leadership as course representative.',
    footer: [
      { icon: 'fa-trophy', label: 'Award' },
      { icon: 'fa-university', label: 'KNUST' },
      { icon: 'fa-star', label: 'Leadership' },
    ],
  },
  {
    tag: { label: 'Project & Research', cls: 'bg-cyan/10 text-cyan border border-cyan/20' },
    tone: 'cyan',
    icon: 'fa-code',
    date: 'Final-year group project · 2025/2026',
    title: 'GlobalBridge — Platform for International Students',
    desc: 'Co-developed an all-in-one platform for international students and immigrants, unifying AI-guided visa support, a verified housing marketplace, scholarship & job matching, mentorship, and a settling-in toolkit into a single role-aware product.',
    bullets: [
      'Real-time messaging over WebSockets and an AI toolkit (document checker, scholarship matcher, country comparison, essay scoring).',
      'Admin moderation console and internationalization across 14 languages with dark-mode support.',
    ],
    footer: [
      { icon: 'fa-plane-departure', label: 'Visa support' },
      { icon: 'fa-comments', label: 'Real-time chat' },
      { icon: 'fa-language', label: '14 languages' },
    ],
    href: 'https://global-bridge-nu.vercel.app',
  },
  {
    tag: { label: 'Venture', cls: 'bg-orange-500/10 text-orange-400 border border-orange-500/25' },
    tone: 'orange',
    icon: 'fa-rocket',
    date: 'Software venture',
    title: 'Noventra Technologies',
    desc: 'Software development venture designing, building and maintaining modern web applications, mobile applications, cloud-based platforms and custom business software for individuals, startups and SMEs.',
    footer: [
      { icon: 'fa-rocket', label: 'Venture' },
      { icon: 'fa-cloud', label: 'Cloud platforms' },
      { icon: 'fa-mobile-screen', label: 'Web & mobile' },
    ],
    href: 'https://noventra-rho.vercel.app',
  },
  {
    tag: { label: 'Project & Research', cls: 'bg-cyan/10 text-cyan border border-cyan/20' },
    tone: 'cyan',
    icon: 'fa-code',
    date: 'Full-stack app',
    title: 'Crescendo — Music Streaming App',
    desc: 'Built a Spotify-inspired streaming platform end to end — responsive front-end UI, back-end services, authentication and dynamic content rendering.',
    footer: [
      { icon: 'fa-node', label: 'Node.js' },
      { icon: 'fa-leaf', label: 'MongoDB' },
      { icon: 'fa-fire', label: 'Firebase' },
    ],
  },
  {
    tag: { label: 'Certification', cls: 'bg-purple-lt/10 text-purple-lt border border-purple/30' },
    tone: 'purple',
    icon: 'fa-certificate',
    date: '2 Aug 2024',
    title: 'Code App Fair Quest 1.0',
    desc: 'Certified by Prof. J.B. Acquah (Head of Department) for participation and achievement in the Code App Fair Quest 1.0.',
    footer: [
      { icon: 'fa-certificate', label: 'Certified' },
      { icon: 'fa-user-tie', label: 'Prof. J.B. Acquah' },
      { icon: 'fa-code', label: 'Code Fair' },
    ],
  },
  {
    tag: { label: 'Leadership', cls: 'bg-blue-500/10 text-blue-400 border border-blue-500/25' },
    tone: 'purple',
    icon: 'fa-bullhorn',
    date: '2024 – 2025',
    title: 'Public Relations Officer, Academic Board',
    desc: 'Managed board communications and publicity, serving as liaison between the Academic Board and the wider student body at KNUST.',
    footer: [
      { icon: 'fa-bullhorn', label: 'Communications' },
      { icon: 'fa-users', label: 'Academic Board' },
      { icon: 'fa-university', label: 'KNUST' },
    ],
  },
  {
    tag: { label: 'Leadership', cls: 'bg-blue-500/10 text-blue-400 border border-blue-500/25' },
    tone: 'purple',
    icon: 'fa-users',
    date: 'Jan 2023 – Sep 2026',
    title: 'Course Representative, Class of 2026',
    desc: 'Elected liaison for 500+ students; presented course feedback to faculty and represented the class at departmental and academic board meetings.',
    footer: [
      { icon: 'fa-users', label: '500+ students' },
      { icon: 'fa-comment-dots', label: 'Course feedback' },
      { icon: 'fa-university', label: 'KNUST' },
    ],
  },
]

const tone = {
  cyan: 'bg-cyan/10 text-cyan',
  purple: 'bg-purple-lt/10 text-purple-lt',
  neon: 'bg-neon/10 text-neon',
  orange: 'bg-orange-400/10 text-orange-400',
}

const card = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] } }),
}

function ActivityCard({ activity, index }) {
  const hasBullets = Array.isArray(activity.bullets)
  return (
    <motion.div
      custom={index}
      variants={card}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-30px' }}
      className="group relative flex flex-col glass rounded-card p-7 overflow-hidden hover:shadow-glow transition-all duration-200"
      whileHover={{ y: -8 }}
    >
      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan to-purple scale-x-0 group-hover:scale-x-100 origin-left transition-transform ease-out" />

      <div className="flex items-center justify-between gap-3 mb-5">
        <span className={`px-3 py-1 rounded-pill text-[0.72rem] font-medium border ${activity.tag.cls}`}>
          {activity.tag.label}
        </span>
        <span className="font-mono text-[0.72rem] text-ink-3 text-right">{activity.date}</span>
      </div>

      <div className={`w-11 h-11 rounded-ctl grid place-items-center mb-4 ${tone[activity.tone]}`}>
        <Icon name={activity.icon} size={20} />
      </div>

      <h4 className="text-step-1 font-semibold mb-2 leading-snug">
        {activity.href ? (
          <a href={activity.href} target="_blank" rel="noreferrer" className="hover:text-cyan transition-colors duration-fast inline-flex items-center gap-1.5">
            {activity.title}
            <Icon name="fa-arrow-up-right-from-square" size={13} className="opacity-60" />
          </a>
        ) : (
          activity.title
        )}
      </h4>

      <p className={`text-ink-2 text-[0.92rem] leading-relaxed ${hasBullets ? 'mb-3' : 'mb-5'}`}>{activity.desc}</p>

      {hasBullets && (
        <ul className="text-ink-2 text-[0.92rem] leading-relaxed space-y-1.5 mb-5 list-none p-0">
          {activity.bullets.map((b) => (
            <li key={b} className="flex gap-2">
              <span className="text-cyan shrink-0">•</span>
              {b}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 border-t border-line">
        {activity.footer.map(({ icon, label }) => (
          <span key={label} className="flex items-center gap-1.5 text-[0.78rem] text-ink-3">
            <Icon name={icon} size={14} className="text-cyan" />
            {label}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Activities() {
  return (
    <section id="activities" className="relative section-pad bg-bg-2 overflow-hidden">
      <div className="absolute inset-0 radial-glow pointer-events-none" aria-hidden="true" />

      <div className="relative">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-12">
          <p className="eyebrow mb-3">// highlights</p>
          <h2 className="text-step-3 md:text-step-4 font-bold mb-4">
            Achievements, <span className="gradient-text">Projects &amp; Certifications</span>
          </h2>
          <p className="text-ink-2 max-w-lg leading-relaxed">
            Certifications, awards, and projects that round out my profile beyond the classroom.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((a, i) => (
            <ActivityCard key={a.title} activity={a} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
