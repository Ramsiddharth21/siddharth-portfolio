import { memo, useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import { stats } from '../data/stats'

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState(0)
  const motionValue = useMotionValue(0)
  const spring = useSpring(motionValue, { stiffness: 60, damping: 18, mass: 1 })

  useEffect(() => {
    if (inView) motionValue.set(value)
  }, [inView, value, motionValue])

  useEffect(() => {
    const unsubscribe = spring.on('change', (latest) => {
      setDisplay(Math.round(latest))
    })
    return unsubscribe
  }, [spring])

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  )
}

function StatCard({ stat, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, borderColor: 'rgba(124,108,255,0.4)' }}
      className="rounded-xl2 border border-border bg-surface/60 px-6 py-8 text-center backdrop-blur-xl transition-colors"
    >
      <p className="font-display text-3xl font-semibold sm:text-4xl">
        {stat.value === null ? (
          <span className="text-gradient">{stat.display}</span>
        ) : (
          <Counter value={stat.value} suffix={stat.suffix} />
        )}
      </p>
      <p className="mt-2 font-mono text-xs uppercase tracking-wider text-muted">{stat.label}</p>
    </motion.div>
  )
}

function Stats() {
  return (
    <section aria-label="Highlights" className="relative mx-auto max-w-6xl px-6 pb-8">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((stat, i) => (
          <StatCard key={stat.label} stat={stat} index={i} />
        ))}
      </div>
    </section>
  )
}

export default memo(Stats)
