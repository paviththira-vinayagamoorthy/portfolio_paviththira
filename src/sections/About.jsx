import { useEffect, useRef } from 'react'
import { profile } from '../data/profile.js'
import './About.css'

const introduction = profile.about.split(/(AI-enabled Full Stack Developer|meaningful digital solutions)/)

const contours = Array.from({ length: 23 }, (_, index) => {
  const offset = index / 11 - 1
  const startX = 76 + offset * 47
  const startY = 339 - offset * 61
  return `M ${startX} ${startY}
    C ${96 + offset * 25} ${135 - offset * 63}, ${313 - offset * 27} ${370 + offset * 94}, ${448 + offset * 23} ${163 - offset * 51}
    C ${506 + offset * 40} ${17 + offset * 13}, ${382 - offset * 91} ${24 + offset * 27}, ${290 - offset * 54} ${120 + offset * 25}
    C ${209 + offset * 12} ${205 + offset * 76}, ${253 - offset * 80} ${373 + offset * 44}, ${136 - offset * 16} ${432 - offset * 27}
    C ${61 - offset * 12} ${472 - offset * 29}, ${38 + offset * 37} ${433 - offset * 35}, ${startX} ${startY} Z`
})

export default function About() {
  const section = useRef(null)

  useEffect(() => {
    if (window.location.hash !== '#about') return
    // The section can mount after the browser first resolves the fragment.
    const frame = requestAnimationFrame(() => {
      section.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <section ref={section} className="about-editorial" id="about" tabIndex={-1} aria-labelledby="about-heading">
      <span className="about-editorial-watermark" aria-hidden="true">ABOUT</span>
      <div className="container about-editorial-layout">
        <div className="about-editorial-profile">
          <header className="about-editorial-lead" data-reveal>
            <h2 id="about-heading">About <em>me.</em></h2>
            <p>{introduction.map((text, index) => index % 2 === 0
              ? text
              : <strong key={text}>{text}</strong>)}</p>
          </header>
          <div className="about-editorial-byline" data-reveal>
            <p>{profile.name}</p>
            <p>{profile.title}</p>
          </div>
        </div>
        <svg className="about-editorial-art" viewBox="0 0 540 500" aria-hidden="true" focusable="false" data-ambient>
          <g>
            {contours.map((contour) => <path key={contour} d={contour} />)}
          </g>
        </svg>
      </div>
    </section>
  )
}
