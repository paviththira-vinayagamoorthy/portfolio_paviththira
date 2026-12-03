import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Atom,
  Braces,
  Database,
  Download,
  Mail,
  Network,
  Zap,
} from 'lucide-react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile, skills, projects } from './portfolio'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

function SectionLabel({ number, children }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
    </div>
  )
}

function SocialIcon({ label }) {
  if (label === 'GitHub') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.14.69-3.8-1.33-3.8-1.33-.51-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.72 2.64 1.22 3.28.93.1-.73.39-1.22.72-1.5-2.51-.29-5.15-1.29-5.15-5.59 0-1.23.44-2.24 1.17-3.03-.12-.29-.51-1.44.11-2.99 0 0 .95-.3 3.1 1.16a10.7 10.7 0 0 1 5.64 0c2.15-1.46 3.1-1.16 3.1-1.16.62 1.55.23 2.7.11 2.99.73.79 1.17 1.8 1.17 3.03 0 4.31-2.65 5.3-5.17 5.58.4.35.76 1.04.76 2.1v3.09c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.4h2.67ZM7 8.22a1.55 1.55 0 1 1 .02-3.1A1.55 1.55 0 0 1 7 8.22ZM18.34 18h-2.67v-4.18c0-1-.02-2.29-1.4-2.29-1.4 0-1.61 1.09-1.61 2.22V18H10V9.4h2.56v1.17h.04a2.8 2.8 0 0 1 2.52-1.39c2.69 0 3.19 1.77 3.19 4.07Z" />
    </svg>
  )
}

const skillIcons = {
  'React.js': Atom,
  FastAPI: Zap,
  MySQL: Database,
  'REST API': Network,
}

const skillMonograms = {
  JavaScript: 'JS',
  Python: 'Py',
  Bootstrap: 'B',
}

function SkillLogo({ technology }) {
  const Icon = skillIcons[technology] || Braces
  const monogram = skillMonograms[technology]

  return (
    <span className="skill__logo" title={technology}>
      {monogram ? (
        <span className="skill__monogram" aria-hidden="true">{monogram}</span>
      ) : (
        <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
      )}
      <span>{technology}</span>
    </span>
  )
}

function Portrait({ className = '', imageSrc = '', refProp, onPointerMove, onPointerLeave }) {
  return (
    <div className={`portrait ${className}`} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <div className="portrait__backing" />
      <div
        className="portrait__frame"
        ref={refProp}
        role="img"
        aria-label={`Portrait of ${profile.name}`}
      >
        {imageSrc ? (
          <div className="portrait__triptych">
            {[0, 1, 2].map((panel) => (
              <span className="portrait__panel" key={panel}>
                <img src={imageSrc} alt="" draggable="false" />
              </span>
            ))}
          </div>
        ) : (
          <div className="portrait__placeholder">
            <span>Portrait placeholder</span>
            <small>Add a photo in portfolio.js</small>
          </div>
        )}
      </div>
      <span className="portrait__index" aria-hidden="true">VP — 01</span>
    </div>
  )
}

function MagneticLink({ href, children, className = '', ...props }) {
  const ref = useRef(null)

  const move = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bounds = ref.current.getBoundingClientRect()
    const x = event.clientX - bounds.left - bounds.width / 2
    const y = event.clientY - bounds.top - bounds.height / 2
    gsap.to(ref.current, { x: x * 0.1, y: y * 0.14, duration: 0.3, ease: 'power3.out' })
  }

  const reset = () => gsap.to(ref.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' })

  return (
    <a
      ref={ref}
      href={href}
      className={`magnetic-link ${className}`}
      onPointerMove={move}
      onPointerLeave={reset}
      {...props}
    >
      {children}
    </a>
  )
}

function CvAction({ compact = false }) {
  const noteId = compact ? 'cv-note-contact' : 'cv-note-hero'

  if (profile.resumeUrl) {
    return (
      <MagneticLink className={compact ? 'cv-link cv-link--compact' : 'button'} href={profile.resumeUrl} download>
        Download CV <Download size={15} aria-hidden="true" />
      </MagneticLink>
    )
  }

  return (
    <span className={compact ? 'cv-placeholder cv-placeholder--compact' : 'button button--disabled-wrap'}>
      <button className="button button--disabled" type="button" disabled aria-describedby={noteId}>
        Download CV <Download size={15} aria-hidden="true" />
      </button>
      <small id={noteId}>CV coming soon</small>
    </span>
  )
}

export default function App() {
  const mainRef = useRef(null)
  const heroPortraitRef = useRef(null)
  const lenisRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9 })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const ticker = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(ticker)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(ticker)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const context = gsap.context(() => {
      gsap.from('.hero__eyebrow, .hero__masthead, .hero__name, .hero__role, .hero__actions, .hero__intro', {
        y: 28,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power3.out',
      })
      gsap.from('.portrait--hero .portrait__panel', {
        y: 22,
        rotateY: (index) => (index - 1) * -5,
        opacity: 0,
        duration: 0.9,
        stagger: 0.13,
        delay: 0.25,
        ease: 'power3.out',
      })

      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.from(element, {
          y: 38,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        })
      })

      gsap.utils.toArray('.project-card').forEach((card, index) => {
        gsap.fromTo(
          card.querySelector('.project-card__image'),
          { rotateY: index % 2 === 0 ? 5 : -5, scale: 0.965, y: 24 },
          {
            rotateY: 0,
            scale: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              end: 'top 48%',
              scrub: 0.6,
            },
          },
        )
      })
    }, mainRef)

    return () => context.revert()
  }, [])

  const parallax = (event, target, amount) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !target.current) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    gsap.to(target.current, {
      x: x * amount,
      y: y * amount,
      rotateY: x * 3,
      rotateX: y * -3,
      duration: 0.75,
      ease: 'power3.out',
    })
  }

  const resetParallax = (target) => {
    if (!target.current) return
    gsap.to(target.current, { x: 0, y: 0, rotateX: 0, rotateY: 0, duration: 0.8, ease: 'power3.out' })
  }

  const closeMenu = () => setMenuOpen(false)
  const aboutIntroduction = profile.introduction.split(
    /(passionate Full Stack Developer|modern, responsive and user-friendly|exploring new technologies|meaningful digital experiences)/g,
  )
  const scrollToProjects = (event) => {
    event.preventDefault()
    if (lenisRef.current) {
      lenisRef.current.scrollTo('#projects')
      return
    }
    document.getElementById('projects')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }

  return (
    <main ref={mainRef}>
      <header className="header">
        <a className="wordmark" href="#top" aria-label={`${profile.name}, home`}>
          <span>Paviththira.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        <nav id="primary-navigation" className={menuOpen ? 'nav nav--open' : 'nav'} aria-label="Primary navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Expertise</a>
          <a href="#projects" onClick={closeMenu}>Selected work</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <div className="header__socials">
          {profile.socials.map((social) => {
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                title={social.label}
                data-tooltip={social.label}
              >
                <SocialIcon label={social.label} />
              </a>
            )
          })}
        </div>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-name">
        <p className="hero__eyebrow">{profile.role} <span>—</span> Open to internship opportunities</p>
        <p className="hero__masthead" aria-hidden="true">PORTFOLIO</p>
        <div className="hero__composition">
          <div className="hero__identity">
            <h1 className="hero__name" id="hero-name">{profile.name}</h1>
            <p className="hero__role">{profile.role}</p>
            <p className="hero__intro">{profile.introduction}</p>
            <div className="hero__actions">
              <MagneticLink href="#projects" className="button button--dark" onClick={scrollToProjects}>
                View My Work <ArrowDown size={14} />
              </MagneticLink>
              <CvAction />
            </div>
          </div>
          <Portrait
            className="portrait--hero"
            imageSrc={profile.photoUrl}
            refProp={heroPortraitRef}
            onPointerMove={(event) => parallax(event, heroPortraitRef, 18)}
            onPointerLeave={() => resetParallax(heroPortraitRef)}
          />
          <span className="hero__edition">Digital folio <span>/</span> 2026</span>
        </div>
      </section>

      <section className="about section" id="about" aria-labelledby="about-title">
        <SectionLabel number="01">About me</SectionLabel>
        <div className="about__layout">
          <div className="about__heading reveal">
            <h2 id="about-title">WHO<br /><em>AM I?</em></h2>
          </div>
          <div className="about__copy reveal">
            <p>
              {aboutIntroduction.map((part, index) =>
                index % 2 === 1 ? <em key={`${part}-${index}`}>{part}</em> : part,
              )}
            </p>
            <p className="about__intent">Currently seeking an internship to learn, contribute and grow.</p>
          </div>
        </div>
      </section>

      <section className="skills section" id="skills" aria-labelledby="skills-title">
        <SectionLabel number="02">Technical skills</SectionLabel>
        <div className="skills__intro reveal">
          <h2 id="skills-title">The tools<br />of my <em>trade.</em></h2>
          <p>A growing toolkit for building useful, thoughtful web experiences.</p>
        </div>
        <div className="skills__editorial">
          {skills.map((skill) => (
            <article className="skill reveal" key={skill.number}>
              <span className="skill__index">{skill.number}</span>
              <h3>{skill.name}</h3>
              <div className="skill__logos" aria-label={skill.detail}>
                {skill.detail.split(' · ').map((technology) => (
                  <SkillLogo technology={technology} key={technology} />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="projects section" id="projects" aria-labelledby="projects-title">
        <SectionLabel number="03">Selected work</SectionLabel>
        <div className="projects__heading reveal">
          <h2 id="projects-title">SELECTED<br /><em>WORK</em></h2>
          <p>Five projects, each made with intention.<br /><span>Click any preview to visit the live site.</span></p>
        </div>
        <div className="projects__grid">
          {projects.map((project) => (
            <article
              className="project-card reveal"
              key={project.title}
            >
              <a
                className="project-card__preview"
                href={project.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.title} live website in a new tab`}
              >
                <div className="project-card__image">
                  <img src={project.image} alt={`${project.title} website screenshot`} loading="lazy" />
                </div>
              </a>
              <div className="project-card__details">
                <div>
                  <span className="project-card__category">{project.category}</span>
                  <h3>{project.title}</h3>
                </div>
                <MagneticLink className="project-card__live" href={project.url} target="_blank" rel="noreferrer">
                  Live demo <ArrowUpRight size={14} />
                </MagneticLink>
              </div>
              <p className="project-card__description">{project.description}</p>
              <div className="project-card__stack" aria-label={`${project.title} technology stack`}>
                {project.stack.map((item) => <span key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact section" id="contact" aria-labelledby="contact-title">
        <SectionLabel number="04">Correspondence</SectionLabel>
        <div className="contact__layout">
          <div className="contact__heading reveal">
            <span className="contact__overline">{profile.availability}</span>
            <h2 id="contact-title">Let&apos;s build<br /><em>something</em><br />meaningful.</h2>
          </div>
          <div className="contact__details reveal">
            <p>Have an opportunity or an idea to discuss? I&apos;d love to hear from you.</p>
            <a className="contact__email" href={`mailto:${profile.email}`}>
              <span className="contact__email-icon" aria-hidden="true"><Mail size={17} strokeWidth={1.6} /></span>
              <span className="contact__email-address">{profile.email}</span>
              <ArrowUpRight className="contact__email-arrow" size={16} aria-hidden="true" />
            </a>
            <div className="contact__socials">
              {profile.socials.map((social) => {
                return (
                  <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                    <span className="contact__social-icon"><SocialIcon label={social.label} /></span>
                    <span>{social.label}</span>
                  </a>
                )
              })}
            </div>
            <CvAction compact />
          </div>
        </div>
        <footer className="footer">
          <div className="footer__identity">
            <span className="footer__name">{profile.name}</span>
            <span className="footer__role">Full Stack Developer</span>
          </div>
          <span className="footer__copyright">© 2026 Paviththira.</span>
          <a className="footer__back" href="#top">Back to top <ArrowUpRight size={13} /></a>
        </footer>
      </section>
    </main>
  )
}
