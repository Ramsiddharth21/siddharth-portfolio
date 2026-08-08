import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'

const SOCIALS = [
  { icon: Github, href: 'https://github.com/Ramsiddharth21?tab=repositories', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/ram-siddharth-poosarla-469570332/', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:ramsiddharth.poosarla@example.com', label: 'Email' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="font-mono text-xs text-muted">
          © {year} Poosarla Ram Siddharth. Made with React.
        </p>

        <div className="flex items-center gap-4">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              data-cursor="pointer"
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={s.label}
              className="text-muted transition-colors hover:text-ink"
            >
              <s.icon size={17} />
            </a>
          ))}
        </div>

        <motion.button
          data-cursor="pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ y: -2 }}
          aria-label="Back to top"
          className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 font-mono text-xs text-muted hover:text-ink"
        >
          <ArrowUp size={13} />
          Back to top
        </motion.button>
      </div>
    </footer>
  )
}
