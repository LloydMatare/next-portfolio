'use client'

import { ArrowUpRight, MapPin } from 'lucide-react'
import SectionHeading, { Reveal } from './section-heading'

const experiences = [
  { period: '2023 — Present', title: 'Software Developer', company: 'Compulink', link: 'https://compulink.co.zw', description: 'Developing business software, web applications, and internal tools. Collaborating across teams to translate requirements into maintainable solutions and modern development workflows.', technologies: ['TypeScript', 'Next.js', 'React', 'Node.js', 'MongoDB'] },
  { period: '2019 — 2020', title: 'Web Monitoring / Software', company: 'Ministry of I.C.T / City Solve Enterprise', description: 'Monitored web systems and software infrastructure, supported deployments and testing, and documented technical processes. Helped keep systems running through technical support and maintenance.', technologies: ['System Monitoring', 'Deployment', 'Technical Support'] },
  { period: '2011 — 2012', title: 'Receptionist / Runner', company: 'City Solve Enterprise', description: 'Managed client inquiries, office communications, and document coordination. Built a foundation in clear communication, organization, and reliable team support.', technologies: ['Communication', 'Coordination', 'Administration'] },
]

export default function Experience() {
  return (
    <div className="section-space site-container">
      <SectionHeading number="03" eyebrow="THE JOURNEY SO FAR" title={<>Experience that <span>shapes the work.</span></>} description="A foundation in support and systems. A focus on building software that makes everyday work better." />
      <div className="experience-list">
        {experiences.map((experience, index) => (
          <Reveal key={experience.period} className="experience-row" delay={index * 0.06}>
            <div className="experience-period"><span className={index === 0 ? 'status-dot' : 'timeline-dot'} />{experience.period}{index === 0 && <small>CURRENT ROLE</small>}</div>
            <div className="experience-content">
              <h3>{experience.title}</h3>
              {experience.link ? <a className="company-link" href={experience.link} target="_blank" rel="noopener noreferrer">{experience.company}<ArrowUpRight size={16} /></a> : <p className="company-link">{experience.company}</p>}
              <p className="experience-description">{experience.description}</p>
              <div className="tag-list">{experience.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
            </div>
            <span className="experience-location"><MapPin size={13} /> Harare, Zimbabwe</span>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
