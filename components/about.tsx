'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Code2, Database, Smartphone, Server, Zap } from 'lucide-react'

export default function About() {
  const skills = [
    {
      category: "Frontend",
      icon: Code2,
      technologies: ["React", "Next.js", "TypeScript", "Vue.js", "Tailwind CSS"]
    },
    {
      category: "Backend",
      icon: Server,
      technologies: ["Node.js", "Python", "Express", "FastAPI", "REST APIs"]
    },
    {
      category: "Database",
      icon: Database,
      technologies: ["MongoDB", "PostgreSQL", "Redis", "Firebase", "Mongoose"]
    },
    {
      category: "Mobile",
      icon: Smartphone,
      technologies: ["React Native", "Flutter", "iOS", "Android"]
    },
    {
      category: "DevOps",
      icon: Zap,
      technologies: ["Docker", "AWS", "Vercel", "CI/CD", "Linux"]
    }
  ]

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-blue-600 dark:text-blue-400">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8" />
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Passionate full-stack developer with expertise in modern web technologies 
            and a track record of delivering high-quality digital solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
              Building Digital Excellence
            </h3>
            <div className="space-y-4 text-gray-600 dark:text-gray-400">
              <p>
                As the founder of <strong className="text-blue-600 dark:text-blue-400">ZenVue</strong>, 
                I lead a team dedicated to creating exceptional digital experiences that drive business growth 
                and user engagement.
              </p>
              <p>
                With years of experience in full-stack development, I specialize in building scalable 
                applications using modern technologies like Next.js, React, Node.js, and MongoDB.
              </p>
              <p>
                My passion lies in solving complex problems through clean, efficient code and 
                intuitive user interfaces that deliver real value to users.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <skill.icon className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-3" />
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
          </motion.div>
        </div>
      </div>
    </section>
  )
}