import { motion } from 'framer-motion'
import { timeline } from '../data/timeline'

export default function Timeline() {
  return (
    <section id="timeline" className="relative mx-auto max-w-4xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14 max-w-xl"
      >
        <p className="eyebrow mb-3">// journey</p>
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          How I got here
        </h2>
      </motion.div>

      <div className="relative pl-8">
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'top' }}
          className="absolute left-[7px] top-1 h-full w-[2px] bg-gradient-to-b from-violet via-cyan to-transparent"
        />

        <div className="space-y-12">
          {timeline.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="relative"
            >
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ type: 'spring', stiffness: 350, damping: 18, delay: i * 0.05 + 0.15 }}
                className="absolute -left-8 top-1 h-3.5 w-3.5 rounded-full border-2 border-cyan bg-bg shadow-[0_0_12px_rgba(69,216,255,0.5)]"
              />
              <p className="font-mono text-xs text-cyan">{item.year}</p>
              <h3 className="mt-1 font-display text-lg font-semibold">{item.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
