import { useState, useRef, useEffect } from 'react'
import { Check, Copy } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE_SNAPPY } from './motionTokens'

export default function CopyButton({
  value,
  label = 'Copy',
  copiedLabel = 'Copied to clipboard',
  className = '',
  variant = 'pill',
}) {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const handleCopy = async (e) => {
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea')
      textarea.value = value
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? copiedLabel : label}
        className={`group inline-flex items-center gap-2 border border-white/10 bg-[#161616] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F4F4F0] transition-all duration-150 ease-out hover:border-[#D49B4B]/60 hover:text-[#D49B4B] active:scale-[0.97] cursor-pointer ${
          variant === 'icon' ? 'px-2.5 py-2' : ''
        } ${className}`}
      >
        <span className="relative w-3.5 h-3.5 flex items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="check"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.15, ease: EASE_SNAPPY }}
                className="text-[#D49B4B]"
              >
                <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.15, ease: EASE_SNAPPY }}
              >
                <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
              </motion.span>
            )}
          </AnimatePresence>
        </span>
        {variant !== 'icon' && (
          <span>{copied ? 'COPIED' : label}</span>
        )}
      </button>

      <AnimatePresence>
        {copied && (
          <motion.span
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.18, ease: EASE_SNAPPY }}
            className="pointer-events-none absolute -top-9 right-0 z-30 whitespace-nowrap rounded-full border border-[#D49B4B]/40 bg-[#161616] px-3 py-1 font-mono text-[10px] tracking-[0.08em] text-[#D49B4B] shadow-lg"
          >
            {copiedLabel}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}
