'use client'

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Code2, Database, Smartphone, Server, Zap, X } from 'lucide-react'
import { useGsapFadeIn, useGsapStagger } from '@/hooks/use-gsap'
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogClose,
  DialogTitle,
} from '@/components/ui/dialog'

export default function About() {
  const sectionRef = useGsapFadeIn()
  const skillsRef = useGsapStagger('.skill-card', 0.1)

  const skills = [
    {
      category: "Frontend",
      icon: Code2,
      technologies: ["React", "Next.js", "TypeScript", "Electron", "Vue.js", "Tailwind CSS"]
    },
    {
      category: "Backend",
      icon: Server,
      technologies: ["Node.js", "Python", "Express", "Convex", "REST APIs"]
    },
    {
      category: "Database",
      icon: Database,
      technologies: ["MongoDB", "PostgreSQL", "Redis", "Firebase", "Mongoose"]
    },
    {
      category: "Mobile",
      icon: Smartphone,
      technologies: ["React Native", "iOS", "Android"]
    },
    {
      category: "DevOps",
      icon: Zap,
      technologies: ["Docker", "AWS", "Vercel", "CI/CD", "Linux"]
    }
  ]

  return (
    <section className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 dark:from-indigo-950/10 dark:to-purple-950/10 pointer-events-none" />
      <div className="container mx-auto px-6 relative">
        <div ref={sectionRef}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              About <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mb-8 rounded-full" />
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Passionate full-stack developer with expertise in modern web technologies
              and a track record of delivering high-quality digital solutions.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
            Building Digital Solutions
            </h3>
            <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>
                I specialize in creating software solutions that drive business growth
                and user engagement, with experience spanning web development, system monitoring,
                and IT support.
              </p>
              <p>
                Currently working as a Software Developer at Compulink, I build scalable
                applications using modern technologies like Next.js, React, Node.js, and TypeScript.
              </p>
              <p>
                My passion lies in solving complex problems through clean, efficient code and
                intuitive user interfaces that deliver real value to users.
              </p>
            </div>
          </motion.div>

          <div ref={skillsRef} className="grid grid-cols-2 gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(99,102,241,0.1)' }}
                className="skill-card bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100 dark:border-gray-700"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center mb-3">
                  <skill.icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {skill.category}
                </h4>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  {skill.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Exhibition Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Exhibition at the <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">New Parliament of Zimbabwe</span>
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Showcasing digital solutions and technology innovations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            { src: '/images/portfolio-1.jpeg', alt: 'Lloyd Matare at exhibition stand 1' },
            { src: '/images/portfolio-2.jpeg', alt: 'Lloyd Matare at exhibition stand 2' },
            { src: '/images/portfolio-3.jpeg', alt: 'Lloyd Matare at exhibition stand 3' },
          ].map((img, i) => (
            <Dialog key={img.src}>
              <DialogTrigger asChild>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  whileHover={{ y: -5 }}
                  className="group relative overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700 cursor-pointer"
                >
                  <div className="aspect-[4/3] relative">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-sm font-medium bg-black/50 px-3 py-1.5 rounded-full backdrop-blur-sm">
                      Click to view
                    </span>
                  </div>
                </motion.div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl bg-transparent border-none shadow-none p-0">
                <DialogTitle className="sr-only">{img.alt}</DialogTitle>
                <div className="relative w-full max-h-[85vh] rounded-2xl overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={1200}
                    height={900}
                    className="w-full h-auto object-contain rounded-2xl"
                  />
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  )
}
