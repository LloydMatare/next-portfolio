'use client'

import { motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <motion.button
      type="button"
      className="theme-toggle"
      aria-label="Toggle light and dark theme"
      title="Switch between light and dark themes"
      onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')}
      whileTap={{ scale: 0.92 }}
    >
      <Sun className="theme-icon-sun" size={18} aria-hidden="true" />
      <Moon className="theme-icon-moon" size={18} aria-hidden="true" />
    </motion.button>
  )
}
