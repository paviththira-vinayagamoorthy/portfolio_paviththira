import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import SkillLogo from '../components/SkillLogo.jsx'
import { skillGroups } from '../data/skills.js'

const skills = skillGroups.flatMap((group) => group.skills)
const initialIndex = Math.min(3, skills.length - 1)

function centerSlide(track, index, behavior) {
  const slide = track.children[index]
  if (slide) track.scrollTo({
    left: track.scrollLeft + slide.getBoundingClientRect().left - track.getBoundingClientRect().left + (slide.offsetWidth - track.clientWidth) / 2,
    behavior,
  })
}

export default function Skills() {
  const trackRef = useRef(null)
  const [active, setActive] = useState(initialIndex)

  useEffect(() => {
    const track = trackRef.current
    let frame = 0
    function update() {
      frame = 0
      const middle = track.getBoundingClientRect().left + track.clientWidth / 2
      let nearest = 0
      let distance = Infinity
      Array.from(track.children).forEach((slide, index) => {
        const rect = slide.getBoundingClientRect()
        const offset = rect.left + rect.width / 2 - middle
        const curve = Math.max(-3, Math.min(3, offset / rect.width))
        slide.style.setProperty('--curve-angle', `${curve * -11}deg`)
        slide.style.setProperty('--curve-depth', `${Math.abs(curve) * -7}px`)
        slide.style.setProperty('--curve-scale', String(1 - Math.abs(curve) * .045))
        if (Math.abs(offset) < distance) { distance = Math.abs(offset); nearest = index }
      })
      setActive(nearest)
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update) }
    const resize = new ResizeObserver(schedule)
    resize.observe(track)
    track.addEventListener('scroll', schedule, { passive: true })
    centerSlide(track, initialIndex, 'instant')
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      track.removeEventListener('scroll', schedule)
      resize.disconnect()
    }
  }, [])

  function navigate(index) {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    centerSlide(trackRef.current, Math.max(0, Math.min(skills.length - 1, index)), motion ? 'instant' : 'smooth')
  }

  function handleKey(event) {
    const targets = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: skills.length - 1 }
    if (!Object.hasOwn(targets, event.key)) return
    event.preventDefault()
    navigate(targets[event.key])
  }

  return (
    <section className="section skills-section" id="technical-skills" tabIndex={-1} aria-labelledby="skills-heading">
      <div className="container">
        <h2 id="skills-heading">My Technical Toolkit</h2>
        <div className="skill-groups" role="group" aria-label="Technology groups">
          {skillGroups.map(({ id, title, skills: groupSkills }) => (
            <button key={id} type="button" aria-controls="skills" aria-pressed={groupSkills.includes(skills[active])} onClick={() => navigate(skills.indexOf(groupSkills[0]))}>{title}</button>
          ))}
        </div>
        <ul className="skill-carousel" id="skills" ref={trackRef} tabIndex={0} onKeyDown={handleKey} aria-label="Technologies. Use the arrow keys to browse." data-ambient data-reveal>
          {skills.map((name, index) => (
            <li key={name} data-current={active === index ? true : undefined} style={{ '--skill-delay': `${(index % 7) * 42}ms` }}>
              <div className="skill-tile"><SkillLogo name={name} /><span>{name}</span></div>
            </li>
          ))}
        </ul>
        <div className="carousel-nav">
          <button type="button" onClick={() => navigate(active - 1)} disabled={active === 0} aria-label="Previous technology"><ArrowLeft size={17} /></button>
          <span aria-live="polite">{active + 1} / {skills.length}</span>
          <button type="button" onClick={() => navigate(active + 1)} disabled={active === skills.length - 1} aria-label="Next technology"><ArrowRight size={17} /></button>
        </div>
      </div>
    </section>
  )
}
