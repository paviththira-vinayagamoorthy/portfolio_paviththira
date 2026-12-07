import { ArrowUpRight, Download, Mail } from 'lucide-react'
import { profile } from '../data/profile.js'

const brandPaths = {
  GitHub: 'M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.14.69-3.8-1.33-3.8-1.33-.51-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.72 2.64 1.23 3.28.94.1-.73.39-1.22.72-1.5-2.51-.29-5.15-1.29-5.15-5.59 0-1.23.44-2.24 1.17-3.03-.12-.29-.51-1.44.11-2.99 0 0 .95-.3 3.1 1.16a10.7 10.7 0 0 1 5.64 0c2.15-1.46 3.1-1.16 3.1-1.16.62 1.55.23 2.7.11 2.99.73.79 1.17 1.8 1.17 3.03 0 4.31-2.65 5.26-5.18 5.55.41.35.77 1.04.77 2.1v3.09c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z',
  LinkedIn: 'M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.4h2.67ZM7 8.22a1.55 1.55 0 1 1 .02-3.1A1.55 1.55 0 0 1 7 8.22ZM18.34 18h-2.67v-4.18c0-1-.02-2.29-1.4-2.29-1.4 0-1.61 1.09-1.61 2.22V18H10V9.4h2.56v1.17h.04a2.8 2.8 0 0 1 2.52-1.39c2.65 0 3.19 1.73 3.19 4.07Z',
}

export function BrandIcon({ label }) {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={brandPaths[label]} /></svg>
}

export function SocialLinks({ iconsOnly = false }) {
  return (
    <ul className={iconsOnly ? 'socials socials--icons' : 'socials'}>
      {profile.socials.map(({ label, href }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noreferrer" aria-label={iconsOnly ? label : undefined}>
            <BrandIcon label={label} />
            {!iconsOnly && label}
          </a>
        </li>
      ))}
      {iconsOnly && <li><a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={19} aria-hidden="true" /></a></li>}
    </ul>
  )
}

export function ResumeLink({ available, onClick, label = 'Resume' }) {
  return available ? (
    <a className="button button--outline" href={profile.resume} onClick={onClick} download>
      {label} <Download size={17} aria-hidden="true" />
    </a>
  ) : (
    <a className="button button--outline" href="#contact">Contact Me <ArrowUpRight size={17} aria-hidden="true" /></a>
  )
}
