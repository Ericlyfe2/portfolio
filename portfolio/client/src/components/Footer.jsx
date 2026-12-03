import { motion } from 'framer-motion'
import Icon from './Icon'

const socials = [
  { icon: 'fa-linkedin-in', label: 'LinkedIn', href: 'https://www.linkedin.com/in/eric-asante-abb1052a2/' },
  { icon: 'fa-github', label: 'GitHub', href: 'https://github.com/Ericlyfe2' },
  { icon: 'fa-whatsapp', label: 'WhatsApp', href: 'https://wa.me/233278245061' },
  { icon: 'fa-envelope', label: 'Email', href: 'mailto:ericlyfe2@gmail.com' },
]

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative bg-bg-2 border-t border-line px-6 md:px-gutter py-10
        flex flex-wrap justify-between items-center gap-6"
    >
      <a
        href="#hero"
        onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
        className="font-mono text-lg text-ink hover:text-cyan transition-colors duration-fast"
      >
        eric<span className="text-purple-lt">.dev</span>
      </a>

      <p className="text-ink-3 text-[0.78rem] order-last md:order-none w-full md:w-auto text-center md:text-left">
        © 2026 Eric Asante · Built with React &amp; Tailwind · Made in Ghana 🇬🇭
      </p>

      <ul className="flex gap-3 list-none">
        {socials.map(({ icon, label, href }) => (
          <li key={label}>
            <motion.a
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={label}
              title={label}
              className="grid place-items-center w-10 h-10 rounded-ctl glass text-ink-2
                hover:text-cyan hover:border-cyan/40 transition-colors duration-fast"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.92 }}
            >
              <Icon name={icon} size={17} />
            </motion.a>
          </li>
        ))}
      </ul>
    </motion.footer>
  )
}
