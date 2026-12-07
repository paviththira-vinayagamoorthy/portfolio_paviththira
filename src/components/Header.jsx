import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '../data/profile.js'
import { BrandIcon, ResumeLink } from './Links.jsx'

const navigation = [['Home', 'home'], ['About', 'about'], ['Projects', 'projects'], ['Toolkit', 'technical-skills'], ['Contact', 'contact']]

export default function Header({ resumeAvailable }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const [active, setActive] = useState('home')

  useEffect(() => {
    let frame = 0
    const updateActive = () => {
      frame = 0
      const marker = Math.max(96, window.innerHeight * 0.28)
      const current = navigation.findLast(([, id]) => document.getElementById(id)?.getBoundingClientRect().top <= marker)
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActive(atBottom ? 'contact' : current?.[1] || 'home')
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(updateActive) }
    updateActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    const desktop = window.matchMedia('(min-width: 640px)')
    const closeOnDesktop = (event) => { if (event.matches) setOpen(false) }
    window.addEventListener('keydown', closeOnEscape)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [open])

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href="#home" onClick={() => setOpen(false)}>{profile.wordmark}<span>.</span></a>
        <button ref={toggle} type="button" className="menu-toggle" aria-controls="primary-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="primary-navigation" className={open ? 'site-nav is-open' : 'site-nav'} aria-label="Primary navigation">
          {navigation.map(([label, id]) => <a key={id} aria-current={active === id ? 'location' : undefined} href={`#${id}`} onClick={(event) => {
            setOpen(false)
            if (open) document.querySelector(event.currentTarget.hash)?.focus({ preventScroll: true })
          }}>{label}</a>)}
          <div className="nav-socials">
            {profile.socials.map(({ label, href }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><BrandIcon label={label} /></a>)}
            {resumeAvailable && <ResumeLink available onClick={() => {
              if (open) toggle.current?.focus()
              setOpen(false)
            }} />}
          </div>
        </nav>
      </div>
    </header>
  )
}
