'use client'

import { useState } from 'react'
import { Pause, Play } from 'lucide-react'

const toolkit = [
  'TypeScript', 'React', 'Next.js', 'Node.js', 'AWS', 'Azure', 'Docker', 'Linux',
  'Adobe Photoshop', 'Adobe XD', 'Figma', 'Canva', 'React Native', 'Python', 'Django', 'Flask',
]

export default function ToolkitCarousel() {
  const [paused, setPaused] = useState(false)

  return (
    <div className="tech-strip">
      <div className="site-container tech-strip-inner">
        <div className="toolkit-label-group">
          <span className="tech-strip-label" id="toolkit-heading">MY EVERYDAY TOOLKIT</span>
          <button
            className="toolkit-pause"
            type="button"
            aria-label={paused ? 'Resume toolkit animation' : 'Pause toolkit animation'}
            aria-pressed={paused}
            onClick={() => setPaused(previous => !previous)}
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        </div>
        <div className="toolkit-viewport" role="region" aria-labelledby="toolkit-heading">
          <div className="toolkit-track" data-paused={paused}>
            {[0, 1].map(copy => (
              <ul className="toolkit-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
                {toolkit.map(tech => <li key={tech}><span aria-hidden="true" className="toolkit-separator" />{tech}</li>)}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
