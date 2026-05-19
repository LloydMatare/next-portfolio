'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, Eye, Loader2, ChevronLeft, ChevronRight } from 'lucide-react'
import { useGsapStagger } from '@/hooks/use-gsap'
import type { VercelProjectWithDetails } from '@/lib/vercel'

const ITEMS_PER_PAGE = 6

const fallbackProjects = [
  {
    title: "3dimba",
    description: "Interactive 3D web experience built with Three.js and Next.js",
    image: "/api/placeholder/600/400",
    technologies: ["TypeScript", "Next.js", "Three.js"],
    category: "frontend",
    github: "https://github.com/LloydMatare/3dimba",
    live: "https://3dimba.vercel.app",
    featured: true,
    source: 'vercel' as const,
  },
  {
    title: "Evolve",
    description: "Modern web application deployed on Vercel with TypeScript",
    image: "/api/placeholder/600/400",
    technologies: ["TypeScript", "Next.js"],
    category: "fullstack",
    github: "https://github.com/LloydMatare/evolve",
    live: "https://evolve-omega-two.vercel.app",
    featured: true,
    source: 'vercel' as const,
  },
  {
    title: "Fiscal Gem",
    description: "Financial management platform built with Next.js",
    image: "/api/placeholder/600/400",
    technologies: ["TypeScript", "Next.js"],
    category: "fullstack",
    github: "https://github.com/LloydMatare/fiscal-gem",
    live: "https://fiscal-gem.vercel.app",
    featured: false,
    source: 'vercel' as const,
  },
  {
    title: "Imbaa3D",
    description: "3D web application with immersive user experiences",
    image: "/api/placeholder/600/400",
    technologies: ["TypeScript", "Three.js"],
    category: "frontend",
    github: "https://github.com/LloydMatare/imbaa3d",
    live: "https://imbaa3d.vercel.app",
    featured: false,
    source: 'vercel' as const,
  },
  {
    title: "Imbaai",
    description: "AI-powered application built with modern web technologies",
    image: "/api/placeholder/600/400",
    technologies: ["TypeScript", "Next.js", "AI"],
    category: "fullstack",
    github: "https://github.com/LloydMatare/imbaai",
    live: "#",
    featured: false,
    source: 'vercel' as const,
  },
  {
    title: "Dandaro",
    description: "Full-stack TypeScript application",
    image: "/api/placeholder/600/400",
    technologies: ["TypeScript", "Next.js"],
    category: "fullstack",
    github: "https://github.com/LloydMatare/dandaro",
    live: "#",
    featured: false,
    source: 'vercel' as const,
  },
]

interface ProjectCard {
  title: string
  description: string
  image: string
  technologies: string[]
  category: string
  github: string
  live: string
  featured: boolean
}

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const [page, setPage] = useState(1)
  const [vercelProjects, setVercelProjects] = useState<VercelProjectWithDetails[]>([])
  const [loading, setLoading] = useState(true)
  const [direction, setDirection] = useState(0)
  const staggerRef = useGsapStagger('.project-card', 0.1)

  useEffect(() => {
    fetch('/api/projects')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setVercelProjects(data)
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const projects: ProjectCard[] = loading
    ? []
    : vercelProjects.length > 0
      ? vercelProjects.map((p) => ({
          title: p.name,
          description: p.description,
          image: '/api/placeholder/600/400',
          technologies: p.technologies,
          category: p.category,
          github: p.githubUrl,
          live: p.liveUrl,
          featured: false,
        }))
      : fallbackProjects

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'fullstack', name: 'Full Stack' },
    { id: 'frontend', name: 'Frontend' },
    { id: 'backend', name: 'Backend' },
    { id: 'mobile', name: 'Mobile' },
  ]

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter((project) => project.category === filter)

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / ITEMS_PER_PAGE))
  const safePage = Math.min(page, totalPages)
  const paginatedProjects = filteredProjects.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  )

  const goToPage = (p: number) => {
    setDirection(p > safePage ? 1 : -1)
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const pageVariants = {
    enter: (dir: number) => ({ opacity: 0, x: dir * 80 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir * -80 }),
  }

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mb-8 rounded-full" />
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
            Real projects deployed on Vercel — live and production-ready.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  filter === category.id
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </motion.div>

        {loading && (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
          </div>
        )}

        {!loading && filteredProjects.length === 0 && (
          <p className="text-center text-gray-500 dark:text-gray-400 py-20">
            No projects found in this category.
          </p>
        )}

        <div ref={staggerRef}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={safePage}
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {paginatedProjects.map((project, index) => (
                <motion.div
                  key={project.title + index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="project-card bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group border border-gray-100 dark:border-gray-700"
                >
                  <div className="relative overflow-hidden">
                    <div className="w-full h-48 bg-gradient-to-br from-indigo-400 via-purple-500 to-pink-500 flex items-center justify-center">
                      <Eye className="w-12 h-12 text-white opacity-20" />
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center space-x-4">
                      {project.github && project.github !== '#' && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-white rounded-full text-gray-900 hover:scale-110 transition-transform"
                        >
                          <Github size={20} />
                        </a>
                      )}
                      {project.live && project.live !== '#' && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-white rounded-full text-gray-900 hover:scale-110 transition-transform"
                        >
                          <ExternalLink size={20} />
                        </a>
                      )}
                    </div>

                    {project.featured && (
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-sm font-medium rounded-full shadow-lg">
                          Featured
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-lg text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex space-x-4">
                      {project.github && project.github !== '#' && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm"
                        >
                          <Github size={16} />
                          <span>Code</span>
                        </a>
                      )}
                      {project.live && project.live !== '#' && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm"
                        >
                          <ExternalLink size={16} />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 mt-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => goToPage(safePage - 1)}
              disabled={safePage <= 1}
              className="p-2.5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 disabled:opacity-30 disabled:cursor-not-allowed hover:text-indigo-600 dark:hover:text-indigo-400 transition-all"
            >
              <ChevronLeft size={18} />
            </motion.button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <motion.button
                key={p}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => goToPage(p)}
                className={`w-10 h-10 rounded-xl text-sm font-medium transition-all ${
                  p === safePage
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/25'
                    : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400'
                }`}
              >
                {p}
              </motion.button>
            ))}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => goToPage(safePage + 1)}
              disabled={safePage >= totalPages}
              className="p-2.5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 disabled:opacity-30 disabled:cursor-not-allowed hover:text-indigo-600 dark:hover:text-indigo-400 transition-all"
            >
              <ChevronRight size={18} />
            </motion.button>
          </div>
        )}
      </div>
    </section>
  )
}
