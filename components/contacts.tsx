'use client'

import { useState, type ChangeEvent, type FormEvent } from 'react'
import { ArrowUpRight, Check, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import SectionHeading, { Reveal } from './section-heading'
import { CONTACT_EMAIL } from '@/lib/contact'

const initialForm = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm(previous => ({ ...previous, [event.target.name]: event.target.value }))
    if (status === 'error') setStatus('idle')
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (!response.ok) throw new Error('Unable to send')
      setForm(initialForm)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="contact-section section-space">
      <div className="site-container">
        <SectionHeading number="04" eyebrow="LET’S MAKE IT HAPPEN" title={<>Your next idea.<br /><span>Our next conversation.</span></>} description="Have a product to build, a cloud challenge to solve, or an opportunity to share? Let’s talk about what comes next." />
        <div className="contact-grid">
          <Reveal className="contact-details">
            <p className="contact-note">Good things start with a conversation. Tell me what you&apos;re working on and where I can help.</p>
            <a className="email-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL} <ArrowUpRight size={22} /></a>
            <a className="contact-detail" href="tel:+263778191278"><Phone size={17} /> +263 778 191 278</a>
            <p className="contact-detail"><MapPin size={17} /> Harare, Zimbabwe</p>
            <div className="contact-socials"><a href="https://github.com/LloydMatare" target="_blank" rel="noopener noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={13} /></a><a href="https://linkedin.com/in/lloydmatare" target="_blank" rel="noopener noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a></div>
            <div className="contact-signoff"><Mail size={20} /><span>Software development.<br />Cloud engineering. Real collaboration.</span></div>
          </Reveal>
          <Reveal className="contact-form-panel" delay={0.1}>
            {status === 'sent' ? (
              <div className="form-success" role="status" aria-live="polite">
                <span className="icon-tile"><Check size={28} /></span>
                <h3>Message received.</h3><p>Thanks for reaching out. I&apos;ll get back to you as soon as possible.</p>
                <button type="button" className="button-secondary" onClick={() => setStatus('idle')}>Send another message <ArrowUpRight size={16} /></button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} aria-busy={status === 'sending'}>
                <div className="form-topline"><h3>Start a conversation</h3><span>↗</span></div>
                <fieldset disabled={status === 'sending'}>
                  <div className="form-row">
                    <div className="form-field"><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" placeholder="Alex Morgan" maxLength={120} required value={form.name} onChange={handleChange} /></div>
                    <div className="form-field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="email" placeholder="alex@company.com" maxLength={254} required value={form.email} onChange={handleChange} /></div>
                  </div>
                  <div className="form-field"><label htmlFor="subject">What&apos;s on your mind?</label><input id="subject" name="subject" placeholder="A project, an opportunity, a good idea..." maxLength={200} required value={form.subject} onChange={handleChange} /></div>
                  <div className="form-field"><label htmlFor="message">A little about your project</label><textarea id="message" name="message" rows={5} placeholder="Tell me what you’re building..." maxLength={5000} required value={form.message} onChange={handleChange} /></div>
                  {status === 'error' && <p className="form-error" role="alert">Your message couldn&apos;t be sent. Please try again or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> directly.</p>}
                  <button className="button-primary submit-button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? <>Sending message <Loader2 size={17} className="loading-icon" /></> : <>Send message <Send size={16} /></>}</button>
                </fieldset>
                <p className="form-footnote">Your details are used to respond to your message.</p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </div>
  )
}
