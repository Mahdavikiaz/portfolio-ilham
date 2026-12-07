import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  MapPin,
  Mail,
  Phone,
  ArrowUpRight,
  Send,
  CheckCircle2,
  Linkedin,
} from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import BlurText from './ui/BlurText'
import SpotlightCard from './ui/SpotlightCard'
import CopyButton from './ui/CopyButton'
import { EASE_OUT, EASE_SNAPPY, VIEWPORT_CONFIG } from './ui/motionTokens'

export default function Contact() {
  const shouldReduceMotion = useReducedMotion()
  const contact = portfolioData.contact

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const nextErrors = {}
    if (!formData.name.trim()) nextErrors.name = 'Name is required.'
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Valid email address is required.'
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Subject is required.'
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).'
    }
    return nextErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setSubmitted(true)
  }

  const handleOpenMailClient = () => {
    const mailtoSubject = encodeURIComponent(formData.subject || 'Portfolio Inquiry')
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )
    window.location.href = `mailto:${contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`
  }

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 border-b border-white/10 bg-[#0A0A0A]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Editorial Banner Headline */}
        <div className="text-center max-w-4xl mx-auto mb-16 md:mb-20">
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="font-mono text-[11px] sm:text-xs tracking-[0.16em] uppercase text-[#D49B4B] mb-5"
          >
            {contact.eyebrow}
          </motion.p>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-[-0.03em] leading-[1.08] text-[#F4F4F0]">
            <BlurText
              text={contact.headline}
              delay={0.03}
              className="justify-center"
            />
          </h2>
        </div>

        {/* Contact Grid: Direct Channels + Quick Message Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Direct Contact Cards (5 cols) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {/* Location Card */}
            <SpotlightCard className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5E5E5E]">
                    LOCATION
                  </span>
                  <p className="font-display text-base sm:text-lg font-semibold text-[#F4F4F0]">
                    {contact.location}
                  </p>
                </div>
                <span className="w-10 h-10 border border-white/10 bg-[#0A0A0A] flex items-center justify-center text-[#D49B4B] shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
              </div>
            </SpotlightCard>

            {/* Email Card */}
            <SpotlightCard className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5 min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5E5E5E]">
                    DIRECT EMAIL
                  </span>
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-center gap-2 font-display text-base sm:text-lg font-semibold text-[#F4F4F0] hover:text-[#D49B4B] transition-colors duration-150 truncate"
                  >
                    <Mail className="w-4 h-4 text-[#D49B4B] shrink-0" />
                    <span className="truncate">{contact.email}</span>
                  </a>
                </div>
                <CopyButton
                  value={contact.email}
                  label="COPY"
                  copiedLabel="Copied to clipboard"
                />
              </div>
            </SpotlightCard>

            {/* Phone / WhatsApp Card */}
            <SpotlightCard className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5E5E5E]">
                    PHONE / WHATSAPP
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href={contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-display text-base sm:text-lg font-semibold text-[#F4F4F0] hover:text-[#D49B4B] transition-colors duration-150"
                    >
                      <Phone className="w-4 h-4 text-[#D49B4B] shrink-0" />
                      <span>{contact.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
                <CopyButton
                  value={contact.phoneDisplay}
                  label="COPY"
                  copiedLabel="Copied to clipboard"
                />
              </div>
            </SpotlightCard>

            {/* LinkedIn Card */}
            <SpotlightCard className="p-6">
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5E5E5E]">
                    PROFESSIONAL NETWORK
                  </span>
                  <div className="flex items-center gap-2 font-display text-base sm:text-lg font-semibold text-[#F4F4F0] group-hover:text-[#D49B4B] transition-colors duration-150">
                    <Linkedin className="w-4 h-4 text-[#D49B4B]" />
                    <span>{contact.linkedinLabel}</span>
                  </div>
                </div>
                <span className="w-10 h-10 border border-white/10 bg-[#0A0A0A] flex items-center justify-center text-[#A3A3A3] group-hover:border-[#D49B4B]/60 group-hover:text-[#D49B4B] transition-colors duration-150">
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </SpotlightCard>
          </motion.div>

          {/* Right: Minimal Quick Message Form (7 cols) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="h-full p-7 sm:p-10">
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/[0.08]">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D49B4B]">
                    ( / DIRECT INQUIRY / )
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold uppercase tracking-[-0.02em] text-[#F4F4F0]">
                    SEND A MESSAGE
                  </h3>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5E5E5E]">
                  RESPONSE WITHIN 24H
                </span>
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: EASE_SNAPPY }}
                    className="py-10 text-center space-y-5"
                  >
                    <div className="w-12 h-12 mx-auto border border-[#D49B4B]/50 bg-[#D49B4B]/10 flex items-center justify-center text-[#D49B4B]">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-display text-xl font-bold uppercase text-[#F4F4F0]">
                        INQUIRY PREPARED
                      </h4>
                      <p className="text-sm text-[#A3A3A3] max-w-md mx-auto leading-relaxed">
                        Thank you, {formData.name}. Because this is a static portfolio site, click below to dispatch your prepared message via your email client, or copy{' '}
                        <span className="text-[#F4F4F0]">{contact.email}</span>.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={handleOpenMailClient}
                        className="inline-flex items-center gap-2 bg-[#D49B4B] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] hover:bg-[#e2aa5b] transition-colors duration-150 active:scale-[0.97] cursor-pointer"
                      >
                        <span>OPEN IN EMAIL CLIENT</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false)
                          setFormData({ name: '', email: '', subject: '', message: '' })
                        }}
                        className="border border-white/15 bg-[#0A0A0A] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#A3A3A3] hover:text-[#F4F4F0] hover:border-white/30 transition-colors duration-150 active:scale-[0.97] cursor-pointer"
                      >
                        WRITE ANOTHER
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#A3A3A3] mb-2"
                        >
                          YOUR NAME *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => {
                            setFormData({ ...formData, name: e.target.value })
                            if (errors.name) setErrors({ ...errors, name: '' })
                          }}
                          placeholder="e.g. Nadia Pratama"
                          className="w-full border border-white/10 bg-[#0A0A0A] px-4 py-3 text-sm text-[#F4F4F0] placeholder:text-[#5E5E5E] focus:outline-none focus:border-[#D49B4B] transition-colors duration-150"
                        />
                        {errors.name && (
                          <p className="mt-1.5 font-mono text-[11px] text-amber-400">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#A3A3A3] mb-2"
                        >
                          EMAIL ADDRESS *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => {
                            setFormData({ ...formData, email: e.target.value })
                            if (errors.email) setErrors({ ...errors, email: '' })
                          }}
                          placeholder="name@company.com"
                          className="w-full border border-white/10 bg-[#0A0A0A] px-4 py-3 text-sm text-[#F4F4F0] placeholder:text-[#5E5E5E] focus:outline-none focus:border-[#D49B4B] transition-colors duration-150"
                        />
                        {errors.email && (
                          <p className="mt-1.5 font-mono text-[11px] text-amber-400">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#A3A3A3] mb-2"
                      >
                        SUBJECT *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={formData.subject}
                        onChange={(e) => {
                          setFormData({ ...formData, subject: e.target.value })
                          if (errors.subject) setErrors({ ...errors, subject: '' })
                        }}
                        placeholder="Corporate Legal / Compliance / HR Operations Opportunity"
                        className="w-full border border-white/10 bg-[#0A0A0A] px-4 py-3 text-sm text-[#F4F4F0] placeholder:text-[#5E5E5E] focus:outline-none focus:border-[#D49B4B] transition-colors duration-150"
                      />
                      {errors.subject && (
                        <p className="mt-1.5 font-mono text-[11px] text-amber-400">
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#A3A3A3] mb-2"
                      >
                        MESSAGE *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) => {
                          setFormData({ ...formData, message: e.target.value })
                          if (errors.message) setErrors({ ...errors, message: '' })
                        }}
                        placeholder="Share role details, legal/compliance scope, or interview scheduling..."
                        className="w-full border border-white/10 bg-[#0A0A0A] px-4 py-3 text-sm text-[#F4F4F0] placeholder:text-[#5E5E5E] focus:outline-none focus:border-[#D49B4B] transition-colors duration-150 resize-none"
                      />
                      {errors.message && (
                        <p className="mt-1.5 font-mono text-[11px] text-amber-400">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#5E5E5E]">
                        DIRECT TO {contact.email}
                      </span>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2.5 bg-[#D49B4B] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] transition-all duration-150 ease-out hover:bg-[#e2aa5b] active:scale-[0.97] cursor-pointer"
                      >
                        <span>DISPATCH MESSAGE</span>
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
