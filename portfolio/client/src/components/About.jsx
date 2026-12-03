import { motion } from 'framer-motion'
import ProfileCard from './ProfileCard'
import { Card3D } from './ThreeD'
import sectionTop from '../lib/sectionTop'

const chips = [
  'Bash', 'Cybersecurity', 'Internet Security', 'Python', 'C#', '.NET',
  'JavaScript', 'Node.js', 'MySQL', 'MongoDB', 'Firebase', 'Web3',
  'Data Analysis', 'Network Admin',
]

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }
const item = {
  hidden: { opacity: 0, x: -40, rotateY: -45, transformPerspective: 800 },
  visible: { opacity: 1, x: 0, rotateY: 0, transformPerspective: 800, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
}

export default function About() {
  return (
    <section id="about" className="relative section-pad bg-bg-2">
      <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="flex justify-center">
          <Card3D side={-1} tilt={14} className="max-w-[340px] w-full">
            <ProfileCard
              name="Eric Asante"
              title="Software Engineering & Cybersecurity"
              handle="Ericlyfe2"
              status="Open to opportunities"
              contactText="Contact Me"
              avatarUrl="/profile.webp"
              showUserInfo={true}
              enableTilt={false}
              behindGlowEnabled={false}
              onContactClick={() => {
                const y = sectionTop('contact')
                if (y !== null) window.scrollTo({ top: y - 60, behavior: 'smooth' })
              }}
            />
          </Card3D>
        </div>

        <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
          <motion.p variants={item} className="eyebrow mb-3">// about me</motion.p>
          <motion.h2 variants={item} className="text-step-3 md:text-step-4 font-bold mb-3">
            <span className="gradient-text">Eric Asante</span>
          </motion.h2>

          <motion.p variants={item} className="text-ink-2 text-[0.92rem] leading-relaxed mb-6 border-l-2 border-cyan/40 pl-4">
            Software Engineering &amp; Cybersecurity · BSc Computer Science graduate,
            KNUST · Full-stack developer in Python, C#/.NET, Node.js, MySQL &amp; MongoDB
            <span className="block text-ink-3 mt-1">Accra, Greater Accra Region, Ghana</span>
          </motion.p>

          <motion.h3 variants={item} className="text-step-1 font-semibold text-ink mb-2">Summary</motion.h3>
          <motion.p variants={item} className="text-ink-2 leading-relaxed mb-4">
            I built and secured applications inside a national critical-infrastructure environment at
            the Volta River Authority (DTI Office), and before that administered networks, servers and
            firewalls at the Ghana Revenue Authority.
          </motion.p>
          <motion.p variants={item} className="text-ink-2 leading-relaxed mb-6">
            I work across the stack in Python, C#/.NET and Node.js, with working knowledge of cloud
            platforms, network infrastructure and information security — and I lead: elected by 500+
            students and later heading my department&apos;s Academic Board.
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
