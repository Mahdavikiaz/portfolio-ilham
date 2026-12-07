import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowDown, Menu, X } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import { EASE_DRAWER, EASE_OUT, EASE_SNAPPY } from './ui/motionTokens'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = portfolioData.navigation.map((item) => item.id)
    const observers = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id)
            }
          })
        },
        { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((obs) => obs.disconnect())
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-[#0A0A0A]/85 backdrop-blur-md border-white/10'
            : 'bg-[#0A0A0A]/60 backdrop-blur-sm border-white/[0.06]'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 h-16 md:h-[72px] flex items-center justify-between gap-4">
          {/* Left: Monogram & Name */}
          <a
            href="#top"
            className="group inline-flex items-center gap-3 shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D49B4B]"
          >
            <span className="w-8 h-8 border border-[#D49B4B]/60 bg-[#111111] flex items-center justify-center font-mono text-[11px] font-semibold tracking-wider text-[#D49B4B] transition-colors duration-150 group-hover:bg-[#D49B4B] group-hover:text-[#0A0A0A]">
              {portfolioData.profile.monogram}
            </span>
            <span className="font-display text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F4F4F0]">
              {portfolioData.profile.name}
            </span>
          </a>

          {/* Center: Desktop Pill Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center border border-white/10 bg-[#111111]/85 rounded-full px-1.5 py-1"
          >
            {portfolioData.navigation.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative px-3.5 py-1.5 rounded-full font-mono text-[11px] tracking-[0.14em] uppercase transition-colors duration-150 ${
                    isActive
                      ? 'text-[#0A0A0A]'
                      : 'text-[#A3A3A3] hover:text-[#F4F4F0]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-full bg-[#D49B4B]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              )
            })}
          </nav>

          {/* Right: Quick Action & Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={portfolioData.profile.cvDownloadPath}
              download={portfolioData.profile.cvFilename}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 font-mono text-[11px] tracking-[0.12em] uppercase text-[#A3A3A3] hover:text-[#D49B4B] transition-colors duration-150 active:scale-[0.97]"
            >
              <span>DOWNLOAD CV</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 border border-[#D49B4B]/50 bg-[#111111] px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[#F4F4F0] transition-all duration-150 ease-out hover:border-[#D49B4B] hover:bg-[#D49B4B] hover:text-[#0A0A0A] active:scale-[0.97]"
            >
              <span>GET IN TOUCH</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-white/10 bg-[#111111] text-[#F4F4F0] hover:border-[#D49B4B]/60 hover:text-[#D49B4B] transition-colors duration-150 active:scale-[0.97] cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: EASE_DRAWER }}
              className="absolute top-0 right-0 bottom-0 w-full max-w-sm bg-[#0A0A0A] border-l border-white/10 flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 border border-[#D49B4B]/60 bg-[#111111] flex items-center justify-center font-mono text-[11px] font-semibold text-[#D49B4B]">
                      {portfolioData.profile.monogram}
                    </span>
                    <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F4F0]">
                      NAVIGATION
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-9 h-9 border border-white/10 bg-[#111111] flex items-center justify-center text-[#A3A3A3] hover:text-[#F4F4F0] hover:border-white/25 transition-colors duration-150 active:scale-[0.97] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col divide-y divide-white/[0.06]">
                  {portfolioData.navigation.map((item, idx) => (
                    <motion.a
                      key={item.id}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: 0.05 + idx * 0.03,
                        ease: EASE_SNAPPY,
                      }}
                      className="group py-4 flex items-center justify-between font-display text-lg font-semibold uppercase tracking-[-0.02em] text-[#F4F4F0] hover:text-[#D49B4B] transition-colors duration-150"
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[11px] text-[#5E5E5E] group-hover:text-[#D49B4B]">
                          0{idx + 1} /
                        </span>
                        {item.label}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#5E5E5E] group-hover:text-[#D49B4B] group-hover:translate-x-1 transition-all duration-150" />
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
                <a
                  href={portfolioData.profile.cvDownloadPath}
                  download={portfolioData.profile.cvFilename}
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#D49B4B] px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] transition-transform duration-150 active:scale-[0.97]"
                >
                  <span>DOWNLOAD CV</span>
                  <ArrowDown className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 border border-white/15 bg-[#111111] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-[#F4F4F0] transition-transform duration-150 active:scale-[0.97]"
                >
                  <span>GET IN TOUCH</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
