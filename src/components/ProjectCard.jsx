import { memo, useRef } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  Github,
  ExternalLink,
  FileText,
  PlayCircle,
  Star,
} from 'lucide-react'

function ProjectCard({ project, index, onOpen, onWatchDemo }) {
  const cardRef = useRef(null)

  // ------------------------------------------------------------
  // PROJECT COVER
  // Supports any of these names in projects.js:
  // cover: '/images/astra.png'
  // image: '/images/astra.png'
  // imageUrl: '/images/astra.png'
  // ------------------------------------------------------------

  const coverImage =
    project.cover ||
    project.image ||
    project.imageUrl ||
    null

  // ------------------------------------------------------------
  // 3D TILT
  // ------------------------------------------------------------

  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)

  const springConfig = {
    stiffness: 220,
    damping: 20,
    mass: 0.6,
  }

  const smoothRotateX = useSpring(rotateX, springConfig)
  const smoothRotateY = useSpring(rotateY, springConfig)

  // ------------------------------------------------------------
  // CURSOR GLOW
  // ------------------------------------------------------------

  const glowX = useMotionValue(50)
  const glowY = useMotionValue(50)

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()

    if (!rect) return

    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height

    rotateY.set(
      (px - 0.5) * (project.featured ? 5 : 8)
    )

    rotateX.set(
      (0.5 - py) * (project.featured ? 5 : 8)
    )

    glowX.set(px * 100)
    glowY.set(py * 100)
  }

  const handleMouseLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  const glowBackground = useTransform(
    [glowX, glowY],
    ([gx, gy]) =>
      `radial-gradient(
        320px circle at ${gx}% ${gy}%,
        rgba(124,108,255,0.16),
        transparent 65%
      )`
  )

  // ------------------------------------------------------------
  // RENDER
  // ------------------------------------------------------------

  return (
    <motion.article
      ref={cardRef}
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        margin: '-80px',
      }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: smoothRotateX,
        rotateY: smoothRotateY,
        transformPerspective: 900,
      }}
      className={`group relative rounded-xl2 border border-border bg-surface/60 p-3 backdrop-blur-xl transition-shadow duration-300 hover:shadow-card ${
        project.featured
          ? 'sm:col-span-2'
          : ''
      }`}
    >
      {/* ======================================================
          ANIMATED GRADIENT BORDER
      ====================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          -inset-px
          rounded-xl2
          opacity-0
          transition-opacity
          duration-300
          group-hover:opacity-100
        "
        style={{
          background: project.featured
            ? 'linear-gradient(135deg, #7C6CFF, #45D8FF, #7C6CFF)'
            : 'linear-gradient(135deg, #7C6CFF, #45D8FF)',

          padding: 1,

          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',

          WebkitMaskComposite: 'xor',

          maskComposite: 'exclude',
        }}
      />

      {/* ======================================================
          CURSOR FOLLOW GLOW
      ====================================================== */}

      <motion.div
        className="
          pointer-events-none
          absolute
          inset-0
          rounded-xl2
          opacity-0
          transition-opacity
          duration-300
          group-hover:opacity-100
        "
        style={{
          background: glowBackground,
        }}
      />

      {/* ======================================================
          FEATURED BADGE
          ONLY ONE FEATURED BADGE
      ====================================================== */}

      {project.featured && (
        <div
          className="
            absolute
            left-6
            top-6
            z-30
            inline-flex
            items-center
            gap-1.5
            rounded-full
            border
            border-violet/40
            bg-violet/15
            px-3
            py-1
            backdrop-blur-xl
          "
        >
          <Star
            size={12}
            className="fill-violet-soft text-violet-soft"
          />

          <span className="font-mono text-[11px] text-violet-soft">
            Featured Project
          </span>
        </div>
      )}

      {/* ======================================================
          PROJECT COVER
      ====================================================== */}

      <button
        type="button"
        data-cursor="pointer"
        onClick={() => onOpen(project)}
        className="
          relative
          z-10
          block
          w-full
          overflow-hidden
          rounded-lg
          text-left
        "
        aria-label={`Open case study for ${project.name}`}
      >
        <div
          className={`relative flex w-full items-center justify-center overflow-hidden rounded-lg bg-surface2 ${
            project.featured
              ? 'aspect-[21/9]'
              : 'aspect-video'
          }`}
        >
          {/* ==================================================
              FULL IMAGE

              object-contain = SHOW ENTIRE IMAGE
              object-center = keep it centered
          ================================================== */}

          {coverImage ? (
            <img
              src={coverImage}
              alt={`${project.name} project cover`}
              className="
                absolute
                inset-0
                h-full
                w-full
                object-contain
                object-center
                transition-transform
                duration-500
                group-hover:scale-[1.02]
              "
              draggable="false"
            />
          ) : (
            <>
              {/* Fallback background */}

              <div
                className="
                  absolute
                  inset-0
                  bg-grad-radial
                  opacity-70
                  transition-transform
                  duration-500
                  group-hover:scale-110
                "
              />

              <span
                className={`relative z-10 font-display text-muted transition-transform duration-500 group-hover:scale-105 ${
                  project.featured
                    ? 'text-lg'
                    : 'text-sm'
                }`}
              >
                {project.tech?.[0] || 'Project'}
              </span>
            </>
          )}

          {/* ==================================================
              IMAGE OVERLAY
          ================================================== */}

          <div
            className="
              pointer-events-none
              absolute
              inset-0
              bg-gradient-to-t
              from-bg/70
              via-transparent
              to-transparent
            "
          />

          {/* ==================================================
              TECHNOLOGY BADGE

              IMPORTANT:
              This stays TOP-RIGHT like your original design.
          ================================================== */}

          {project.tech?.[0] && (
            <div className="absolute right-4 top-4 z-20">
              <span
                className="
                  inline-flex
                  items-center
                  rounded-full
                  border
                  border-border
                  bg-bg/60
                  px-4
                  py-2
                  font-mono
                  text-sm
                  text-muted
                  backdrop-blur-xl
                "
              >
                {project.tech[0]}
              </span>
            </div>
          )}
        </div>
      </button>

      {/* ======================================================
          PROJECT INFORMATION
      ====================================================== */}

      <div className="p-4">
        {/* NAME + STATUS */}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3
            className={`font-display font-semibold ${
              project.featured
                ? 'text-xl'
                : 'text-lg'
            }`}
          >
            {project.name}
          </h3>

          {project.status && (
            <span
              className="
                rounded-full
                border
                border-border
                bg-surface2
                px-2.5
                py-0.5
                font-mono
                text-[10px]
                text-muted
              "
            >
              {project.status}
            </span>
          )}
        </div>

        {/* TAGLINE */}

        {project.tagline && (
          <p className="mt-0.5 font-mono text-[11px] text-cyan">
            {project.tagline}
          </p>
        )}

        {/* DESCRIPTION */}

        <p className="mt-1.5 text-sm text-muted">
          {project.description}
        </p>

        {/* ==================================================
            TECHNOLOGIES
        ================================================== */}

        {project.tech?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="
                  rounded-full
                  border
                  border-border
                  bg-surface2
                  px-2.5
                  py-1
                  font-mono
                  text-[11px]
                  text-muted
                "
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* ==================================================
            ACTION BUTTONS
        ================================================== */}

        <div
          className="
            mt-5
            flex
            flex-wrap
            items-center
            gap-1.5
            opacity-90
            transition-transform
            duration-300
            group-hover:-translate-y-0.5
          "
        >
          {/* WATCH DEMO */}

          <button
            type="button"
            data-cursor="pointer"
            onClick={() => onWatchDemo(project)}
            className="
              inline-flex
              items-center
              gap-1.5
              rounded-full
              border
              border-border
              px-3
              py-1.5
              text-xs
              text-muted
              transition-colors
              hover:border-cyan/50
              hover:text-ink
            "
          >
            <PlayCircle size={13} />

            Watch Demo
          </button>

          {/* GITHUB */}

          {project.github && (
            <a
              data-cursor="pointer"
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="
                inline-flex
                items-center
                gap-1.5
                rounded-full
                border
                border-border
                px-3
                py-1.5
                text-xs
                text-muted
                transition-colors
                hover:border-cyan/50
                hover:text-ink
              "
            >
              <Github size={13} />

              Code
            </a>
          )}

          {/* LIVE DEMO */}

          {project.demo && (
            <a
              data-cursor="pointer"
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="
                inline-flex
                items-center
                gap-1.5
                rounded-full
                border
                border-border
                px-3
                py-1.5
                text-xs
                text-muted
                transition-colors
                hover:border-cyan/50
                hover:text-ink
              "
            >
              <ExternalLink size={13} />

              Live
            </a>
          )}

          {/* CASE STUDY */}

          <button
            type="button"
            data-cursor="pointer"
            onClick={() => onOpen(project)}
            className="
              inline-flex
              items-center
              gap-1.5
              rounded-full
              border
              border-border
              px-3
              py-1.5
              text-xs
              text-muted
              transition-colors
              hover:border-violet/50
              hover:text-ink
            "
          >
            <FileText size={13} />

            Case Study
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export default memo(ProjectCard)