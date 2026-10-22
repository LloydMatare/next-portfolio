'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()

  useMotionValueEvent(scrollY, 'change', position => setVisible(position > 480))

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(window.scrollY > 480))
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#home"
          className="floating-back-top"
          aria-label="Back to top"
          title="Back to top"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
        >
          <svg viewBox="0 0 52 52" className="back-top-progress" fill="none" aria-hidden="true">
            <circle cx="26" cy="26" r="23" className="back-top-track" />
            <motion.circle cx="26" cy="26" r="23" style={{ pathLength: scrollYProgress }} className="back-top-indicator" />
          </svg>
          <ArrowUp size={19} aria-hidden="true" />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
