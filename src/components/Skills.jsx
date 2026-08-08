import { motion } from 'framer-motion'
import { skillGroups } from '../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14 max-w-xl"
      >
        <p className="eyebrow mb-3">// stack</p>
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Tools I reach for
        </h2>
      </motion.div>

      <div className="space-y-10">
        {skillGroups.map((group, gi) => (
          <div key={group.label}>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-muted">
              {group.label}
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {group.items.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: (gi * 4 + i) * 0.03 }}
                  whileHover={{
                    y: -4,
                    scale: 1.02,
                    borderColor: 'rgba(124,108,255,0.5)',
                    boxShadow: '0 0 30px rgba(124,108,255,0.18)',
                  }}
                  className="rounded-xl border border-border bg-surface/60 p-4 backdrop-blur-xl transition-colors"
                >
                  <p className="font-display text-sm font-medium">{skill.name}</p>
                  <p className="mt-1 font-mono text-[11px] text-muted">{skill.level}</p>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
