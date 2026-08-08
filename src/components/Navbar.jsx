import { useEffect, useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useActiveSection } from '../hooks/useActiveSection'
import MagneticButton from './MagneticButton'

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'research', label: 'Research' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'timeline', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const { scrollY, scrollYProgress } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(LINKS.map((l) => l.id))

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(latest > 20)
    if (latest > prev && latest > 120) setHidden(true)
    else setHidden(false)
  })

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const scrollTo = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.header
      animate={{ y: hidden ? -96 : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 z-50 w-full transition-colors duration-300 ${
        scrolled ? 'bg-bg/70 backdrop-blur-xl border-b border-border' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <button
          onClick={() => scrollTo('home')}
          data-cursor="pointer"
          className="font-display text-lg font-semibold tracking-tight"
        >
          <span className="text-gradient">Siddharth</span>
        </button>

        <ul className="hidden md:flex items-center gap-1 rounded-full border border-border bg-surface/60 px-1.5 py-1.5 backdrop-blur-xl">
          {LINKS.map((link) => (
            <li key={link.id}>
              <button
                data-cursor="pointer"
                onClick={() => scrollTo(link.id)}
                className={`relative rounded-full px-4 py-1.5 text-sm transition-colors ${
                  active === link.id ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-surface2 border border-border"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            </li>
          ))}
        </ul>

        <MagneticButton
          as="button"
          data-cursor="pointer"
          onClick={() => scrollTo('contact')}
          strength={0.25}
          className="hidden md:inline-flex items-center rounded-full bg-grad-primary px-5 py-2 text-sm font-medium text-bg shadow-glow transition-transform hover:scale-105"
        >
          Let's talk
        </MagneticButton>

        <button
          data-cursor="pointer"
          className="md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-grad-primary"
      />

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-border bg-bg/95 backdrop-blur-xl"
        >
          <ul className="flex flex-col px-6 py-4 gap-1">
            {LINKS.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollTo(link.id)}
                  className={`w-full rounded-lg px-3 py-3 text-left text-base ${
                    active === link.id ? 'text-ink bg-surface2' : 'text-muted'
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </motion.header>
  )
}
