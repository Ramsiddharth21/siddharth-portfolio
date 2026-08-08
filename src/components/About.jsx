import { motion } from 'framer-motion'
import { Download } from 'lucide-react'

const FACTS = [
  {
    label: 'Based in',
    value: 'India',
  },
  {
    label: 'Focus',
    value: 'Python + AI + Backend',
  },
  {
    label: 'Open to',
    value: 'Internships & roles',
  },
  {
    label: 'Studying',
    value: 'B.Tech CS, GITAM',
  },
]

const EXPERIENCE = [
  {
    role: 'Full Stack Development Intern',
    org: 'Miracle Software Solutions',
    period: 'May 2024 – Jul 2024',
    description:
      'Worked with Python, FastAPI, REST APIs, MySQL, Git, and Postman to build and ship real backend features as part of a development team.',
  },
  {
    role: 'AICTE Full Stack Development Intern',
    org: 'EduSkills',
    period: 'Jan 2024 – Mar 2024',
    description:
      'Completed a structured full-stack development internship program focused on practical, industry-aligned software engineering.',
  },
]

export default function About() {
  return (
    <section
      id="about"
      className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8"
    >
      <div className="grid items-start gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

        {/* =========================
            LEFT — ABOUT IMAGE
        ========================== */}

        <motion.div
          initial={{
            opacity: 0,
            x: -40,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
            margin: '-80px',
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            relative
            flex
            items-center
            justify-center
            lg:sticky
            lg:top-28
          "
        >
          {/* Background glow */}
          <motion.div
            className="
              pointer-events-none
              absolute
              h-[360px]
              w-[360px]
              rounded-full
              bg-grad-primary
              blur-[110px]
            "
            animate={{
              opacity: [0.12, 0.22, 0.12],
              scale: [1, 1.06, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Image frame */}
          <motion.div
            whileHover={{
              rotateY: 3,
              rotateX: -2,
              scale: 1.015,
            }}
            transition={{
              type: 'spring',
              stiffness: 180,
              damping: 20,
            }}
            className="
              group
              relative
              aspect-[4/5]
              w-full
              max-w-[420px]
              overflow-hidden
              rounded-[28px]
              border
              border-border
              bg-surface
              shadow-card
            "
            style={{
              transformPerspective: 1000,
            }}
          >
            {/* Image */}

            <img
              src="/images/about.jpg"
              alt="Poosarla Ram Siddharth"
              className="
                h-full
                w-full
                object-cover
                object-left
                transition-all
                duration-700
                group-hover:scale-[1.03]
              "
              loading="lazy"
            />

            {/* Bottom gradient */}
            <div
              className="
                transition-transform
                duration-700
                group-hover:scale-[1.03]
              "
              loading="lazy"
            />

            {/* Bottom gradient */}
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

            {/* Top subtle gradient */}
            <div
              className="
                pointer-events-none
                absolute
                inset-0
                bg-gradient-to-br
                from-violet/10
                via-transparent
                to-cyan/10
              "
            />

            {/* Image label */}
            <div
              className="
                absolute
                bottom-5
                left-5
                right-5
                flex
                items-center
                justify-between
                rounded-2xl
                border
                border-white/10
                bg-black/30
                px-4
                py-3
                backdrop-blur-xl
              "
            >
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  Ram Siddharth
                </p>

                <p className="mt-0.5 font-mono text-[10px] text-white/60">
                  CS • AI • Backend
                </p>
              </div>

              <span
                className="
                  h-2
                  w-2
                  rounded-full
                  bg-cyan
                  shadow-[0_0_12px_rgba(69,216,255,0.8)]
                "
              />
            </div>
          </motion.div>
        </motion.div>

        {/* =========================
            RIGHT — ABOUT CONTENT
        ========================== */}

        <motion.div
          initial={{
            opacity: 0,
            x: 30,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
            margin: '-80px',
          }}
          transition={{
            duration: 0.7,
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {/* Heading */}

          <p className="eyebrow mb-3">// about</p>

          <h2 className="
            font-display
            text-3xl
            font-semibold
            tracking-tight
            sm:text-4xl
          ">
            Building useful things,
            <span className="text-gradient"> carefully.</span>
          </h2>

          <div className="
            mt-5
            h-px
            w-24
            bg-gradient-to-r
            from-violet
            to-cyan
          " />

          {/* Description */}

          <p className="
            mt-6
            text-muted
            leading-7
            sm:text-lg
            sm:leading-8
          ">
            I'm a Computer Science graduate with a strong pull toward Python,
            AI, and backend engineering. I like taking an idea from a blank
            file to software people can actually rely on — whether that's a
            FastAPI service handling real traffic, a computer-vision system
            watching for something specific, or a data pipeline turning raw
            activity into insight.
          </p>

          <p className="
            mt-5
            text-muted
            leading-7
            sm:text-lg
            sm:leading-8
          ">
            What draws me to this work is the problem-solving — figuring out
            the right architecture, tightening a slow endpoint, or teaching a
            model to notice the thing that matters. That same curiosity led
            me to co-author a research paper on adaptive defect prediction
            and self-healing systems, and it's what keeps me building outside
            of coursework.
          </p>

          {/* =========================
              FACTS
          ========================== */}

          <div className="
            mt-8
            grid
            grid-cols-1
            gap-3
            sm:grid-cols-2
          ">
            {FACTS.map((fact, index) => (
              <motion.div
                key={fact.label}
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                }}
                className="
                  group
                  rounded-2xl
                  border
                  border-border
                  bg-surface/60
                  p-4
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-cyan/30
                  hover:bg-surface2/70
                "
              >
                <p className="
                  font-mono
                  text-[11px]
                  uppercase
                  tracking-wide
                  text-muted
                ">
                  {fact.label}
                </p>

                <p className="
                  mt-1.5
                  font-display
                  text-sm
                  font-medium
                ">
                  {fact.value}
                </p>

                <div
                  className="
                    mt-3
                    h-px
                    w-0
                    bg-gradient-to-r
                    from-violet
                    to-cyan
                    transition-all
                    duration-300
                    group-hover:w-full
                  "
                />
              </motion.div>
            ))}
          </div>

          {/* =========================
              EXPERIENCE
          ========================== */}

          <div className="mt-10">
            <div className="flex items-center gap-4">
              <h3 className="
                font-display
                text-lg
                font-medium
              ">
                Experience
              </h3>

              <div className="h-px flex-1 bg-border" />
            </div>

            <div className="mt-4 space-y-4">
              {EXPERIENCE.map((job, index) => (
                <motion.div
                  key={job.role}
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.1,
                  }}
                  className="
                    rounded-2xl
                    border
                    border-border
                    bg-surface/50
                    p-5
                    backdrop-blur-xl
                    transition-all
                    duration-300
                    hover:border-violet/30
                    hover:bg-surface2/60
                  "
                >
                  <div className="
                    flex
                    flex-col
                    gap-2
                    sm:flex-row
                    sm:items-start
                    sm:justify-between
                  ">
                    <div>
                      <p className="
                        text-sm
                        font-medium
                      ">
                        {job.role}
                      </p>

                      <p className="
                        mt-1
                        font-mono
                        text-xs
                        text-cyan
                      ">
                        {job.org}
                      </p>
                    </div>

                    <span className="
                      w-fit
                      rounded-full
                      border
                      border-border
                      bg-surface2
                      px-2.5
                      py-1
                      font-mono
                      text-[10px]
                      text-muted
                    ">
                      {job.period}
                    </span>
                  </div>

                  <p className="
                    mt-3
                    text-sm
                    leading-6
                    text-muted
                  ">
                    {job.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* =========================
              EDUCATION
          ========================== */}

          <div className="mt-10">
            <div className="flex items-center gap-4">
              <h3 className="
                font-display
                text-lg
                font-medium
              ">
                Education
              </h3>

              <div className="h-px flex-1 bg-border" />
            </div>

            <div className="
              mt-4
              rounded-2xl
              border
              border-border
              bg-surface/50
              p-5
              backdrop-blur-xl
            ">
              <div className="
                flex
                flex-col
                gap-2
                sm:flex-row
                sm:items-center
                sm:justify-between
              ">
                <div>
                  <p className="text-sm font-medium">
                    B.Tech, Computer Science
                  </p>

                  <p className="
                    mt-1
                    font-mono
                    text-xs
                    text-cyan
                  ">
                    GITAM University
                  </p>
                </div>

                <span className="
                  w-fit
                  rounded-full
                  border
                  border-border
                  bg-surface2
                  px-2.5
                  py-1
                  font-mono
                  text-[10px]
                  text-muted
                ">
                  2022 – 2026
                </span>
              </div>
            </div>
          </div>

          {/* =========================
              RESUME
          ========================== */}

          <a
            data-cursor="pointer"
            href="/resume.pdf"
            download="Poosarla-Ram-Siddharth-Resume.pdf"
            className="
              mt-8
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-border
              bg-surface/60
              px-6
              py-3
              text-sm
              font-medium
              backdrop-blur-xl
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:border-cyan/40
              hover:bg-surface2
              hover:shadow-glow
            "
          >
            <Download size={16} />
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  )
}