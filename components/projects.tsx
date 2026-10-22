'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Box, Braces, Code2, Github, Layers, Loader2 } from 'lucide-react'
import type { VercelProjectWithDetails } from '@/lib/vercel'
import SectionHeading from './section-heading'

interface Project {
  title: string
  description: string
  technologies: string[]
  category: string
  github: string
  live: string
}

const fallbackProjects: Project[] = [
  { title: '3dimba', description: 'An interactive 3D web experience exploring the intersection of immersive visuals and modern web development.', technologies: ['TypeScript', 'Next.js', 'Three.js'], category: 'frontend', github: 'https://github.com/LloydMatare/3dimba', live: 'https://3dimba.vercel.app' },
  { title: 'Evolve', description: 'A modern TypeScript web application, developed with Next.js and deployed on Vercel.', technologies: ['TypeScript', 'Next.js', 'Vercel'], category: 'fullstack', github: 'https://github.com/LloydMatare/evolve', live: 'https://evolve-omega-two.vercel.app' },
  { title: 'Fiscal Gem', description: 'A financial management platform bringing business workflows into a focused digital experience.', technologies: ['TypeScript', 'Next.js'], category: 'fullstack', github: 'https://github.com/LloydMatare/fiscal-gem', live: 'https://fiscal-gem.vercel.app' },
  { title: 'Imbaa3D', description: 'An immersive 3D application built with TypeScript and Three.js for the web.', technologies: ['TypeScript', 'Three.js'], category: 'frontend', github: 'https://github.com/LloydMatare/imbaa3d', live: 'https://imbaa3d.vercel.app' },
  { title: 'Imbaai', description: 'Exploring AI-powered experiences with a modern, full-stack web application.', technologies: ['TypeScript', 'Next.js', 'AI'], category: 'fullstack', github: 'https://github.com/LloydMatare/imbaai', live: '' },
  { title: 'Dandaro', description: 'A full-stack application built with a TypeScript and Next.js foundation.', technologies: ['TypeScript', 'Next.js'], category: 'fullstack', github: 'https://github.com/LloydMatare/dandaro', live: '' },
]
const categories = [{ id: 'all', name: 'All work' }, { id: 'fullstack', name: 'Full stack' }, { id: 'frontend', name: 'Frontend' }, { id: 'backend', name: 'Backend' }, { id: 'mobile', name: 'Mobile' }, { id: 'tools', name: 'Tools' }]
const icons = [Box, Layers, Braces, Code2]
const PAGE_SIZE = 6

export default function Projects() {
  const [projects, setProjects] = useState(fallbackProjects)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [page, setPage] = useState(1)
  const results = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/projects', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Projects unavailable')
        return response.json()
      })
      .then((data: VercelProjectWithDetails[]) => {
        if (Array.isArray(data) && data.length) {
          setProjects(data.map(project => ({ title: project.name, description: project.description, technologies: project.technologies, category: project.category, github: project.githubUrl, live: project.liveUrl })))
        }
      })
      .catch(() => { /* Keep curated projects available when the API is offline. */ })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [])

  const filtered = projects.filter(project => filter === 'all' || project.category === filter)
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  function changePage(next: number) {
    setPage(Math.max(1, Math.min(next, totalPages)))
    results.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })
  }

  return (
    <div className="work-section section-space">
      <div className="site-container">
        <SectionHeading number="02" eyebrow="SELECTED WORK" title={<>Ideas turned into <span>working software.</span></>} description="A selection of web applications, business platforms, and experiments. Built with curiosity, delivered with care." />
        <div className="project-toolbar">
          <div className="project-filters" role="group" aria-label="Filter projects">
            {categories.filter(category => category.id === 'all' || projects.some(project => project.category === category.id)).map(category => (
              <button key={category.id} type="button" aria-pressed={filter === category.id} onClick={() => { setFilter(category.id); setPage(1) }} className={filter === category.id ? 'selected' : ''}>{category.name}</button>
            ))}
          </div>
          <span className="project-count" role="status">{loading && <Loader2 size={13} className="loading-icon" />} {String(filtered.length).padStart(2, '0')} projects</span>
        </div>
        <div ref={results} className="project-results" aria-busy={loading}>
          <AnimatePresence mode="wait">
            <motion.div key={`${filter}-${currentPage}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="project-grid">
              {visible.map((project, index) => {
                const Icon = icons[index % icons.length]
                return (
                  <article key={`${project.title}-${index}`} className={`project-card project-tone-${index % 3}`}>
                    <div className="project-art" aria-hidden="true">
                      <div className="project-art-grid" /><div className="project-orbit" /><div className="project-symbol"><Icon size={42} strokeWidth={1} /></div>
                      <span className="project-index">PROJECT / {String((currentPage - 1) * PAGE_SIZE + index + 1).padStart(2, '0')}</span>
                      <span className="project-category">{project.category === 'fullstack' ? 'FULL STACK' : project.category.toUpperCase()}</span>
                    </div>
                    <div className="project-body">
                      <h3>{project.title}</h3><p>{project.description}</p>
                      <div className="tag-list">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
                      <div className="project-links">
                        {project.live && project.live !== '#' && <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} live`}>View project <ArrowUpRight size={16} /></a>}
                        {project.github && project.github !== '#' && <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} source on GitHub`}><Github size={15} /> Source</a>}
                      </div>
                    </div>
                  </article>
                )
              })}
            </motion.div>
          </AnimatePresence>
          {!visible.length && <p className="empty-projects">No projects in this category yet. Explore the rest of my work above.</p>}
        </div>
        <div className="projects-bottom">
          <a className="text-link" href="https://github.com/LloydMatare" target="_blank" rel="noopener noreferrer"><Github size={17} /> More on GitHub <ArrowUpRight size={16} /></a>
          {totalPages > 1 && <div className="pagination"><button type="button" onClick={() => changePage(currentPage - 1)} disabled={currentPage === 1} aria-label="Previous project page"><ArrowLeft size={17} /></button><span>Page {currentPage} of {totalPages}</span><button type="button" onClick={() => changePage(currentPage + 1)} disabled={currentPage === totalPages} aria-label="Next project page"><ArrowRight size={17} /></button></div>}
        </div>
      </div>
    </div>
  )
}
