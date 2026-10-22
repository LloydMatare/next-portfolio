'use client'

import { useEffect, useRef } from 'react'
import { animate, createScope, stagger } from 'animejs'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Cloud, Code2, Database, Github, GitBranch, Linkedin, MapPin, Server, Terminal } from 'lucide-react'

function DeploymentVisual() {
  const root = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!root.current || reducedMotion) return
    const scope = createScope({ root: root.current }).add(() => {
      animate('.pipeline-node', { translateY: [8, 0], opacity: [0, 1], delay: stagger(140), duration: 900, ease: 'out(3)' })
      animate('.signal-packet', { strokeDashoffset: [80, -240], delay: stagger(500), duration: 4200, ease: 'linear', loop: true })
      animate('.cloud-orbit', { rotate: '1turn', duration: 65000, ease: 'linear', loop: true })
    })
    const observer = new IntersectionObserver(([entry]) => {
      scope.execute(() => {
        for (const animation of scope.revertibles) {
          if ('pause' in animation && 'resume' in animation) {
            const playable = animation as { pause: () => void; resume: () => void }
            if (entry.isIntersecting) playable.resume()
            else playable.pause()
          }
        }
      })
    })
    observer.observe(root.current)
    return () => { observer.disconnect(); scope.revert() }
  }, [reducedMotion])

  return (
    <div className="deployment-visual" ref={root} aria-label="Illustration of a software deployment pipeline from source code to cloud infrastructure">
      <div className="visual-topline"><span><span className="status-dot" /> SYSTEM ARCHITECTURE</span><span>v.01</span></div>
      <div className="architecture">
        <div className="cloud-orbit orbit-one" /><div className="orbit-two" />
        <svg className="pipeline-connections" viewBox="0 0 480 350" fill="none" aria-hidden="true">
          <path d="M90 110 H180 Q240 110 240 175 M390 110 H300 Q240 110 240 175 M240 175 V255 Q240 280 170 280 H110 M240 175 V255 Q240 280 310 280 H370" className="connection-track" />
          <path d="M90 110 H180 Q240 110 240 175" className="signal-packet" />
          <path d="M390 110 H300 Q240 110 240 175" className="signal-packet" />
          <path d="M240 175 V255 Q240 280 170 280 H110" className="signal-packet" />
          <path d="M240 175 V255 Q240 280 310 280 H370" className="signal-packet" />
        </svg>
        <div className="pipeline-node source-node"><Code2 size={22} /><span>Application<small>Next.js / TypeScript</small></span></div>
        <div className="pipeline-node deploy-node"><GitBranch size={22} /><span>Delivery<small>Git / CI/CD</small></span></div>
        <div className="cloud-core"><Cloud size={45} strokeWidth={1.25} /><span>CLOUD</span><small>Built to scale</small></div>
        <div className="pipeline-node server-node"><Server size={21} /><span>Compute<small>Docker / Linux</small></span></div>
        <div className="pipeline-node database-node"><Database size={21} /><span>Data<small>Postgres / MongoDB</small></span></div>
        <div className="diagram-caption">CODE. CONNECT. DEPLOY.</div>
      </div>
      <div className="terminal-window">
        <div className="terminal-header"><span><Terminal size={13} /> deployment.sh</span><div><i /><i /><i /></div></div>
        <p><span className="terminal-prompt">~ $</span> deploy --environment production</p>
        <p className="terminal-muted"><Check size={13} /> Application built successfully</p>
        <p className="terminal-muted"><Check size={13} /> Infrastructure ready</p>
        <p className="terminal-success"><span className="status-dot" /> Ready for what&apos;s next.<span className="terminal-cursor">_</span></p>
      </div>
      <div className="visual-bottomline"><span>CONCEPTUAL DEPLOYMENT WORKFLOW</span><span className="visual-bars">▂ ▄ ▆ ▃ ▅</span></div>
    </div>
  )
}

export default function Hero() {
  return (
    <div className="hero-section">
      <div className="hero-glow" aria-hidden="true" />
      <div className="site-container hero-grid">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="hero-kicker"><span className="status-dot" /> SOFTWARE DEVELOPER & CLOUD ENGINEERING</div>
          <p className="hero-intro">Hi, I&apos;m Lloyd Matare.</p>
          <h1>Thoughtful code.<br /><span>Limitless</span><br />possibilities<span className="accent-period">.</span></h1>
          <p className="hero-description">I turn complex problems into intuitive software and dependable cloud solutions. From the first line of code to the infrastructure behind it.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">Explore my work <ArrowUpRight size={18} /></a>
            <a className="button-secondary" href="#contact">Let&apos;s build together <ArrowRight size={17} /></a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/LloydMatare" target="_blank" rel="noopener noreferrer" aria-label="Lloyd Matare on GitHub"><Github size={19} /></a>
            <a href="https://linkedin.com/in/lloydmatare" target="_blank" rel="noopener noreferrer" aria-label="Lloyd Matare on LinkedIn"><Linkedin size={19} /></a>
            <span className="social-divider" /><span><MapPin size={14} /> Harare, Zimbabwe</span>
          </div>
        </motion.div>
        <motion.div className="hero-art" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.15 }}>
          <DeploymentVisual />
        </motion.div>
      </div>
      <div className="site-container hero-baseline">
        <a href="#about"><ArrowDown size={15} /> SCROLL TO DISCOVER</a>
        <span>FROM INTERFACE TO INFRASTRUCTURE</span>
      </div>
      <div className="tech-strip"><div className="site-container tech-strip-inner"><span className="tech-strip-label">MY EVERYDAY TOOLKIT</span>{['TypeScript', 'React', 'Next.js', 'Node.js', 'AWS', 'Docker', 'Linux'].map(tech => <span key={tech}>{tech}</span>)}</div></div>
    </div>
  )
}
