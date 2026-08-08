import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react'

const CONTACT_LINKS = [
  {
    label: 'Email',
    value: 'siddharthrampoosarla@gmail.com',
    href: 'mailto:siddharthrampoosarla@gmail.com',
    icon: Mail,
  },
  {
    label: 'GitHub',
    value: 'github.com/Ramsiddharth21',
    href: 'https://github.com/Ramsiddharth21',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/ram-siddharth-poosarla',
    href: 'https://www.linkedin.com/in/ram-siddharth-poosarla',
    icon: Linkedin,
  },
]

export default function Contact() {
  return (
    <section
      id="contact"
      className="
        relative
        overflow-hidden
        py-24
        sm:py-32
        lg:py-40
      "
    >
      {/* =========================
          BACKGROUND GLOW
      ========================== */}

      <div className="pointer-events-none absolute inset-0">

        <div
          className="
            absolute
            left-[15%]
            top-[10%]
            h-[500px]
            w-[500px]
            rounded-full
            bg-[#7C6CFF]/10
            blur-[140px]
          "
        />

        <div
          className="
            absolute
            right-[5%]
            bottom-[10%]
            h-[420px]
            w-[420px]
            rounded-full
            bg-[#45D8FF]/10
            blur-[130px]
          "
        />

      </div>


      {/* =========================
          CONTENT
      ========================== */}

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}

        <motion.div
          initial={{
            opacity: 0,
            y: 24,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.7,
          }}
          className="max-w-3xl"
        >

          <div
            className="
              mb-5
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-cyan/20
              bg-cyan/5
              px-4
              py-2
            "
          >
            <span
              className="
                h-2
                w-2
                rounded-full
                bg-cyan
                shadow-[0_0_12px_rgba(69,216,255,0.8)]
              "
            />

            <span className="font-mono text-xs text-cyan">
              Let's connect
            </span>
          </div>

          <p className="eyebrow mb-3">
            // contact
          </p>

          <h2
            className="
              font-display
              text-4xl
              font-semibold
              leading-[1.05]
              tracking-tight
              sm:text-5xl
              lg:text-6xl
            "
          >
            Let's build something{' '}
            <span className="text-gradient">
              together.
            </span>
          </h2>

          <p
            className="
              mt-6
              max-w-2xl
              text-base
              leading-7
              text-muted
              sm:text-lg
              sm:leading-8
            "
          >
            Have a project in mind, an opportunity, or just want to
            connect? Send me a message and I'll get back to you as
            soon as possible.
          </p>

        </motion.div>


        {/* =========================
            CONTACT GRID
        ========================== */}

        <div
          className="
            mt-14
            grid
            gap-8
            lg:grid-cols-[0.85fr_1.15fr]
            lg:gap-10
          "
        >

          {/* =========================
              LEFT PANEL
          ========================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: -30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: 0.7,
            }}
            className="
              relative
              overflow-hidden
              rounded-[28px]
              border
              border-border
              bg-surface/60
              p-6
              backdrop-blur-xl
              sm:p-8
            "
          >

            {/* subtle panel glow */}

            <div
              className="
                pointer-events-none
                absolute
                -right-24
                -top-24
                h-64
                w-64
                rounded-full
                bg-[#7C6CFF]/10
                blur-3xl
              "
            />

            <div className="relative">

              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Get in touch
              </p>

              <h3
                className="
                  mt-3
                  font-display
                  text-2xl
                  font-semibold
                "
              >
                Start a conversation
              </h3>

              <p className="mt-3 text-sm leading-6 text-muted">
                Whether you're looking for a developer, have a project
                idea, or simply want to say hello, my inbox is open.
              </p>


              {/* Contact links */}

              <div className="mt-8 space-y-3">

                {CONTACT_LINKS.map((item, index) => {
                  const Icon = item.icon

                  return (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      target={
                        item.href.startsWith('http')
                          ? '_blank'
                          : undefined
                      }
                      rel={
                        item.href.startsWith('http')
                          ? 'noreferrer'
                          : undefined
                      }
                      initial={{
                        opacity: 0,
                        y: 10,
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
                        flex
                        items-center
                        gap-4
                        rounded-2xl
                        border
                        border-border
                        bg-black/10
                        p-4
                        transition-all
                        duration-300
                        hover:-translate-y-0.5
                        hover:border-cyan/30
                        hover:bg-white/[0.03]
                      "
                    >

                      <span
                        className="
                          flex
                          h-11
                          w-11
                          shrink-0
                          items-center
                          justify-center
                          rounded-xl
                          border
                          border-border
                          bg-surface2
                          text-cyan
                          transition
                          group-hover:border-cyan/30
                          group-hover:bg-cyan/10
                        "
                      >
                        <Icon size={18} />
                      </span>

                      <span className="min-w-0 flex-1">

                        <span
                          className="
                            block
                            font-mono
                            text-[10px]
                            uppercase
                            tracking-widest
                            text-muted
                          "
                        >
                          {item.label}
                        </span>

                        <span
                          className="
                            mt-1
                            block
                            truncate
                            text-sm
                            font-medium
                          "
                        >
                          {item.value}
                        </span>

                      </span>

                      <ArrowUpRight
                        size={16}
                        className="
                          shrink-0
                          text-muted
                          transition
                          duration-300
                          group-hover:-translate-y-0.5
                          group-hover:translate-x-0.5
                          group-hover:text-cyan
                        "
                      />

                    </motion.a>
                  )
                })}

              </div>


              {/* Resume card */}

              <motion.a
                href="/resume.pdf"
                download="Poosarla_Ram_Siddharth_Resume.pdf"
                initial={{
                  opacity: 0,
                  y: 10,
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
                  delay: 0.25,
                }}
                className="
                  group
                  mt-4
                  flex
                  items-center
                  gap-4
                  rounded-2xl
                  border
                  border-[#7C6CFF]/25
                  bg-gradient-to-r
                  from-[#7C6CFF]/10
                  to-[#45D8FF]/5
                  p-4
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:border-[#7C6CFF]/50
                "
              >

                <span
                  className="
                    flex
                    h-11
                    w-11
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-gradient-to-br
                    from-[#7C6CFF]
                    to-[#45D8FF]
                    text-black
                  "
                >
                  <Download size={18} />
                </span>

                <span className="flex-1">

                  <span className="block text-sm font-medium">
                    Download my resume
                  </span>

                  <span className="mt-1 block font-mono text-[10px] text-muted">
                    PDF · Updated resume
                  </span>

                </span>

                <ArrowUpRight
                  size={17}
                  className="
                    text-muted
                    transition
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                    group-hover:text-cyan
                  "
                />

              </motion.a>


              {/* Availability */}

              <div
                className="
                  mt-8
                  flex
                  items-center
                  gap-3
                  border-t
                  border-border
                  pt-6
                "
              >

                <span className="relative flex h-2.5 w-2.5">

                  <span
                    className="
                      absolute
                      inset-0
                      animate-ping
                      rounded-full
                      bg-emerald-400
                      opacity-60
                    "
                  />

                  <span
                    className="
                      relative
                      h-2.5
                      w-2.5
                      rounded-full
                      bg-emerald-400
                    "
                  />

                </span>

                <p className="font-mono text-xs text-muted">
                  Currently open to opportunities
                </p>

              </div>

            </div>

          </motion.div>


          {/* =========================
              RIGHT FORM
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
              amount: 0.15,
            }}
            transition={{
              duration: 0.7,
              delay: 0.1,
            }}
            className="
              relative
              overflow-hidden
              rounded-[28px]
              border
              border-border
              bg-surface/70
              p-6
              backdrop-blur-xl
              sm:p-8
            "
          >

            {/* Top gradient */}

            <div
              className="
                pointer-events-none
                absolute
                left-0
                right-0
                top-0
                h-px
                bg-gradient-to-r
                from-transparent
                via-cyan
                to-transparent
                opacity-60
              "
            />

            <div className="relative">

              <div className="flex items-start justify-between gap-6">

                <div>

                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                    Send a message
                  </p>

                  <h3
                    className="
                      mt-3
                      font-display
                      text-2xl
                      font-semibold
                    "
                  >
                    Tell me about your idea.
                  </h3>

                </div>

                <div
                  className="
                    hidden
                    h-11
                    w-11
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-border
                    bg-surface2
                    text-cyan
                    sm:flex
                  "
                >
                  <Send size={18} />
                </div>

              </div>


              {/* Form */}

              <form
                className="mt-8 space-y-5"
                action="mailto:siddharthrampoosarla@gmail.com"
                method="POST"
                encType="text/plain"
              >

                {/* Name */}

                <div>

                  <label
                    htmlFor="name"
                    className="
                      mb-2
                      block
                      font-mono
                      text-xs
                      text-muted
                    "
                  >
                    Name
                  </label>

                  <input
                    id="name"
                    name="Name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="
                      w-full
                      rounded-xl
                      border
                      border-border
                      bg-black/20
                      px-4
                      py-3.5
                      text-sm
                      text-ink
                      outline-none
                      placeholder:text-muted/60
                      transition
                      focus:border-cyan/50
                      focus:bg-surface
                      focus:ring-2
                      focus:ring-cyan/10
                    "
                  />

                </div>


                {/* Email */}

                <div>

                  <label
                    htmlFor="email"
                    className="
                      mb-2
                      block
                      font-mono
                      text-xs
                      text-muted
                    "
                  >
                    Email
                  </label>

                  <input
                    id="email"
                    name="Email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="
                      w-full
                      rounded-xl
                      border
                      border-border
                      bg-black/20
                      px-4
                      py-3.5
                      text-sm
                      text-ink
                      outline-none
                      placeholder:text-muted/60
                      transition
                      focus:border-cyan/50
                      focus:bg-surface
                      focus:ring-2
                      focus:ring-cyan/10
                    "
                  />

                </div>


                {/* Message */}

                <div>

                  <label
                    htmlFor="message"
                    className="
                      mb-2
                      block
                      font-mono
                      text-xs
                      text-muted
                    "
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="Message"
                    required
                    rows={7}
                    placeholder="Tell me a little about your project..."
                    className="
                      w-full
                      resize-none
                      rounded-xl
                      border
                      border-border
                      bg-black/20
                      px-4
                      py-3.5
                      text-sm
                      leading-6
                      text-ink
                      outline-none
                      placeholder:text-muted/60
                      transition
                      focus:border-cyan/50
                      focus:bg-surface
                      focus:ring-2
                      focus:ring-cyan/10
                    "
                  />

                </div>


                {/* Submit */}

                <button
                  type="submit"
                  className="
                    group
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-gradient-to-r
                    from-[#7C6CFF]
                    to-[#45D8FF]
                    px-6
                    py-4
                    text-sm
                    font-semibold
                    text-[#08090B]
                    shadow-[0_10px_40px_rgba(69,216,255,0.12)]
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:shadow-[0_15px_50px_rgba(69,216,255,0.2)]
                  "
                >
                  Send Message

                  <Send
                    size={16}
                    className="
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                    "
                  />

                </button>

              </form>

              <p className="mt-4 text-center font-mono text-[10px] text-muted">
                I'll usually get back to you within a reasonable time.
              </p>

            </div>

          </motion.div>

        </div>


        {/* =========================
            BOTTOM LINE
        ========================== */}

        <motion.div
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
            delay: 0.3,
          }}
          className="
            mt-20
            flex
            flex-col
            items-center
            justify-between
            gap-4
            border-t
            border-border
            pt-8
            text-center
            sm:flex-row
            sm:text-left
          "
        >

          <p className="font-mono text-xs text-muted">
            Have an idea? Let's make it real.
          </p>

          <a
            href="mailto:siddharthrampoosarla@gmail.com"
            className="
              inline-flex
              items-center
              gap-2
              font-mono
              text-xs
              text-cyan
              transition
              hover:text-white
            "
          >
            siddharthrampoosarla@gmail.com
            <ArrowUpRight size={14} />
          </a>

        </motion.div>

      </div>
    </section>
  )
}