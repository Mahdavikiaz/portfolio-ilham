import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, Scale, ShieldCheck } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import ScrollVelocity from './ui/ScrollVelocity'
import BlurText from './ui/BlurText'
import { EASE_OUT } from './ui/motionTokens'

export default function Hero() {
  const [imageError, setImageError] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  const marqueeRows = [
    {
      text: portfolioData.marqueeRows.primary,
      className:
        'font-display text-2xl sm:text-4xl md:text-5xl font-bold uppercase tracking-[-0.02em] text-[#F4F4F0]/90 pr-6',
    },
    {
      text: portfolioData.marqueeRows.secondary,
      className:
        'font-display text-xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.02em] text-outline-gold pr-6',
    },
  ]

  return (
    <section
      id="top"
      className="relative pt-16 md:pt-[72px] border-b border-white/10 overflow-hidden bg-[#0A0A0A]"
    >
      {/* Subtle Architectural Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-60"
      />

      {/* Editorial Hero Stage */}
      <div className="relative max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Vertical Architectural Framing Lines */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 left-8 lg:left-10 w-px bg-white/[0.06] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 right-8 lg:right-10 w-px bg-white/[0.06] pointer-events-none"
        />

        {/* Top Architectural Metadata Strip */}
        <div className="relative z-20 pt-8 sm:pt-10 pb-4 flex flex-wrap items-center justify-between gap-4">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="inline-flex items-center gap-2.5 border border-white/10 bg-[#111111]/85 backdrop-blur-sm px-3.5 py-1.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#D49B4B]" />
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#F4F4F0]">
              BEKASI, WEST JAVA, INDONESIA
            </span>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
            className="inline-flex items-center gap-2 border border-[#D49B4B]/30 bg-[#111111]/85 backdrop-blur-sm px-3.5 py-1.5"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#D49B4B]" />
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#D49B4B]">
              OPEN FOR CORPORATE LEGAL &amp; COMPLIANCE
            </span>
          </motion.div>
        </div>

        {/* Main 2-Column Editorial Hero Composition */}
        <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end pt-4 lg:pt-6">
          {/* Left Column: Main Editorial Headline (7 cols on desktop, order-2 on mobile) */}
          <div className="lg:col-span-7 order-2 lg:order-1 pb-10 sm:pb-12 lg:pb-16">
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="font-mono text-[11px] sm:text-xs tracking-[0.16em] uppercase text-[#D49B4B] mb-4"
            >
              {portfolioData.profile.eyebrow}
            </motion.p>

            <h1 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.35rem] font-extrabold uppercase tracking-[-0.035em] leading-[0.98]">
              <span className="block text-[#F4F4F0]">
                <BlurText text={portfolioData.profile.headlineLine1} delay={0.04} />
              </span>
              <span className="block text-[#D49B4B] mt-1.5">
                <BlurText text={portfolioData.profile.headlineLine2} delay={0.04} />
              </span>
            </h1>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25, ease: EASE_OUT }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href={portfolioData.profile.cvDownloadPath}
                download={portfolioData.profile.cvFilename}
                className="group inline-flex items-center gap-3 bg-[#D49B4B] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] transition-all duration-150 ease-out hover:bg-[#e2aa5b] active:scale-[0.97]"
              >
                <span>DOWNLOAD CV</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-3 border border-white/15 bg-[#111111] px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#F4F4F0] transition-all duration-150 ease-out hover:border-[#D49B4B]/70 hover:bg-[#161616] hover:text-[#D49B4B] active:scale-[0.97]"
              >
                <span>CONTACT ME</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Half-Body Formal Studio Portrait (5 cols on desktop, order-1 on mobile) */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end items-end self-end">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
              className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[440px] h-[390px] sm:h-[470px] lg:h-[min(68vh,620px)] flex items-end justify-center overflow-hidden"
            >
              {/* Subtle Studio Backlight Halo so the black blazer separates crisply from #0A0A0A */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-[14%] bottom-[8%] rounded-full blur-2xl opacity-80"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(212, 155, 75, 0.22) 0%, rgba(255, 255, 255, 0.08) 42%, transparent 72%)',
                }}
              />

              {/* Subtle Architectural Portrait Frame Line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-6 bottom-0 border-t border-x border-white/[0.08]"
              />

              {!imageError ? (
                <img
                  key={portfolioData.profile.portraitPath}
                  src={portfolioData.profile.portraitPath}
                  alt="Ilham Purwanto, S.H. — Formal Studio Portrait"
                  onLoad={() => setImageError(false)}
                  onError={() => setImageError(true)}
                  className="relative z-10 w-full h-full object-contain object-bottom contrast-[1.05] brightness-[1.02] drop-shadow-[0_18px_36px_rgba(0,0,0,0.85)]"
                />
              ) : (
                <div className="relative z-10 w-full h-full border border-white/10 bg-[#111111] flex flex-col items-center justify-center">
                  <Scale className="w-16 h-16 text-[#D49B4B]/50 mb-4" strokeWidth={1.2} />
                  <span className="font-mono text-xs tracking-[0.22em] uppercase text-[#5E5E5E]">
                    ILHAM PURWANTO, S.H.
                  </span>
                </div>
              )}

              {/* Gentle Bottom Edge Blend into the Marquee Divider (keeps blazer crisp & visible) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 z-20 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/45 to-transparent"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Kinetic Dual-Layer Running Text (React Bits ScrollVelocity) across mid-lower Hero */}
      <div className="relative z-20 py-7 md:py-10 border-y border-white/10 bg-[#0D0D0D]">
        <ScrollVelocity rows={marqueeRows} velocity={48} className="space-y-2 md:space-y-3" />
      </div>

      {/* Integrated Editorial Split: Executive Summary */}
      <div className="relative z-20 bg-[#0A0A0A]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#5E5E5E] mb-2">
              ( / EXECUTIVE BRIEF / )
            </p>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.06em] text-[#F4F4F0]">
              {portfolioData.profile.name}
            </p>
            <p className="font-mono text-xs text-[#D49B4B] mt-1">
              University of Swadaya Gunung Jati
            </p>
          </div>

          <div className="lg:col-span-9">
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="text-base sm:text-lg leading-[1.7] text-[#A3A3A3] max-w-4xl"
            >
              {portfolioData.profile.summary}
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  )
}
