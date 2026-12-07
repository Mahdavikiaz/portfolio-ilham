import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { GraduationCap, Calendar } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import EditorialHeader from './ui/EditorialHeader'
import SpotlightCard from './ui/SpotlightCard'
import { EASE_OUT, VIEWPORT_CONFIG } from './ui/motionTokens'

function AnimatedGpaCounter({ target = 3.4 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.4 })
  const shouldReduceMotion = useReducedMotion()
  const [display, setDisplay] = useState(shouldReduceMotion ? target.toFixed(2) : '0.00')

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplay(target.toFixed(2))
      return
    }
    if (!isInView) return

    let frameId
    const duration = 700
    const start = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay((eased * target).toFixed(2))
      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      } else {
        setDisplay(target.toFixed(2))
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [isInView, target, shouldReduceMotion])

  return <span ref={ref}>{display}</span>
}

export default function Education() {
  const shouldReduceMotion = useReducedMotion()
  const edu = portfolioData.education

  return (
    <section
      id="education"
      className="relative py-24 md:py-32 border-b border-white/10 bg-[#0A0A0A]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <EditorialHeader
          eyebrow={edu.eyebrow}
          line1={edu.titleLine1}
          line2={edu.titleLine2}
        />

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.55, ease: EASE_OUT }}
        >
          <SpotlightCard className="border-l-2 border-l-[#D49B4B]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left / Main Academic Details */}
              <div className="lg:col-span-8 p-7 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between gap-8">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-6">
                    <span className="inline-flex items-center gap-2 border border-[#D49B4B]/40 bg-[#D49B4B]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#D49B4B]">
                      <GraduationCap className="w-3.5 h-3.5" />
                      {edu.degree}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[#A3A3A3]">
                      <Calendar className="w-3.5 h-3.5 text-[#5E5E5E]" />
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[-0.025em] text-[#F4F4F0]">
                    {edu.institution}
                  </h3>
                  <p className="mt-4 text-base leading-[1.65] text-[#A3A3A3] max-w-2xl">
                    Completed undergraduate legal education with comprehensive training in statutory analysis, criminal procedure law, regulatory compliance, and structured legal research.
                  </p>
                </div>

                <div className="pt-6 border-t border-white/[0.08]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5E5E5E] mb-3">
                    ACADEMIC CONCENTRATION AREAS
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {edu.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="border border-white/10 bg-[#0A0A0A] px-3 py-1.5 font-mono text-[11px] text-[#A3A3A3]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right / Big Typographic GPA Badge */}
              <div className="lg:col-span-4 p-7 sm:p-10 lg:p-12 bg-[#0E0E0E] flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D49B4B]">
                    CUMULATIVE GPA
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5E5E5E]">
                    SCALE {edu.gpaScale}
                  </span>
                </div>

                <div className="my-8 lg:my-0">
                  <div className="font-display text-6xl sm:text-7xl lg:text-[4.75rem] font-extrabold tracking-[-0.04em] leading-none text-[#F4F4F0]">
                    <AnimatedGpaCounter target={edu.gpa} />
                  </div>
                  <div className="mt-2 font-mono text-sm tracking-[0.14em] text-[#5E5E5E]">
                    OUT OF {edu.gpaScale}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.08]">
                  <div className="w-full h-1.5 bg-white/[0.06] overflow-hidden">
                    <motion.div
                      initial={shouldReduceMotion ? { scaleX: 0.85 } : { scaleX: 0 }}
                      whileInView={{ scaleX: 0.85 }}
                      viewport={VIEWPORT_CONFIG}
                      transition={{ duration: 0.7, ease: EASE_OUT }}
                      style={{ transformOrigin: 'left' }}
                      className="h-full bg-[#D49B4B]"
                    />
                  </div>
                  <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A3A3A3]">
                    BACHELOR OF LAW (S.H.) • GRADUATED 2025
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  )
}
