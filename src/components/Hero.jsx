import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowRight, Download, Mail } from 'lucide-react'
import MagneticButton from './MagneticButton'

const FULL_NAME = 'POOSARLA RAM SIDDHARTH'

const ROLES = [
  'Python Developer',
  'AI Engineer',
  'Full Stack Developer',
  'Machine Learning Enthusiast',
  'Backend Developer',
]

function useTypewriter(
  words,
  typeSpeed = 65,
  deleteSpeed = 35,
  pause = 1600
) {
  const [display, setDisplay] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [phase, setPhase] = useState('typing')

  useEffect(() => {
    const word = words[wordIndex]
    let timeout

    if (phase === 'typing') {
      if (display.length < word.length) {
        timeout = setTimeout(
          () => setDisplay(word.slice(0, display.length + 1)),
          typeSpeed
        )
      } else {
        timeout = setTimeout(() => setPhase('pausing'), pause)
      }
    } else if (phase === 'pausing') {
      timeout = setTimeout(() => setPhase('deleting'), pause * 0.2)
    } else {
      if (display.length > 0) {
        timeout = setTimeout(
          () => setDisplay(word.slice(0, display.length - 1)),
          deleteSpeed
        )
      } else {
        setWordIndex((i) => (i + 1) % words.length)
        setPhase('typing')
      }
    }

    return () => clearTimeout(timeout)
  }, [display, phase, wordIndex, words])

  return display
}

export default function Hero() {
  const roleText = useTypewriter(ROLES)

  const sectionRef = useRef(null)

  const glowX = useMotionValue(0)
  const glowY = useMotionValue(0)

  const springX = useSpring(glowX, {
    stiffness: 120,
    damping: 25,
    mass: 0.6,
  })

  const springY = useSpring(glowY, {
    stiffness: 120,
    damping: 25,
    mass: 0.6,
  })

  useEffect(() => {
    const handleMove = (e) => {
      const rect = sectionRef.current?.getBoundingClientRect()

      if (!rect) return

      glowX.set(e.clientX - rect.left)
      glowY.set(e.clientY - rect.top)
    }

    const el = sectionRef.current

    el?.addEventListener('mousemove', handleMove)

    return () => el?.removeEventListener('mousemove', handleMove)
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden px-6 pt-24"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(1200px circle at 20% 20%, rgba(124,108,255,.14), transparent 55%), radial-gradient(900px circle at 80% 70%, rgba(69,216,255,.12), transparent 55%)',
          }}
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.div
          className="absolute h-[550px] w-[550px] rounded-full blur-[110px]"
          style={{
            background:
              'linear-gradient(135deg,#7C6CFF,#45D8FF)',
            opacity: .16,
            x: springX,
            y: springY,
            translateX: '-50%',
            translateY: '-50%',
          }}
        />
      </div>

      {/* NEW LAYOUT */}

      <motion.div
        style={{ opacity: heroOpacity }}
        className="
          mx-auto
          grid
          min-h-[85vh]
          max-w-7xl
          items-center
          gap-20
          md:grid-cols-[1.2fr_.8fr]
        "
      >
        {/* LEFT */}

        <motion.div
          style={{ y: contentY }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          className="max-w-2xl"
        >
          <div className="eyebrow mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-2">

            <span className="relative flex h-2 w-2">

              <span className="absolute h-full w-full animate-ping rounded-full bg-cyan" />

              <span className="relative h-2 w-2 rounded-full bg-cyan" />

            </span>

            Available for Opportunities

          </div>

          <h1 className="font-display text-5xl font-bold leading-[1.05] lg:text-7xl">

            <span className="mb-5 block text-lg tracking-[.35em] text-muted">

              HI, I'M

            </span>

            <span className="text-gradient">

              {FULL_NAME}

            </span>

          </h1>

          <p className="mt-8 flex min-h-[38px] items-center font-mono text-xl text-muted">

            <span className="mr-3 text-cyan">{'>'}</span>

            {roleText}

            <span className="ml-2 h-6 w-[3px] animate-blink bg-cyan" />

          </p>

          <p className="mt-8 max-w-xl text-lg leading-8 text-muted">

            I build fast, thoughtful products from interface to
            infrastructure with a growing focus on backend
            engineering, Python and applied Artificial
            Intelligence.

          </p>

          <div className="mt-10 flex flex-wrap gap-4">
                        <MagneticButton
              as="a"
              href="#work"
              strength={0.3}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('work')?.scrollIntoView({
                  behavior: 'smooth',
                })
              }}
              className="group inline-flex items-center gap-2 rounded-full bg-grad-primary px-6 py-3 text-sm font-medium text-bg shadow-glow transition hover:scale-105"
            >
              View Projects
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </MagneticButton>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-6 py-3 text-sm font-medium backdrop-blur-xl transition hover:bg-surface2"
            >
              <Download size={16} />
              Download Resume
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({
                  behavior: 'smooth',
                })
              }}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-muted transition hover:text-ink"
            >
              <Mail size={16} />
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}

        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.8,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative flex items-center justify-center"
        >
          {/* Glow */}

          <motion.div
            className="absolute h-[480px] w-[480px] rounded-full bg-grad-primary blur-[110px]"
            animate={{
              opacity: [0.18, 0.35, 0.18],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Floating Card */}

          <motion.div
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="
              relative
              overflow-hidden
              rounded-[32px]
              border
              border-border
              bg-surface
              shadow-card
              h-[300px]
              w-[300px]
              sm:h-[360px]
              sm:w-[360px]
              lg:h-[420px]
              lg:w-[420px]
            "
          >
            <img
              src="/images/profile.jpg"
              alt="Poosarla Ram Siddharth"
              className="h-full w-full object-cover object-center"
              loading="eager"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 1.3,
          duration: 0.8,
        }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="eyebrow text-muted">
          Scroll
        </span>

        <span className="relative h-10 w-[1px] overflow-hidden bg-border">
          <motion.span
            className="absolute left-0 top-0 h-1/3 w-full bg-gradient-to-b from-cyan to-transparent"
            animate={{
              y: ['-100%', '300%'],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </span>
      </motion.div>
    </section>
  )
}