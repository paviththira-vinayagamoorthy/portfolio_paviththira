import studyMateImage from './assets/studymate.png'
import mugilImage from './assets/mugil.png'
import bagNestImage from './assets/bagnest.png'
import buildoraImage from './assets/buildora.png'
import animaCareImage from './assets/anima-care.png'

export const profile = {
  name: 'Vinayagamoorthy Paviththira',
  role: 'Full Stack Developer',
  photoUrl: `${import.meta.env.BASE_URL}profile.png`,
  resumeUrl: '',
  email: 'vinayagamoorthypaviththira@gmail.com',
  availability: 'Open to internship opportunities',
  introduction:
    "I'm a passionate Full Stack Developer who enjoys building modern, responsive and user-friendly web applications. I love exploring new technologies, solving problems and turning ideas into meaningful digital experiences.",
  socials: [
    { label: 'GitHub', href: 'https://github.com/paviththira-vinayagamoorthy' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/paviththira-vinayagamoorthy-577687417/' },
  ],
}

export const skills = [
  { number: '01', name: 'Languages', detail: 'JavaScript · Python' },
  { number: '02', name: 'Frameworks', detail: 'React.js · Bootstrap · FastAPI' },
  { number: '03', name: 'Database', detail: 'MySQL' },
  { number: '04', name: 'API Development', detail: 'REST API' },
]

export const projects = [
  {
    number: '01',
    title: 'BUILDORA',
    category: 'Construction Management SaaS',
    description:
      'A construction project management interface for BOQs, project costs, documents and owner updates.',
    stack: ['React', 'Vite', 'AI-assisted tools'],
    accent: '#666666',
    url: 'https://buildora-kohl.vercel.app/',
    image: buildoraImage,
  },
  {
    number: '02',
    title: 'StudyMate',
    category: 'Student Study Planner',
    description:
      'A personal study planning application for scheduling study sessions and keeping local browser data.',
    stack: ['React', 'Vite', 'Local Storage'],
    accent: '#8b8b8b',
    url: 'https://study-mate-zr1y.vercel.app/',
    image: studyMateImage,
  },
  {
    number: '03',
    title: 'Mugil',
    category: 'Food Delivery Website',
    description:
      'A food browsing and ordering interface with category search, menu listings, cart and account screens.',
    stack: ['React', 'Vite', 'Axios', 'REST API'],
    accent: '#777777',
    url: 'https://mugil-livid.vercel.app/',
    image: mugilImage,
  },
  {
    number: '04',
    title: 'Hackathon',
    category: 'Smart Luggage Storage',
    description:
      'A luggage storage booking website for finding locations, booking storage and managing partner access.',
    stack: ['React', 'Vite', 'REST API'],
    accent: '#a0a0a0',
    url: 'https://hackathon-eosin-tau.vercel.app/',
    image: bagNestImage,
  },
  {
    number: '05',
    title: 'Assignment',
    category: 'Pet Care Website',
    description:
      'A pet care website presenting services, training resources, galleries and client contact information.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    accent: '#929292',
    url: 'https://paviththira-vinayagamoorthy.github.io/Assignment/',
    image: animaCareImage,
  },
]
