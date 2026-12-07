import { ArrowUpRight, Play, X } from 'lucide-react'
import { BrandIcon } from './Links.jsx'

export default function ProjectCard({ project, videoActive, onToggleVideo }) {
  const { title, category, description, details, context, technologies, screenshot, screenshotAlt, videoUrl, demoUrl, apiUrl, deploymentUrl, repositoryUrl, featured } = project

  return (
    <article className={featured ? 'project-card project-card--featured' : 'project-card'}>
      <div className="project-media" data-reveal>
        {videoActive && videoUrl ? (
          <video src={videoUrl} poster={screenshot} aria-label={`${title} video preview`} autoPlay muted loop playsInline controls />
        ) : (
          <img src={screenshot} alt={screenshotAlt} loading="lazy" decoding="async" />
        )}
        {videoUrl && (
          <button className="project-preview-toggle" type="button" onClick={onToggleVideo}
            aria-label={`${videoActive ? 'Close' : 'Play'} ${title} preview`}>
            {videoActive ? <X size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
          </button>
        )}
      </div>
      <div className="project-copy">
        <div className="project-meta">
          <p>{category}{context && ` · ${context}`}</p>
          {featured && <span>Featured</span>}
        </div>
        <h3>{title}</h3>
        <p className="project-description">{description}</p>
        {details && <p className="project-detail">{details}</p>}
        <ul className="project-stack" aria-label={`${title} technologies`}>
          {technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="project-actions">
          {demoUrl && <a className="text-link demo-link" href={demoUrl} target="_blank" rel="noreferrer" aria-label={`Live Demo for ${title}`}>Live Demo <ArrowUpRight size={15} aria-hidden="true" /></a>}
          {apiUrl && <a className="text-link" href={apiUrl} target="_blank" rel="noreferrer" aria-label={`API documentation for ${title}`}>API Docs <ArrowUpRight size={15} aria-hidden="true" /></a>}
          {deploymentUrl && <a className="text-link" href={deploymentUrl} target="_blank" rel="noreferrer">Deployment (unavailable) <ArrowUpRight size={15} aria-hidden="true" /></a>}
          {repositoryUrl && <a className="text-link" href={repositoryUrl} target="_blank" rel="noreferrer" aria-label={`GitHub source for ${title}`}><BrandIcon label="GitHub" /> GitHub</a>}
        </div>
      </div>
    </article>
  )
}
