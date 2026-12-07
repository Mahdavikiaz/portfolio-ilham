import { motion, useReducedMotion } from 'framer-motion'
import { Building2, Calendar, MapPin } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import EditorialHeader from './ui/EditorialHeader'
import SpotlightCard from './ui/SpotlightCard'
import {
  EASE_OUT,
  VIEWPORT_CONFIG,
  staggerContainer,
  staggerItem,
} from './ui/motionTokens'

export default function Experience() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="experience"
      className="relative py-24 md:py-32 border-b border-white/10 bg-[#0A0A0A]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <EditorialHeader
          eyebrow="( / PROFESSIONAL EXPERIENCE / )"
          line1="PROVEN LEGAL STRATEGY"
          line2="BACKED BY INSTITUTIONAL & FIRM EXPERIENCE"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {portfolioData.experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: EASE_OUT,
              }}
              className="h-full"
            >
              <SpotlightCard className="h-full p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  {/* Card Top Meta */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/[0.08]">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#D49B4B] font-semibold">
                        {exp.index} /
                      </span>
                      <span className="border border-[#D49B4B]/35 bg-[#D49B4B]/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D49B4B]">
                        {exp.badge}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] uppercase text-[#A3A3A3]">
                      <Calendar className="w-3.5 h-3.5 text-[#D49B4B]" />
                      {exp.period}
                    </span>
                  </div>

                  {/* Organization & Role */}
                  <div className="pt-6 pb-6 border-b border-white/[0.08]">
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] text-[#F4F4F0] leading-snug">
                      {exp.role}
                    </h3>
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#A3A3A3]">
                      <span className="inline-flex items-center gap-2 font-medium text-[#D49B4B]">
                        <Building2 className="w-4 h-4 shrink-0" />
                        {exp.organization}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5E5E5E]">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Key Responsibilities */}
                  <motion.ul
                    variants={staggerContainer}
                    initial={shouldReduceMotion ? 'visible' : 'hidden'}
                    whileInView="visible"
                    viewport={VIEWPORT_CONFIG}
                    className="pt-6 space-y-4"
                  >
                    {exp.responsibilities.map((item, i) => (
                      <motion.li
                        key={i}
                        variants={staggerItem}
                        className="flex items-start gap-3.5 text-[15px] leading-[1.65] text-[#A3A3A3]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 w-2 h-2 shrink-0 rotate-45 bg-[#D49B4B]"
                        />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>

                {/* Card Footer Line */}
                <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5E5E5E]">
                    SECTOR: {exp.sector}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D49B4B]">
                    VERIFIED RECORD
                  </span>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
