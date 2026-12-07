// Emil Kowalski UI Motion Principles:
// - Custom snappy ease-out curves (never built-in sluggish ease-in)
// - GPU-composited properties only (transform & opacity)
// - Fast, purposeful, interruptible transitions

export const EASE_OUT = [0.22, 1, 0.36, 1]
export const EASE_SNAPPY = [0.16, 1, 0.3, 1]
export const EASE_DRAWER = [0.32, 0.72, 0, 1]

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.15,
}

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.05,
    },
  },
}

export const staggerItem = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: EASE_OUT,
    },
  },
}

export const sectionReveal = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASE_OUT,
    },
  },
}
