import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Github, ExternalLink, FileText, PlayCircle } from 'lucide-react'

export default function VideoModal({ project, onClose, onOpenCaseStudy }) {
  useEffect(() => {
    if (!project) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[95] flex items-center justify-center overflow-y-auto bg-bg/85 backdrop-blur-md p-4 py-10 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-xl2 border border-border bg-surface shadow-card"
          >
            <button
              data-cursor="pointer"
              onClick={onClose}
              aria-label="Close demo video"
              className="absolute right-4 top-4 z-10 rounded-full border border-border bg-bg/70 p-2 backdrop-blur hover:bg-surface2"
            >
              <X size={18} />
            </button>

            {/* Video is only mounted while this modal is open — mounting/unmounting
                the element is what "lazy loads" and "destroys" the player. */}
            {project.video ? (
              <div className="aspect-video bg-black">
                <video
                  key={project.id}
                  src={project.video}
                  poster={project.cover}
                  controls
                  autoPlay
                  muted
                  playsInline
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="relative flex aspect-video flex-col items-center justify-center gap-3 overflow-hidden bg-surface2 text-center">
                <div className="absolute inset-0 bg-grad-radial opacity-70" />
                <PlayCircle size={36} className="relative text-muted" />
                <p className="relative max-w-xs text-sm text-muted">
                  A recorded walkthrough of {project.name} is coming soon.
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-start justify-between gap-4 p-6 sm:p-7">
              <div>
                <h3 className="font-display text-xl font-semibold">{project.name}</h3>
                <p className="mt-1 text-sm text-muted">{project.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border bg-surface2 px-2.5 py-1 font-mono text-[11px] text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {project.github && (
                  <a
                    data-cursor="pointer"
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs hover:bg-surface2"
                  >
                    <Github size={14} /> GitHub
                  </a>
                )}
                {project.demo && (
                  <a
                    data-cursor="pointer"
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs hover:bg-surface2"
                  >
                    <ExternalLink size={14} /> Live Demo
                  </a>
                )}
                <button
                  data-cursor="pointer"
                  onClick={() => onOpenCaseStudy(project)}
                  className="inline-flex items-center gap-2 rounded-full bg-grad-primary px-4 py-2 text-xs font-medium text-bg shadow-glow"
                >
                  <FileText size={14} /> Case Study
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
