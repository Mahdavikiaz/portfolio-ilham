import { motion, useReducedMotion } from 'framer-motion'
import { EASE_OUT } from './motionTokens'

export default function BlurText({
  text = '',
  delay = 0.04,
  className = '',
  animateBy = 'words',
  direction = 'bottom',
  as: Component = 'span',
}) {
  const shouldReduceMotion = useReducedMotion()
  const elements = animateBy === 'words' ? text.split(' ') : text.split('')

  if (shouldReduceMotion) {
    return <Component className={className}>{text}</Component>
  }

  const yOffset = direction === 'top' ? -14 : 14

  return (
    <Component className={`inline-flex flex-wrap ${className}`}>
      {elements.map((segment, index) => (
        <motion.span
          key={`${segment}-${index}`}
          initial={{ opacity: 0, y: yOffset, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.5,
            delay: index * delay,
            ease: EASE_OUT,
          }}
          className="inline-block will-change-transform"
        >
          {segment}
          {animateBy === 'words' && index < elements.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </Component>
  )
}
