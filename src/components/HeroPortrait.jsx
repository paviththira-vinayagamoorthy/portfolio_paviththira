import { profile } from '../data/profile.js'

export default function HeroPortrait() {
  return (
    <img
      className="hero-portrait"
      src={`${import.meta.env.BASE_URL}profile.png`}
      alt={`Portrait of ${profile.name}`}
      width="1254"
      height="1254"
      fetchPriority="high"
    />
  )
}
