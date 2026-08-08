import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [isPointer, setIsPointer] = useState(false)
  const [isHidden, setIsHidden] = useState(true)
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)
  const springX = useSpring(mouseX, { stiffness: 500, damping: 40, mass: 0.4 })
  const springY = useSpring(mouseY, { stiffness: 500, damping: 40, mass: 0.4 })
  const isTouch = useRef(false)

  useEffect(() => {
    isTouch.current = window.matchMedia('(pointer: coarse)').matches
    if (isTouch.current) return

    const move = (e) => {
      setIsHidden(false)
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      const target = e.target
      setIsPointer(!!target.closest('a, button, [data-cursor="pointer"]'))
    }
    const leave = () => setIsHidden(true)

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseleave', leave)
    }
  }, [mouseX, mouseY])

  if (isTouch.current) return null

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block mix-blend-difference"
      style={{ x: springX, y: springY, opacity: isHidden ? 0 : 1 }}
    >
      <motion.div
        animate={{
          width: isPointer ? 44 : 16,
          height: isPointer ? 44 : 16,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
      />
    </motion.div>
  )
}
