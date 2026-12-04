import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import Icon from './Icon'
import ThemeToggle from './ThemeToggle'
import MenuBackdrop from './MenuBackdrop'
import sectionTop from '../lib/sectionTop'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Highlights', href: '#activities' },
]

const NAV_H = 72

const menuLinks = [...links, { label: 'Contact', href: '#contact' }]
const reveal = {
  hidden: { clipPath: 'circle(0% at 92% 0%)' },
  show: { clipPath: 'circle(160% at 92% 0%)', transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.07, delayChildren: 0.1 } },
  gone: { clipPath: 'circle(0% at 92% 0%)', transition: { duration: 0.35, ease: 'easeIn' } },
}
const flip = {
  hidden: { opacity: 0, x: -90, rotateY: -80 },
  show: { opacity: 1, x: 0, rotateY: 0, transition: { type: 'spring', stiffness: 110, damping: 14 } },
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const sections = ['about', 'skills', 'experience', 'education', 'gallery', 'activities', 'contact']
      for (const id of [...sections].reverse()) {
        const sectionY = sectionTop(id)
        if (sectionY !== null && window.scrollY >= sectionY - NAV_H - 40) { setActive(id); break }
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    const sectionY = sectionTop(id)
    if (sectionY === null) return
    window.scrollTo({ top: sectionY - NAV_H + 1, behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b border-line
        ${menuOpen ? 'bg-bg-base' : scrolled ? 'bg-bg-base/85 backdrop-blur-xl shadow-card' : 'bg-transparent'}`}
    >
      <nav
        className="flex items-center justify-between px-6 md:px-gutter transition-all duration-200"
        style={{ height: scrolled ? 60 : NAV_H }}
        aria-label="Primary"
      >
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
          className="font-mono text-lg text-ink hover:text-cyan transition-colors duration-fast"
        >
          eric<span className="text-purple-lt">.dev</span>
        </a>

        <ul className="hidden md:flex items-center gap-7 list-none">
          {links.map(({ label, href }, i) => {
            const id = href.slice(1)
            const isActive = active === id
            return (
              <motion.li
                key={id}
                initial={{ y: -14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.05 * i, duration: 0.4 }}
              >
                <button
                  onClick={() => scrollTo(id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative text-[0.9rem] font-medium transition-colors duration-fast py-1
                    ${isActive ? 'text-cyan' : 'text-ink-2 hover:text-ink'}`}
                >
                  {label}
                  <span
                    className="absolute -bottom-0.5 left-0 h-0.5 bg-cyan transition-all ease-out"
                    style={{ width: isActive ? '100%' : '0%' }}
                  />
                </button>
              </motion.li>
            )
          })}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => scrollTo('contact')}
            className="inline-flex items-center gap-2 h-11 px-5 rounded-ctl text-sm font-semibold
              text-bg-base bg-gradient-to-r from-cyan to-cyan-dk hover:shadow-glow-sm
              transition-all duration-fast active:scale-95"
          >
            <Icon name="fa-paper-plane" size={15} /> Contact
          </button>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="grid place-items-center w-11 h-11 -mr-2 rounded-ctl text-ink-2
              hover:text-cyan hover:bg-ink/5 transition-colors duration-fast"
          >
            <Icon name={menuOpen ? 'fa-times' : 'fa-bars'} size={22} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            variants={reveal}
            initial={reduce ? false : 'hidden'}
            animate="show"
            exit="gone"
            className="md:hidden absolute top-full inset-x-0 bg-bg-base border-t border-line"
            style={{ height: `calc(100dvh - ${scrolled ? 60 : NAV_H}px)` }}
          >
            <MenuBackdrop />
            <ul className="relative h-full overflow-y-auto overscroll-contain py-4 list-none">
              {menuLinks.map(({ label, href }, i) => {
                const id = href.slice(1)
                return (
                  <motion.li key={id} variants={flip} style={{ transformPerspective: 700, originX: 0 }}>
                    <button
                      onClick={() => scrollTo(id)}
                      aria-current={active === id ? 'true' : undefined}
                      className={`group w-full flex items-baseline gap-4 text-left px-6 py-3 text-2xl font-semibold
                        active:bg-cyan/10 hover:text-cyan transition-colors duration-fast
                        ${active === id ? 'text-cyan' : 'text-ink'}`}
                    >
                      <span aria-hidden="true" className="font-mono text-[0.75rem] text-cyan">0{i + 1}</span>
                      <span className="group-hover:translate-x-2 transition-transform duration-fast">{label}</span>
                    </button>
                  </motion.li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
