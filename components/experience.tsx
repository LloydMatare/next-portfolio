'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, MapPin, ExternalLink } from 'lucide-react'
import { useGsapFadeIn } from '@/hooks/use-gsap'

export default function Experience() {
  const sectionRef = useGsapFadeIn()

  const experiences = [
    {
      title: "Software Developer",
      company: "Compulink",
      period: "2023 - Present",
      location: "Harare, Zimbabwe",
      description: [
        "Developing and maintaining software solutions for business clients",
        "Building web applications and internal tools",
        "Collaborating with cross-functional teams to deliver projects",
        "Implementing modern development practices and workflows"
      ],
      technologies: ["TypeScript", "Next.js", "React", "Node.js", "MongoDB"],
      link: "https://compulink.co.zw",
    },
    {
      title: "Web Monitoring / Software",
      company: "Ministry of I.C.T / City Solve Enterprise",
      period: "2019 - 2020",
      location: "Harare, Zimbabwe",
      description: [
        "Monitored web systems and software infrastructure",
        "Provided technical support and system maintenance",
        "Assisted with software deployment and testing",
        "Documented technical processes and procedures"
      ],
      technologies: ["Web Technologies", "System Monitoring", "Technical Support"],
      link: undefined,
    },
    {
      title: "Receptionist / Runner",
      company: "City Solve Enterprise",
      period: "2011 - 2012",
      location: "Harare, Zimbabwe",
      description: [
        "Managed front desk operations and client inquiries",
        "Coordinated office communications and document handling",
        "Provided administrative support to the team",
        "Maintained organized filing and record systems"
      ],
      technologies: ["Office Administration", "Communication", "Organization"],
      link: undefined,
    }
  ]

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div ref={sectionRef}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Work <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Experience</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mb-8 rounded-full" />
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              My professional journey through the tech industry, building experience
              and expertise with each role.
            </p>
          </motion.div>
        </div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative mb-12"
            >
              {index !== experiences.length - 1 && (
                <div className="absolute left-6 top-16 w-0.5 h-full bg-gradient-to-b from-indigo-400 to-purple-500" />
              )}

              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0 relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="flex-1 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all border border-gray-100 dark:border-gray-700 hover:border-indigo-100 dark:hover:border-indigo-900">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {exp.title}
                      </h3>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="font-semibold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                          {exp.company}
                        </span>
                        {exp.link && (
                          <a
                            href={exp.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-indigo-600 transition-colors"
                          >
                            <ExternalLink size={16} />
                          </a>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 mt-2 md:mt-0 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Calendar size={16} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin size={16} />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <ul className="text-gray-600 dark:text-gray-400 mb-4 space-y-2">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-indigo-500 mr-2">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
