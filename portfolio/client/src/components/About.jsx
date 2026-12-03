import { motion } from 'framer-motion'
import ProfileCard from './ProfileCard'

const chips = [
  'Bash', 'Cybersecurity', 'Internet Security', 'Python', 'C#', '.NET',
  'JavaScript', 'Node.js', 'MySQL', 'MongoDB', 'Firebase', 'Web3',
  'Data Analysis', 'Network Admin',
]

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }
const item = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
}

export default function About() {
  return (
    <section id="about" className="relative section-pad bg-bg-2">
      <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-[340px] w-full">
            <ProfileCard
              name="Eric Asante"
              title="Software Engineering & Cybersecurity Intern"
              handle="Ericlyfe2"
              status="Open to opportunities"
              contactText="Contact Me"
              avatarUrl="/profile.webp"
              showUserInfo={true}
              enableTilt={false}
              behindGlowEnabled={false}
              onContactClick={() => {
                const el = document.getElementById('contact')
                if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 60, behavior: 'smooth' })
              }}
            />
          </div>
        </motion.div>

        <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
          <motion.p variants={item} className="eyebrow mb-3">// about me</motion.p>
          <motion.h2 variants={item} className="text-step-3 md:text-step-4 font-bold mb-3">
            <span className="gradient-text">Eric Asante</span>
          </motion.h2>

          <motion.p variants={item} className="text-ink-2 text-[0.92rem] leading-relaxed mb-6 border-l-2 border-cyan/40 pl-4">
            Software Engineering &amp; Cybersecurity Intern @ Volta River Authority · Final-year BSc
            Computer Science @ KNUST · Full-stack developer in Python, C#/.NET, Node.js, MySQL &amp; MongoDB
            <span className="block text-ink-3 mt-1">Accra, Greater Accra Region, Ghana</span>
          </motion.p>

          <motion.h3 variants={item} className="text-step-1 font-semibold text-ink mb-2">Summary</motion.h3>
          <motion.p variants={item} className="text-ink-2 leading-relaxed mb-4">
            I build and secure applications inside a national critical-infrastructure environment at
            the Volta River Authority (DTI Office), and previously administered networks, servers and
            firewalls at the Ghana Revenue Authority.
          </motion.p>
          <motion.p variants={item} className="text-ink-2 leading-relaxed mb-6">
            I work across the stack in Python, C#/.NET and Node.js, with working knowledge of cloud
            platforms, network infrastructure and information security — and I lead: elected by 500+
            students and now heading my department&apos;s Academic Board.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-2">
            {chips.map((chip) => (
              <motion.span
                key={chip}
                className="px-3 py-1 rounded-pill text-[0.78rem] font-mono text-cyan
                  bg-cyan/5 border border-cyan/15 cursor-default
                  transition-colors duration-fast hover:bg-cyan/10"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.97 }}
              >
                {chip}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
