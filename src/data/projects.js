import buildora from '../assets/optimized/buildora.webp'
import animaCare from '../assets/optimized/anima-care.webp'
import archiva from '../assets/optimized/archiva.webp'
import sudoku from '../assets/optimized/sudoku.webp'
import mediSlot from '../assets/optimized/medislot.webp'
import vogue from '../assets/optimized/vogue.webp'
import studyMate from '../assets/optimized/studymate.webp'
import driveX from '../assets/optimized/drivex.webp'
import mugil from '../assets/optimized/mugil.webp'

const previewBase = `${import.meta.env.BASE_URL}project-previews/`
const repositories = 'https://github.com/paviththira-vinayagamoorthy'
const pages = 'https://paviththira-vinayagamoorthy.github.io'

export const projects = [
  {
    id: 'buildora',
    title: 'BUILDORA',
    category: 'Construction Management',
    context: 'Final project',
    description: 'A construction management platform for tracking costs, organising bills of quantities and sharing progress with building owners.',
    technologies: ['React.js', 'Python', 'FastAPI', 'MySQL'],
    screenshot: buildora,
    screenshotAlt: 'BUILDORA construction management homepage',
    videoUrl: `${previewBase}buildora.webm`,
    demoUrl: 'https://buildora-kohl.vercel.app/',
    repositoryUrl: `${repositories}/Buildora`,
    featured: true,
  },
  {
    id: 'anima-care',
    title: 'Anima Care',
    category: 'Pet Care',
    context: 'Course assignment',
    description: 'A pet care website featuring dog walking, pet sitting, grooming and training resources.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    screenshot: animaCare,
    screenshotAlt: 'Anima Care pet services homepage',
    videoUrl: `${previewBase}anima-care.webm`,
    demoUrl: `${pages}/Assignment/`,
    repositoryUrl: `${repositories}/Assignment`,
  },
  {
    id: 'archiva',
    title: 'ARCHIVA',
    category: 'Architecture',
    description: 'A fictional architecture studio site with a filterable portfolio and a consultation form demo.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    screenshot: archiva,
    screenshotAlt: 'ARCHIVA architecture studio homepage',
    demoUrl: `${pages}/ARCHIVA/`,
    repositoryUrl: `${repositories}/ARCHIVA`,
  },
  {
    id: 'sudoku',
    title: 'Sudoku Solver',
    category: 'Puzzle',
    description: 'Enter clues on a 9 × 9 board and solve or reset the puzzle in the browser.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    screenshot: sudoku,
    screenshotAlt: 'Sudoku Solver board with solve and reset controls',
    demoUrl: `${pages}/Sudoku-App/`,
    repositoryUrl: `${repositories}/Sudoku-App`,
  },
  {
    id: 'medislot',
    title: 'MediSlot',
    category: 'Appointment Scheduling',
    description: 'A medical appointment scheduling demo for exploring clinicians and choosing a time slot.',
    technologies: ['React', 'Vite'],
    screenshot: mediSlot,
    screenshotAlt: 'MediSlot homepage with a link to find a doctor',
    demoUrl: 'https://medi-slot-iota-ten.vercel.app/',
    repositoryUrl: `${repositories}/MediSlot`,
  },
  {
    id: 'vogue',
    title: 'VOGUE Atelier',
    category: 'Fashion',
    description: 'A fashion storefront concept with seasonal collections, product filters and a shopping bag.',
    technologies: ['React', 'Vite'],
    screenshot: vogue,
    screenshotAlt: 'VOGUE Atelier seasonal fashion homepage',
    demoUrl: `${pages}/VOGUE/`,
    repositoryUrl: `${repositories}/VOGUE`,
  },
  {
    id: 'studymate',
    title: 'StudyMate',
    category: 'Productivity',
    description: 'A study planner for organising subjects, assignments, exams, timetables and Pomodoro sessions.',
    technologies: ['React', 'Vite', 'FastAPI'],
    screenshot: studyMate,
    screenshotAlt: 'StudyMate study planner sign-in page',
    demoUrl: 'https://study-mate-zr1y.vercel.app/',
    apiUrl: 'https://studymate-backend-eta.vercel.app/docs',
    repositoryUrl: `${repositories}/StudyMate`,
  },
  {
    id: 'drivex',
    title: 'DriveX',
    category: 'Vehicle Rentals',
    description: 'A vehicle rental app for browsing cars, selecting dates and managing bookings.',
    technologies: ['React', 'Vite'],
    screenshot: driveX,
    screenshotAlt: 'DriveX car rental homepage running locally',
    deploymentUrl: `${pages}/DriveX/`,
    repositoryUrl: `${repositories}/DriveX`,
  },
  {
    id: 'mugil',
    title: 'Mugil',
    category: 'Food Ordering',
    description: 'A food ordering interface with menu categories, a shopping cart and account screens.',
    technologies: ['React', 'Vite', 'Axios', 'REST API'],
    screenshot: mugil,
    screenshotAlt: 'Mugil food ordering homepage',
    videoUrl: `${previewBase}mugil.webm`,
    demoUrl: 'https://mugil-livid.vercel.app/',
    repositoryUrl: `${repositories}/Mugil`,
  },
]
