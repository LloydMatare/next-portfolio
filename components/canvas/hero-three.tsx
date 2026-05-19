'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react'
import gsap from 'gsap'
import ThreeBackground from './three-background'

export default function HeroThree() {
  const textRef = useRef<HTMLDivElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const socialRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.fromTo(textRef.current, { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 1 })
      .fromTo(taglineRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
      .fromTo(subtitleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
      .fromTo(ctaRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
      .fromTo(socialRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
  }, [])

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ThreeBackground />

      <div className="relative z-10 container mx-auto px-6 text-center">
        <div ref={textRef} className="max-w-4xl mx-auto" style={{ opacity: 0 }}>
          <motion.h1
            className="text-5xl md:text-8xl font-bold mb-6"
            whileHover={{ scale: 1.02 }}
          >
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Lloyd Matare
            </span>
          </motion.h1>
        </div>

        <p
          ref={taglineRef}
          className="text-xl md:text-3xl text-gray-600 dark:text-gray-300 mb-6 font-light"
          style={{ opacity: 0 }}
        >
          Full Stack Developer
        </p>

        <p
          ref={subtitleRef}
          className="text-lg md:text-xl text-gray-500 dark:text-gray-400 mb-12 max-w-2xl mx-auto font-light"
          style={{ opacity: 0 }}
        >
          Software Developer at Compulink. Passionate about building scalable solutions
          and crafting exceptional digital experiences.
        </p>

        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          style={{ opacity: 0 }}
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(99,102,241,0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-full font-semibold shadow-lg transition-shadow"
          >
            Get In Touch
          </motion.a>

          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-full font-semibold backdrop-blur-sm bg-white/10 dark:bg-black/10 hover:bg-white/20 dark:hover:bg-white/10 transition-all"
          >
            View My Work
          </motion.a>
        </div>

        <div
          ref={socialRef}
          className="flex justify-center space-x-6 mb-16"
          style={{ opacity: 0 }}
        >
          {[
            { icon: Github, href: 'https://github.com/LloydMatare', label: 'GitHub' },
            { icon: Linkedin, href: 'https://linkedin.com/in/lloydmatare', label: 'LinkedIn' },
            { icon: Mail, href: 'mailto:lloydsmatare@gmail.com', label: 'Email' },
          ].map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -4, boxShadow: '0 0 20px rgba(99,102,241,0.3)' }}
              whileTap={{ scale: 0.9 }}
              className="p-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full shadow-sm hover:shadow-md transition-all text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              <social.icon size={24} />
            </motion.a>
          ))}
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="text-gray-400 dark:text-gray-500" size={24} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
