import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { BookOpen, ArrowUpRight, X, FileText } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import EditorialHeader from './ui/EditorialHeader'
import SpotlightCard from './ui/SpotlightCard'
import { EASE_DRAWER, EASE_OUT, VIEWPORT_CONFIG } from './ui/motionTokens'

export default function Publication() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const pub = portfolioData.publication

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [drawerOpen])

  return (
    <section
      id="projects"
      className="relative py-24 md:py-32 border-b border-white/10 bg-[#0A0A0A]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <EditorialHeader
          eyebrow={pub.eyebrow}
          line1={pub.titleLine1}
          line2={pub.titleLine2}
        />

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="transition-transform duration-200 ease-out hover:-translate-y-0.5"
        >
          <SpotlightCard className="p-7 sm:p-10 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
              <div className="max-w-4xl space-y-6">
                {/* Category Badge & DOI */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 border border-[#D49B4B]/45 bg-[#D49B4B]/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#D49B4B]">
                    <BookOpen className="w-3.5 h-3.5" />
                    {pub.categoryBadge}
                  </span>
                  <span className="border border-white/10 bg-[#0A0A0A] px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] text-[#A3A3A3]">
                    DOI: {pub.doi}
                  </span>
                </div>

                {/* Publication Title */}
                <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold tracking-[-0.02em] leading-[1.28] text-[#F4F4F0]">
                  &ldquo;{pub.title}&rdquo;
                </h3>

                {/* Focus Tags */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  {pub.tags.map((tag, idx) => (
                    <span key={tag} className="inline-flex items-center gap-2.5">
                      <span className="border border-white/10 bg-[#0A0A0A] px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] text-[#A3A3A3]">
                        {tag}
                      </span>
                      {idx < pub.tags.length - 1 && (
                        <span aria-hidden="true" className="text-[#5E5E5E] text-xs">
                          •
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive Controls */}
              <div className="flex flex-wrap lg:flex-col items-start lg:items-end gap-3 shrink-0 pt-2 lg:pt-0">
                <a
                  href={pub.journalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 bg-[#D49B4B] px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] transition-all duration-150 ease-out hover:bg-[#e2aa5b] active:scale-[0.97]"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>READ JOURNAL</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="group inline-flex items-center gap-2.5 border border-white/15 bg-[#161616] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#F4F4F0] transition-all duration-150 ease-out hover:border-[#D49B4B]/60 hover:text-[#D49B4B] active:scale-[0.97] cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>PREVIEW ABSTRACT</span>
                </button>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>

      {/* Visual Abstract Preview Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-[70] flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              onClick={() => setDrawerOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="publication-drawer-title"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.36, ease: EASE_DRAWER }}
              className="relative z-10 w-full max-w-xl bg-[#0A0A0A] border-l border-white/10 h-full overflow-y-auto p-7 sm:p-10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D49B4B]">
                    ( / RESEARCH BRIEF &amp; SCOPE / )
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close research brief"
                    className="w-9 h-9 border border-white/10 bg-[#111111] flex items-center justify-center text-[#A3A3A3] hover:text-[#F4F4F0] hover:border-white/25 transition-colors duration-150 active:scale-[0.97] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="pt-8 space-y-6">
                  <span className="inline-block border border-[#D49B4B]/40 bg-[#D49B4B]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D49B4B]">
                    {pub.categoryBadge}
                  </span>

                  <h4
                    id="publication-drawer-title"
                    className="font-display text-xl sm:text-2xl font-bold leading-snug text-[#F4F4F0]"
                  >
                    {pub.title}
                  </h4>

                  <p className="text-[15px] leading-[1.7] text-[#A3A3A3]">
                    {pub.studyOverview.context}
                  </p>

                  <div className="pt-4 space-y-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5E5E5E]">
                      ANALYTICAL PILLARS
                    </p>
                    {pub.studyOverview.pillars.map((pillar, index) => (
                      <div
                        key={pillar.label}
                        className="border border-white/10 bg-[#111111] p-4 space-y-1.5"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[11px] text-[#D49B4B]">
                            0{index + 1} /
                          </span>
                          <span className="font-display text-sm font-semibold uppercase tracking-wide text-[#F4F4F0]">
                            {pillar.label}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed text-[#A3A3A3]">
                          {pillar.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={pub.journalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 bg-[#D49B4B] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] transition-all duration-150 ease-out hover:bg-[#e2aa5b] active:scale-[0.97]"
                >
                  <span>READ JOURNAL</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="border border-white/15 bg-[#111111] px-5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F4F0] hover:border-[#D49B4B]/60 hover:text-[#D49B4B] transition-colors duration-150 active:scale-[0.97] cursor-pointer"
                >
                  CLOSE BRIEF
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
