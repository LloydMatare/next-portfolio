import { ArrowUpRight, Command, Github, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-main">
          <a className="brand" href="#home"><span className="brand-mark"><Command size={18} /></span><span>lloyd<span className="brand-dot">.</span>matare</span></a>
          <p>Thoughtful software. Dependable infrastructure.</p>
          <div><a href="https://github.com/LloydMatare" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a><a href="https://linkedin.com/in/lloydmatare" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a><a className="back-top" href="#home">Back to top <ArrowUpRight size={16} /></a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Lloyd Matare</span><span>Built with Next.js · Motion · Anime.js</span><span><span className="status-dot" /> Harare, Zimbabwe</span></div>
      </div>
    </footer>
  )
}
