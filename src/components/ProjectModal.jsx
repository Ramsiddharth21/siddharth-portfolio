import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Github, ExternalLink, PlayCircle } from 'lucide-react'

export default function ProjectModal({
  project,
  onClose,
  onWatchDemo,
}) {
  useEffect(() => {
    if (!project) return

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [project, onClose])

  useEffect(() => {
    if (!project) return

    const previousOverflow = document.body.style.overflow

    // Do NOT completely lock the body with Lenis.
    // The modal has its own scroll container.
    document.body.style.overflow = ''

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [project])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="
            fixed
            inset-0
            z-[99999]
            flex
            items-center
            justify-center
            bg-black/80
            p-3
            backdrop-blur-md
            sm:p-6
          "
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              onClose()
            }
          }}
        >
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.96,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.96,
              y: 20,
            }}
            transition={{
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            onMouseDown={(event) => {
              event.stopPropagation()
            }}
            className="
              relative
              flex
              h-[calc(100vh-24px)]
              w-full
              max-w-4xl
              flex-col
              overflow-hidden
              rounded-2xl
              border
              border-border
              bg-surface
              shadow-2xl
              sm:h-[calc(100vh-48px)]
            "
          >
            {/* -------------------------------- */}
            {/* Close button                     */}
            {/* -------------------------------- */}

            <button
              type="button"
              data-cursor="pointer"
              onClick={onClose}
              aria-label="Close project case study"
              className="
                absolute
                right-4
                top-4
                z-50
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-full
                border
                border-border
                bg-black/50
                text-muted
                backdrop-blur-xl
                transition-all
                duration-200
                hover:border-cyan/50
                hover:text-ink
              "
            >
              <X size={18} />
            </button>

            {/* -------------------------------- */}
            {/* Hero                             */}
            {/* -------------------------------- */}

            <div
              className="
                relative
                shrink-0
                overflow-hidden
                border-b
                border-border
                bg-surface2
              "
            >
              <div
                className="
                  absolute
                  inset-0
                  bg-grad-radial
                  opacity-60
                "
              />

              <div
                className="
                  relative
                  flex
                  min-h-[260px]
                  flex-col
                  items-center
                  justify-center
                  px-6
                  py-16
                  text-center
                  sm:min-h-[300px]
                "
              >
                {project.status && (
                  <span
                    className="
                      mb-4
                      rounded-full
                      border
                      border-cyan/40
                      bg-cyan/10
                      px-3
                      py-1
                      font-mono
                      text-[11px]
                      text-cyan
                    "
                  >
                    {project.status}
                  </span>
                )}

                <h2
                  className="
                    font-display
                    text-4xl
                    font-semibold
                    tracking-tight
                    text-gradient
                    sm:text-5xl
                  "
                >
                  {project.name}
                </h2>

                {project.tagline && (
                  <p
                    className="
                      mt-3
                      font-mono
                      text-xs
                      text-cyan
                      sm:text-sm
                    "
                  >
                    {project.tagline}
                  </p>
                )}

                {project.description && (
                  <p
                    className="
                      mt-4
                      max-w-2xl
                      text-sm
                      leading-6
                      text-muted
                    "
                  >
                    {project.description}
                  </p>
                )}
              </div>
            </div>

            {/* -------------------------------- */}
            {/* SCROLLABLE CONTENT                */}
            {/* -------------------------------- */}

            <div
              data-lenis-prevent
              data-lenis-prevent-wheel
              className="
                min-h-0
                flex-1
                overflow-y-auto
                overflow-x-hidden
                overscroll-contain
                touch-pan-y
              "
              style={{
                WebkitOverflowScrolling: 'touch',
              }}
            >
              <div className="p-6 sm:p-8">

                {/* Overview */}

                <section>
                  <p className="font-mono text-[11px] text-cyan">
                    // overview
                  </p>

                  <p className="mt-3 text-sm leading-6 text-muted sm:text-[15px]">
                    {project.overview ||
                      project.longDescription ||
                      project.description ||
                      'A detailed project case study.'}
                  </p>
                </section>

                {/* Technology */}

                {project.tech?.length > 0 && (
                  <section className="mt-8">
                    <p className="font-mono text-[11px] text-cyan">
                      // technology
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.tech.map((technology) => (
                        <span
                          key={technology}
                          className="
                            rounded-full
                            border
                            border-border
                            bg-surface2
                            px-3
                            py-1.5
                            font-mono
                            text-[11px]
                            text-muted
                          "
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                {/* Problem / Solution */}

                <section className="mt-10 grid gap-8 md:grid-cols-2">
                  <div>
                    <p className="font-mono text-[11px] text-cyan">
                      // problem
                    </p>

                    <p className="mt-3 text-sm leading-6 text-muted">
                      {project.problem ||
                        'The project addresses a practical software engineering problem that requires a structured and scalable solution.'}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] text-cyan">
                      // solution
                    </p>

                    <p className="mt-3 text-sm leading-6 text-muted">
                      {project.solution ||
                        'The system provides a structured approach that combines automation, analysis, and an interactive developer experience.'}
                    </p>
                  </div>
                </section>

                {/* Architecture */}

                {project.architecture && (
                  <section className="mt-10">
                    <p className="font-mono text-[11px] text-cyan">
                      // architecture
                    </p>

                    <div className="mt-4 space-y-2">
                      {project.architecture.map((item, index) => (
                        <div
                          key={item.title || index}
                          className="
                            rounded-xl
                            border
                            border-border
                            bg-surface2
                            p-4
                          "
                        >
                          <div className="flex gap-4">
                            <span className="font-mono text-[11px] text-cyan">
                              {String(index + 1).padStart(2, '0')}
                            </span>

                            <div>
                              <h3 className="text-sm font-medium">
                                {item.title}
                              </h3>

                              {item.description && (
                                <p className="mt-1.5 text-xs leading-5 text-muted">
                                  {item.description}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Key Features / Challenges */}

                <section className="mt-10 grid gap-8 md:grid-cols-2">
                  {project.features?.length > 0 && (
                    <div>
                      <p className="font-mono text-[11px] text-cyan">
                        // key features
                      </p>

                      <ul className="mt-4 space-y-2">
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex gap-2 text-sm text-muted"
                          >
                            <span className="text-cyan">—</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.challenges && (
                    <div>
                      <p className="font-mono text-[11px] text-cyan">
                        // challenges
                      </p>

                      <p className="mt-4 text-sm leading-6 text-muted">
                        {project.challenges}
                      </p>
                    </div>
                  )}
                </section>

                {/* Lessons / Future */}

                <section className="mt-10 grid gap-8 md:grid-cols-2">
                  {project.lessons && (
                    <div>
                      <p className="font-mono text-[11px] text-cyan">
                        // lessons learned
                      </p>

                      <p className="mt-4 text-sm leading-6 text-muted">
                        {project.lessons}
                      </p>
                    </div>
                  )}

                  {project.future && (
                    <div>
                      <p className="font-mono text-[11px] text-cyan">
                        // future improvements
                      </p>

                      <p className="mt-4 text-sm leading-6 text-muted">
                        {project.future}
                      </p>
                    </div>
                  )}
                </section>

                {/* Links */}

                <div
                  className="
                    mt-12
                    flex
                    flex-wrap
                    gap-2
                    border-t
                    border-border
                    pt-6
                  "
                >
                  {project.github && (
                    <a
                      data-cursor="pointer"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-full
                        border
                        border-border
                        px-4
                        py-2
                        text-xs
                        text-muted
                        transition-colors
                        hover:border-cyan/50
                        hover:text-ink
                      "
                    >
                      <Github size={14} />
                      View Code
                    </a>
                  )}

                  {project.demo && (
                    <a
                      data-cursor="pointer"
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-full
                        border
                        border-border
                        px-4
                        py-2
                        text-xs
                        text-muted
                        transition-colors
                        hover:border-cyan/50
                        hover:text-ink
                      "
                    >
                      <ExternalLink size={14} />
                      Live Project
                    </a>
                  )}

                  {onWatchDemo && (
                    <button
                      type="button"
                      data-cursor="pointer"
                      onClick={() => onWatchDemo(project)}
                      className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-full
                        border
                        border-border
                        px-4
                        py-2
                        text-xs
                        text-muted
                        transition-colors
                        hover:border-cyan/50
                        hover:text-ink
                      "
                    >
                      <PlayCircle size={14} />
                      Watch Demo
                    </button>
                  )}
                </div>

                {/* Bottom spacing */}

                <div className="h-10" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}