'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Command, Menu, X } from 'lucide-react'
import ThemeToggle from './theme-toggle'

const navigation = [
  { name: 'Overview', id: 'home' },
  { name: 'Expertise', id: 'about' },
  { name: 'Work', id: 'projects' },
  { name: 'Journey', id: 'experience' },
  { name: 'Contact', id: 'contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const menuButton = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  useEffect(() => {
    let frame = 0
    const update = () => {
      const current = [...navigation].reverse().find(({ id }) => {
        const section = document.getElementById(id)
        return section && section.getBoundingClientRect().top <= 180
      })
      setActive(current?.id ?? 'home')
      frame = 0
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    menu.current?.querySelector<HTMLAnchorElement>('a')?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth >= 1000) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header className="site-header">
      <motion.div className="reading-progress" style={{ scaleX: reducedMotion ? scrollYProgress : progress }} />
      <nav className="nav-dock" aria-label="Main navigation">
        <a href="#home" className="brand" aria-label="Lloyd Matare — home">
          <span className="brand-mark"><Command size={19} /></span>
          <span>lloyd<span className="brand-dot">.</span><span className="brand-surname">matare</span></span>
        </a>
        <div className="desktop-nav">
          {navigation.map(({ name, id }) => (
            <a key={id} href={`#${id}`} className={`nav-link ${active === id ? 'is-active' : ''}`} aria-current={active === id ? 'location' : undefined}>
              {active === id && <motion.span className="nav-active" layoutId="nav-indicator" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span>{name}</span>
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <ThemeToggle />
          <a className="nav-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={16} /></a>
          <button ref={menuButton} type="button" className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div ref={menu} id="mobile-navigation" className="mobile-nav" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
              <p className="eyebrow">Explore the portfolio</p>
              {navigation.map(({ name, id }, index) => (
                <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'location' : undefined}>
                  <span><small>0{index + 1}</small>{name}</span><ArrowUpRight size={18} />
                </a>
              ))}
              <div className="mobile-nav-note"><span className="status-dot" /> Software development & cloud engineering</div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
