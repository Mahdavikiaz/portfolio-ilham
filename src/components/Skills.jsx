import { motion, useReducedMotion } from 'framer-motion'
import { portfolioData } from '../data/portfolioData'
import EditorialHeader from './ui/EditorialHeader'
import SpotlightCard from './ui/SpotlightCard'
import {
  EASE_OUT,
  VIEWPORT_CONFIG,
  staggerContainer,
  staggerItem,
} from './ui/motionTokens'

export default function Skills() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="skills"
      className="relative py-24 md:py-32 border-b border-white/10 bg-[#0A0A0A]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <EditorialHeader
          eyebrow="( / CORE COMPETENCIES / )"
          line1="FOCUSED LEGAL"
          line2="EXPERTISE & CAPABILITIES"
        />

        {/* 4-Column Architectural Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/10">
          {portfolioData.skills.map((column, colIdx) => (
            <motion.div
              key={column.number}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.5,
                delay: colIdx * 0.06,
                ease: EASE_OUT,
              }}
              className="border-r border-b border-white/10"
            >
              <SpotlightCard className="h-full border-0 p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  {/* Index & Category */}
                  <div className="pb-6 border-b border-white/[0.08]">
                    <span className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-[#D49B4B]">
                      {column.number}
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold uppercase tracking-[-0.015em] text-[#F4F4F0]">
                      {column.category}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#5E5E5E]">
                      {column.subtitle}
                    </p>
                  </div>

                  {/* Items or Languages */}
                  {column.items && (
                    <motion.ul
                      variants={staggerContainer}
                      initial={shouldReduceMotion ? 'visible' : 'hidden'}
                      whileInView="visible"
                      viewport={VIEWPORT_CONFIG}
                      className="pt-6 space-y-3"
                    >
                      {column.items.map((skill) => (
                        <motion.li
                          key={skill}
                          variants={staggerItem}
                          className="flex items-center gap-3 text-[15px] text-[#A3A3A3]"
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rotate-45 bg-[#D49B4B] shrink-0"
                          />
                          <span>{skill}</span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  )}

                  {column.languages && (
                    <motion.div
                      variants={staggerContainer}
                      initial={shouldReduceMotion ? 'visible' : 'hidden'}
                      whileInView="visible"
                      viewport={VIEWPORT_CONFIG}
                      className="pt-6 space-y-4"
                    >
                      {column.languages.map((lang) => (
                        <motion.div
                          key={lang.name}
                          variants={staggerItem}
                          className="border border-white/10 bg-[#0A0A0A] p-4 flex items-center justify-between"
                        >
                          <span className="font-display text-sm font-semibold uppercase tracking-wide text-[#F4F4F0]">
                            {lang.name}
                          </span>
                          <span className="border border-[#D49B4B]/40 bg-[#D49B4B]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D49B4B]">
                            {lang.level}
                          </span>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </div>

                <div className="mt-8 pt-4 border-t border-white/[0.06]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5E5E5E]">
                    {column.items
                      ? `${column.items.length} COMPETENCIES`
                      : `${column.languages.length} LANGUAGES`}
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
