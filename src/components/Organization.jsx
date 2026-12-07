import { motion, useReducedMotion } from 'framer-motion'
import { Calendar, Camera, Users } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import EditorialHeader from './ui/EditorialHeader'
import SpotlightCard from './ui/SpotlightCard'
import {
  EASE_OUT,
  VIEWPORT_CONFIG,
  staggerContainer,
  staggerItem,
} from './ui/motionTokens'

export default function Organization() {
  const shouldReduceMotion = useReducedMotion()
  const org = portfolioData.organization

  return (
    <section
      id="organization"
      className="relative py-24 md:py-32 border-b border-white/10 bg-[#0A0A0A]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <EditorialHeader
          eyebrow={org.eyebrow}
          line1={org.titleLine1}
          line2={org.titleLine2}
        />

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.55, ease: EASE_OUT }}
        >
          <SpotlightCard>
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left: Role Metadata & Period (Asymmetric 5 cols) */}
              <div className="lg:col-span-5 p-7 sm:p-10 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#0E0E0E] flex flex-col justify-between gap-8">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <span className="inline-flex items-center gap-2 border border-white/10 bg-[#161616] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D49B4B]">
                      <Users className="w-3.5 h-3.5" />
                      COMMUNITY STEWARDSHIP
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A3A3A3]">
                      <Calendar className="w-3.5 h-3.5 text-[#D49B4B]" />
                      {org.period}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-[#F4F4F0]">
                    {org.role}
                  </h3>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#D49B4B]">
                    {org.organization}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/[0.08] flex items-center gap-3 text-xs text-[#A3A3A3]">
                  <span className="w-9 h-9 border border-white/10 bg-[#111111] flex items-center justify-center shrink-0">
                    <Camera className="w-4 h-4 text-[#D49B4B]" />
                  </span>
                  <span className="leading-relaxed">
                    Sustained multi-year commitment to event documentation, digital archiving, and cross-team operational support.
                  </span>
                </div>
              </div>

              {/* Right: Detailed Operational Impact (7 cols) */}
              <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5E5E5E] mb-6">
                  ( / OPERATIONAL IMPACT &amp; EXECUTION / )
                </p>

                <motion.ul
                  variants={staggerContainer}
                  initial={shouldReduceMotion ? 'visible' : 'hidden'}
                  whileInView="visible"
                  viewport={VIEWPORT_CONFIG}
                  className="space-y-5"
                >
                  {org.highlights.map((item, idx) => (
                    <motion.li
                      key={idx}
                      variants={staggerItem}
                      className="group flex items-start gap-4 pb-5 border-b border-white/[0.06] last:border-b-0 last:pb-0"
                    >
                      <span className="font-mono text-xs font-semibold text-[#D49B4B] mt-1 shrink-0">
                        0{idx + 1}
                      </span>
                      <p className="text-[15px] sm:text-base leading-[1.65] text-[#A3A3A3] group-hover:text-[#F4F4F0] transition-colors duration-150">
                        {item}
                      </p>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  )
}
