import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUp, ArrowUpRight, ChevronDown, Mail } from 'lucide-react'
import Header from './components/Header.jsx'
import HeroPortrait from './components/HeroPortrait.jsx'
import { ContactThread } from './components/DecorativeMotion.jsx'
import SkillLogo from './components/SkillLogo.jsx'
import About from './sections/About.jsx'
import { ResumeLink, SocialLinks } from './components/Links.jsx'
import { profile } from './data/profile.js'
import Certificates from './sections/Certificates.jsx'
import Projects from './sections/Projects.jsx'
import Skills from './sections/Skills.jsx'
import './App.css'

const heroSkills = ['JavaScript', 'React.js', 'Python', 'FastAPI', 'MySQL', 'Git']
const [firstName, lastName] = profile.name.split(' ')

async function hasResume(signal) {
  const response = await fetch(profile.resume, { headers: { Range: 'bytes=0-4' }, signal })
  const reader = response.body?.getReader()
  if (!reader) return false
  try {
    const type = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase()
    if (!response.ok || type !== 'application/pdf') return false
    const signature = new Uint8Array(5)
    let offset = 0
    while (offset < signature.length) {
      const { value, done } = await reader.read()
      if (done) return false
      const bytes = value.subarray(0, signature.length - offset)
      signature.set(bytes, offset)
      offset += bytes.length
    }
    return new TextDecoder().decode(signature) === '%PDF-'
  } finally {
    await reader.cancel().catch(() => {})
  }
}

export default function App() {
  const [resumeAvailable, setResumeAvailable] = useState(false)

  useEffect(() => {
    const request = new AbortController()
    hasResume(request.signal)
      .then((available) => { if (!request.signal.aborted) setResumeAvailable(available) })
      .catch(() => {})
    return () => request.abort()
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (target.hasAttribute('data-ambient')) {
          target.toggleAttribute('data-in-view', isIntersecting)
        }
        if (isIntersecting && target.hasAttribute('data-reveal')) {
          target.dataset.shown = 'true'
          if (!target.hasAttribute('data-ambient')) observer.unobserve(target)
        }
      }
    }, { threshold: 0.12 })
    document.querySelectorAll('[data-reveal], [data-ambient]').forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header resumeAvailable={resumeAvailable} />
      <main id="main-content" tabIndex={-1}>
        <section className="hero" id="home" tabIndex={-1} aria-labelledby="hero-heading">
          <div className="container hero-inner">
            <div className="hero-layout">
              <div className="hero-content">
                <p className="hero-greeting">Hello, I’m</p>
                <h1 id="hero-heading">{firstName}{' '}<span>{lastName}.</span></h1>
                <p className="hero-role">Full Stack Developer | React · FastAPI</p>
                <p className="hero-intro">I build modern, responsive web applications with React, FastAPI and MySQL, focusing on functionality and meaningful user experiences.</p>
                <div className="actions">
                  <a className="button button--primary" href="#projects">Explore My Work <ArrowDownRight size={17} aria-hidden="true" /></a>
                  <a className="button button--outline" href="#contact">Contact Me <Mail size={16} aria-hidden="true" /></a>
                  {resumeAvailable && <ResumeLink available label="Download CV" />}
                </div>
              </div>
              <HeroPortrait />
            </div>
            <div className="hero-toolkit">
              <ul className="hero-technologies" aria-label="Selected technologies">
                {heroSkills.map((name) => <li key={name}><SkillLogo name={name} />{name}</li>)}
              </ul>
              <a className="hero-scroll" href="#about" aria-label="Scroll to About me"><ChevronDown size={18} aria-hidden="true" /></a>
            </div>
          </div>
        </section>
        <div className="about-certificates">
          <About />
          <Certificates />
        </div>
        <Projects />
        <Skills />
        <section className="section contact" id="contact" tabIndex={-1} aria-labelledby="contact-heading">
          <ContactThread />
          <div className="container contact-layout">
            <div data-reveal>
              <h2 id="contact-heading">Let’s build something meaningful.</h2>
            </div>
            <div className="contact-copy" data-reveal>
              <p>{profile.contact}</p>
              <div className="contact-links">
                <a className="button contact-button email-link" href={`mailto:${profile.email}`}><Mail size={17} aria-hidden="true" /><span>{profile.email}</span><ArrowUpRight size={15} aria-hidden="true" /></a>
                <SocialLinks />
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <h2>{profile.wordmark}.</h2>
              <p>{profile.title}</p>
              <p className="footer-tagline">{profile.tagline}</p>
            </div>
            <div className="footer-socials">
              <SocialLinks iconsOnly />
              <p>Jaffna, Sri Lanka</p>
            </div>
          </div>
          <div className="footer-inner">
            <p>© {new Date().getFullYear()} {profile.name}</p>
            <a className="text-link" href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </footer>
    </>
  )
}
