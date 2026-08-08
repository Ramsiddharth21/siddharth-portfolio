import { motion } from 'framer-motion'
import { FlaskConical, FileText, Download } from 'lucide-react'
import { research } from '../data/research'

export default function Research() {
  return (
    <section id="research" className="relative mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14 max-w-xl"
      >
        <p className="eyebrow mb-3">// research</p>
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Research
        </h2>
        <p className="mt-3 text-muted">
          Published and presented work exploring adaptive, self-correcting software systems.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-xl2 border border-border bg-surface/60 p-8 backdrop-blur-xl sm:p-10"
      >
        <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-violet/15 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-cyan/10 blur-[110px]" />

        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet/40 bg-violet/10 px-3 py-1">
            <FlaskConical size={14} className="text-violet-soft" />
            <span className="font-mono text-[11px] tracking-wide text-violet-soft">
              Research Paper
            </span>
          </div>

          <h3 className="mt-5 max-w-3xl font-display text-2xl font-semibold leading-tight sm:text-3xl">
            {research.title}
          </h3>

          <p className="mt-2 font-mono text-xs text-muted">
            {research.venue} · {research.organizer} · {research.date}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {research.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-surface2 px-3 py-1 font-mono text-[11px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            <div>
              <h4 className="eyebrow mb-2">// abstract</h4>
              <p className="text-sm text-muted">{research.abstract}</p>
            </div>
            <div>
              <h4 className="eyebrow mb-2">// contribution</h4>
              <p className="text-sm text-muted">{research.contribution}</p>
            </div>
            <div>
              <h4 className="eyebrow mb-2">// focus</h4>
              <p className="text-sm text-muted">{research.focus}</p>
            </div>
          </div>

          <div className="mt-8 grid gap-8 border-t border-border pt-8 md:grid-cols-3">
            <div>
              <h4 className="eyebrow mb-2">// methodology</h4>
              <p className="text-sm text-muted">{research.methodology}</p>
            </div>
            <div>
              <h4 className="eyebrow mb-2">// results</h4>
              <p className="text-sm text-muted">{research.results}</p>
            </div>
            <div>
              <h4 className="eyebrow mb-2">// future scope</h4>
              <p className="text-sm text-muted">{research.futureScope}</p>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            {research.paperUrl ? (
              <a
                data-cursor="pointer"
                href={research.paperUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-grad-primary px-5 py-2.5 text-sm font-medium text-bg shadow-glow transition-transform hover:scale-105"
              >
                <FileText size={16} /> Read Paper
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm text-muted opacity-70">
                <FileText size={16} /> Read Paper (link coming soon)
              </span>
            )}
            {research.pdfUrl && (
              <a
                data-cursor="pointer"
                href={research.pdfUrl}
                target="_blank"
                rel="noreferrer"
                download
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-5 py-2.5 text-sm font-medium backdrop-blur-xl transition-colors hover:bg-surface2"
              >
                <Download size={16} /> Download Certificate
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
