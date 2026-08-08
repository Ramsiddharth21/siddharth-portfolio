import { useMemo, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Wraps any button/link and gives it a subtle magnetic pull toward the cursor.
// Only active on fine-pointer (non-touch) devices; degrades to a normal element otherwise.
export default function MagneticButton({ as: Component = 'div', className = '', strength = 0.35, children, ...props }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 200, damping: 18, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 200, damping: 18, mass: 0.4 })

  // Memoized so the underlying DOM node isn't torn down and remounted on every render.
  const MotionComponent = useMemo(() => motion(Component), [Component])

  const handleMouseMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    x.set(relX * strength)
    y.set(relY * strength)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <MotionComponent
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={className}
      {...props}
    >
      {children}
    </MotionComponent>
  )
}
