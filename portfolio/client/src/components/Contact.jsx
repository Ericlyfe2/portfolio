import { motion } from 'framer-motion'
import Icon from './Icon'

const links = [
  { icon: 'fa-phone', box: 'bg-neon/10 text-neon', label: 'Phone', sub: '+233 596 651 140', href: 'tel:+233596651140' },
  { icon: 'fa-whatsapp', box: 'bg-[#25D366]/10 text-[#25D366]', label: 'WhatsApp', sub: '+233 278 245 061', href: 'https://wa.me/233278245061' },
  { icon: 'fa-envelope', box: 'bg-cyan/10 text-cyan', label: 'Email', sub: 'ericlyfe2@gmail.com', href: 'mailto:ericlyfe2@gmail.com' },
  { icon: 'fa-linkedin-in', box: 'bg-[rgba(10,102,194,0.2)] text-[#4aa3f0]', label: 'LinkedIn', sub: 'linkedin.com/in/eric-asante-abb1052a2', href: 'https://www.linkedin.com/in/eric-asante-abb1052a2/' },
  { icon: 'fa-github', box: 'bg-white/5 text-white', label: 'GitHub', sub: 'github.com/Ericlyfe2', href: 'https://github.com/Ericlyfe2' },
]

const listItem = {
  hidden: { opacity: 0, x: -16 },
  visible: (i) => ({ opacity: 1, x: 0, transition: { delay: i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] } }),
}

const fieldCls = `w-full bg-ink/[0.02] border border-cyan/15 rounded-ctl px-4 py-3 text-[0.92rem]
  text-ink placeholder:text-ink-3/70 focus:outline-none focus:border-cyan/60 focus:ring-1
  focus:ring-cyan/20 transition-colors duration-fast`

export default function Contact() {
  return (
    <section id="contact" className="relative section-pad bg-bg-base overflow-hidden">
      <div className="absolute inset-0 radial-glow pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" aria-hidden="true"
        style={{ maskImage: 'radial-gradient(70% 60% at 50% 40%, #000, transparent 80%)' }} />

      <div className="relative">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-12">
          <p className="eyebrow mb-3">// get in touch</p>
          <h2 className="text-step-3 md:text-step-4 font-bold">Let&apos;s <span className="gradient-text">Connect</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div initial={{ opacity: 0, x: -32 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
            <h3 className="text-step-2 font-semibold mb-4">Open to Opportunities</h3>
            <p className="text-ink-2 leading-relaxed mb-8">
              Based in Accra, Greater Accra Region, Ghana. Always happy to connect about cybersecurity,
              network administration, data analysis, web development, and Web3.
            </p>

            <div className="flex flex-col gap-3">
              {links.map(({ icon, box, label, sub, href }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  custom={i}
                  variants={listItem}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="group flex items-center gap-4 p-4 glass rounded-ctl hover:border-cyan/35 transition-all duration-200"
                  whileHover={{ x: 5 }}
                >
                  <span className={`w-11 h-11 rounded-ctl grid place-items-center shrink-0 ${box}`}>
                    <Icon name={icon} size={18} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-[0.9rem] font-medium">{label}</span>
                    <span className="block text-[0.78rem] text-ink-3 mt-0.5 truncate font-mono">{sub}</span>
                  </span>
                  <Icon name="fa-arrow-right" size={15} className="text-ink-3 shrink-0 transition-colors duration-fast group-hover:text-cyan" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="glass rounded-card p-8"
          >
            <h3 className="text-step-1 font-semibold mb-6">Send a Message</h3>

            <form action="https://api.staticforms.dev/submit" method="POST" className="space-y-5">
              <input type="hidden" name="accessKey" value="sf_270df540c066ca3aef7eb827" />
              <input type="hidden" name="redirectTo" value="https://portfolio-ten-jade-55.vercel.app/#contact" />

              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Your Name" name="name" placeholder="John Doe" required autoComplete="name" />
                <Field label="Email" name="email" type="email" placeholder="john@example.com" required autoComplete="email" />
              </div>
              <Field label="Subject" name="subject" placeholder="Collaboration opportunity…" />
              <div>
                <label htmlFor="contact-message" className="block text-[0.78rem] text-ink-3 mb-2">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me about your project or opportunity…"
                  rows={5}
                  required
                  className={`${fieldCls} resize-none`}
                />
              </div>

              <motion.button
                type="submit"
                className="w-full h-12 rounded-ctl text-[0.92rem] font-semibold inline-flex items-center justify-center gap-2
                  text-bg-base bg-gradient-to-r from-cyan to-cyan-dk hover:shadow-glow-sm transition-shadow duration-fast"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon name="fa-paper-plane" size={15} /> Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, type = 'text', placeholder, required, autoComplete }) {
  const id = `contact-${name}`
  return (
    <div>
      <label htmlFor={id} className="block text-[0.78rem] text-ink-3 mb-2">{label}</label>
      <input
        id={id}
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        className={fieldCls}
      />
    </div>
  )
}
