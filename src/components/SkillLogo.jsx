import { Network } from 'lucide-react'

const files = import.meta.glob('../assets/technologies/*.svg', { eager: true, query: '?url', import: 'default' })
const logos = {
  HTML: ['html', '#c84927'],
  CSS: ['css', '#663399'],
  JavaScript: ['javascript', '#8a6607'],
  'React.js': ['react', '#087e9b'],
  Bootstrap: ['bootstrap', '#7042af'],
  Python: ['python', '#376f9c'],
  FastAPI: ['fastapi', '#007d72'],
  MySQL: ['mysql', '#3b6d90'],
  'TiDB Cloud': ['tidb', '#ab453a'],
  Git: ['git', '#c44c35'],
  GitHub: ['github'],
  'VS Code': ['vscode'],
  Vercel: ['vercel'],
  Railway: ['railway'],
  ChatGPT: ['chatgpt'],
  Codex: ['codex'],
  Claude: ['claude', '#a65b49'],
  'GitHub Copilot': ['copilot'],
}


export default function SkillLogo({ name }) {
  const [slug, color] = logos[name] || []
  const logo = files[`../assets/technologies/${slug}.svg`]

  if (!logo) return <Network className="skill-logo" aria-hidden="true" />
  if (!color) return <img className="skill-logo" src={logo} alt="" width="20" height="20" />

  return <span className="skill-logo skill-logo--mask" style={{ '--logo': `url("${logo}")`, '--logo-color': color }} aria-hidden="true" />
}
