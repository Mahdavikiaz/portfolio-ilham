import { useRef, useLayoutEffect, useState } from 'react'
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
  useReducedMotion,
} from 'framer-motion'

function useElementWidth(ref) {
  const [width, setWidth] = useState(0)

  useLayoutEffect(() => {
    function updateWidth() {
      if (ref.current) {
        setWidth(ref.current.offsetWidth)
      }
    }
    updateWidth()
    window.addEventListener('resize', updateWidth)
    return () => window.removeEventListener('resize', updateWidth)
  }, [ref])

  return width
}

function wrap(min, max, v) {
  const range = max - min
  const mod = (((v - min) % range) + range) % range
  return mod + min
}

function VelocityTrack({
  children,
  baseVelocity = 60,
  className = '',
  numCopies = 4,
  damping = 55,
  stiffness = 380,
  velocityMapping = { input: [0, 1000], output: [0, 3.5] },
}) {
  const baseX = useMotionValue(0)
  const shouldReduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping,
    stiffness,
  })
  const velocityFactor = useTransform(
    smoothVelocity,
    velocityMapping.input,
    velocityMapping.output,
    { clamp: false }
  )

  const copyRef = useRef(null)
  const copyWidth = useElementWidth(copyRef)

  const directionFactor = useRef(1)
  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion) return

    let moveBy = directionFactor.current * baseVelocity * (delta / 1000)

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get()
    baseX.set(baseX.get() + moveBy)
  })

  const x = useTransform(baseX, (v) => {
    if (copyWidth === 0) return '0px'
    return `${wrap(-copyWidth, 0, v)}px`
  })

  const spans = Array.from({ length: numCopies }, (_, i) => (
    <span className={`shrink-0 ${className}`} key={i} ref={i === 0 ? copyRef : null}>
      {children}
    </span>
  ))

  return (
    <div className="relative overflow-hidden whitespace-nowrap select-none">
      <motion.div
        className="flex flex-nowrap will-change-transform"
        style={{ x: shouldReduceMotion ? 0 : x }}
      >
        {spans}
      </motion.div>
    </div>
  )
}

export default function ScrollVelocity({
  rows = [],
  className = '',
  velocity = 55,
}) {
  return (
    <div className={`w-full overflow-hidden ${className}`}>
      {rows.map((row, index) => (
        <VelocityTrack
          key={index}
          baseVelocity={index % 2 === 0 ? -velocity : velocity}
          className={row.className}
        >
          {row.text}&nbsp;
        </VelocityTrack>
      ))}
    </div>
  )
}
