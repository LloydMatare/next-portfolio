'use client'

import React from 'react'
import { MotionConfig } from 'framer-motion'
import Header from '@/components/header'
import Footer from '@/components/footer'
import Hero from '@/components/hero'
import About from '@/components/about'
import Projects from '@/components/projects'
import Experience from '@/components/experience'
import Contact from '@/components/contacts'
import BackToTop from '@/components/back-to-top'

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
    <div className="portfolio">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <section id="home">
          <Hero />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="experience">
          <Experience />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Footer />
      <BackToTop />
    </div>
    </MotionConfig>
  )
}
