'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, MapPin, ExternalLink } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      title: "Founder & Lead Developer",
      company: "ZenVue",
      period: "2022 - Present",
      location: "Remote",
      description: [
        "Lead development of custom web applications for clients worldwide",
        "Built and manage a team of developers and designers",
        "Implemented agile development methodologies",
        "Delivered 50+ successful projects across various industries"
      ],
      technologies: ["Next.js", "React", "Node.js", "MongoDB", "AWS"],
      link: "https://zenvue.co.zw"
    },
    {
      title: "Senior Full Stack Developer",
      company: "TechCorp Solutions",
      period: "2020 - 2022",
      location: "Harare, Zimbabwe",
      description: [
        "Developed and maintained enterprise-level applications",
        "Mentored junior developers and conducted code reviews",
        "Optimized application performance leading to 40% faster load times",
        "Integrated third-party APIs and payment systems"
      ],
      technologies: ["Vue.js", "Express", "PostgreSQL", "Docker", "Redis"]
    },
    {
      title: "Full Stack Developer",
      company: "Digital Innovations",
      period: "2018 - 2020",
      location: "Harare, Zimbabwe",
      description: [
        "Built responsive web applications for various clients",
        "Collaborated with design teams to implement UI/UX designs",
        "Developed RESTful APIs and database architectures",
        "Participated in client meetings and project planning"
      ],
      technologies: ["React", "Python", "MongoDB", "Firebase", "Heroku"]
    }
  ]

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Work <span className="text-blue-600 dark:text-blue-400">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8" />
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            My professional journey through the tech industry, building experience 
            and expertise with each role.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative mb-12"
            >
              {/* Timeline line */}
              {index !== experiences.length - 1 && (
                <div className="absolute left-6 top-16 w-0.5 h-full bg-blue-200 dark:bg-blue-800" />
              )}
              
              <div className="flex items-start space-x-6">
                {/* Timeline dot */}
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <div className="flex-1 bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {exp.title}
                      </h3>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="font-semibold text-blue-600 dark:text-blue-400">
                          {exp.company}
                        </span>
                        {exp.link && (
                          <a
                            href={exp.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-blue-600 transition-colors"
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
                        <span className="text-blue-500 mr-2">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium"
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