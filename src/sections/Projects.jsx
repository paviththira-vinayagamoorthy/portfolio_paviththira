import { useState } from 'react'
import ProjectCard from '../components/ProjectCard.jsx'
import { projects } from '../data/projects.js'
import './Projects.css'

const ordered = [...projects].sort((first, second) => Number(Boolean(second.featured)) - Number(Boolean(first.featured)))

export default function Projects() {
  const [activeVideo, setActiveVideo] = useState(null)

  return (
    <section className="section projects-section" id="projects" tabIndex={-1} aria-labelledby="projects-heading">
      <div className="container">
        <div className="projects-heading">
          <h2 id="projects-heading">Selected work</h2>
          <p>{projects.length} projects</p>
        </div>
        <div className="project-grid">
          {ordered.map((project) => (
            <ProjectCard key={project.id} project={project} videoActive={activeVideo === project.id}
              onToggleVideo={() => setActiveVideo((previous) => previous === project.id ? null : project.id)} />
          ))}
        </div>
      </div>
    </section>
  )
}
