'use client'

import Image from 'next/image'
import { ArrowUpRight, Cloud, Code2, Database, Smartphone } from 'lucide-react'
import SectionHeading, { Reveal } from './section-heading'
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from './ui/dialog'

const expertise = [
  { icon: Code2, number: '01', title: 'Software development', description: 'Responsive interfaces and maintainable applications, built around the people who use them.', technologies: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'REST APIs'] },
  { icon: Cloud, number: '02', title: 'Cloud & delivery', description: 'Connecting application code to reliable infrastructure with repeatable deployment workflows.', technologies: ['AWS', 'Azure', 'Docker', 'Linux', 'CI/CD', 'Vercel', 'Git'] },
  { icon: Database, number: '03', title: 'Data & backend systems', description: 'Thoughtful APIs and data layers that keep business applications connected and dependable.', technologies: ['PostgreSQL', 'MongoDB', 'Redis', 'Firebase', 'Express', 'Convex'] },
  { icon: Smartphone, number: '04', title: 'Cross-platform experiences', description: 'Bringing consistent, useful experiences to the web, desktop, and mobile.', technologies: ['React Native', 'Electron', 'Vue.js', 'Tailwind CSS'] },
]

export default function About() {
  return (
    <div className="section-space site-container">
      <SectionHeading number="01" eyebrow="THE ENGINEERING MINDSET" title={<>Good software goes <span>beyond the screen.</span></>} description="I connect the dots between polished interfaces, robust backend systems, and the infrastructure that keeps everything running." />
      <div className="about-intro">
        <Reveal><p>I&apos;m a software developer at <a href="https://compulink.co.zw" target="_blank" rel="noopener noreferrer">Compulink <ArrowUpRight size={14} /></a>, based in Harare. My work spans business applications, internal tools, system monitoring, and technical support.</p></Reveal>
        <Reveal delay={0.1}><p>I enjoy turning complex requirements into simple, useful experiences. My approach combines clean code, practical architecture, and a cloud-focused mindset—from development through deployment.</p></Reveal>
      </div>
      <div className="expertise-grid">
        {expertise.map(({ icon: Icon, number, title, description, technologies }, index) => (
          <Reveal key={title} delay={index * 0.07} className="expertise-card">
            <div className="card-top"><span className="icon-tile"><Icon size={23} strokeWidth={1.5} /></span><span className="card-number">{number}</span></div>
            <h3>{title}</h3><p>{description}</p>
            <div className="tag-list">{technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
          </Reveal>
        ))}
      </div>
      <div className="gallery-heading"><div><p className="eyebrow">BEYOND THE KEYBOARD</p><h3>Technology, out in the world.</h3></div><p>Showcasing digital solutions at the<br />New Parliament of Zimbabwe.</p></div>
      <div className="exhibition-grid">
        {[1, 2, 3].map((number) => (
          <Dialog key={number}>
            <DialogTrigger asChild>
              <button className="exhibition-image" aria-label={`View exhibition photograph ${number}`}>
                <Image src={`/images/portfolio-${number}.jpeg`} alt={`Lloyd Matare showcasing technology at the New Parliament of Zimbabwe, photograph ${number}`} fill sizes="(max-width: 600px) 100vw, 33vw" />
                <span>Exhibition / 0{number}<ArrowUpRight size={18} /></span>
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl border border-white/15 bg-[#0d1621] p-3 text-white">
              <DialogTitle className="sr-only">Exhibition at the New Parliament of Zimbabwe — photograph {number}</DialogTitle>
              <Image src={`/images/portfolio-${number}.jpeg`} alt={`Lloyd Matare at the exhibition, photograph ${number}`} width={1200} height={900} className="max-h-[80vh] w-full object-contain" />
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </div>
  )
}
