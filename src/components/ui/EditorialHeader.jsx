import { motion, useReducedMotion } from 'framer-motion'
import BlurText from './BlurText'
import { EASE_OUT, VIEWPORT_CONFIG } from './motionTokens'

export default function EditorialHeader({
  eyebrow,
  line1,
  line2,
  line1Color = 'text-[#F4F4F0]',
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className={`mb-14 md:mb-18 ${className}`}>
      <motion.p
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className="font-mono text-[11px] sm:text-xs tracking-[0.16em] uppercase text-[#D49B4B] mb-5"
      >
        {eyebrow}
      </motion.p>

      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold uppercase tracking-[-0.03em] leading-[1.04]">
        <span className={`block ${line1Color}`}>
          <BlurText text={line1} delay={0.035} />
        </span>
        {line2 && (
          <span className="block text-[#5E5E5E] mt-1 md:mt-2 md:pl-12 lg:pl-20">
            <BlurText text={line2} delay={0.035} />
          </span>
        )}
      </h2>
    </div>
  )
}
