import jobSkills from '../assets/certificates/boc-job-skills.png'
import diploma from '../assets/certificates/english-diploma.png'
import courseRecord from '../assets/certificates/english-course-record.png'
import aviation from '../assets/certificates/aviation-fundamentals.jpg'
import appreciation from '../assets/certificates/boc-appreciation.jpg'
import mediation from '../assets/certificates/school-mediation.jpg'
import devSprint from '../assets/certificates/uki-devsprint.jpg'
import cadetting from '../assets/certificates/school-cadetting.jpg'

export const certificates = [
  { id: 'boc-job-skills', title: 'Job Skills Development Training Programme', issuer: 'Bank of Ceylon', issueDate: '2025', image: jobSkills },
  {
    id: 'english-diploma',
    title: 'Diploma in English',
    issuer: 'E-City College',
    issueDate: '2025',
    detail: 'B2 Upper Intermediate',
    image: diploma,
    courseRecord,
  },
  { id: 'aviation-fundamentals', title: 'Introduction to Aviation Fundamentals', issuer: 'MCAS', issueDate: '2024', image: aviation },
  { id: 'boc-appreciation', title: 'Appreciation Award', issuer: 'Bank of Ceylon', image: appreciation },
  { id: 'school-mediation', title: 'School Mediation Programme', issuer: 'Mediation Boards Commission', issueDate: '2019', image: mediation },
  { id: 'uki-devsprint', title: 'DevSprint Certificate of Participation', issuer: 'Uki', issueDate: '2026', image: devSprint },
  { id: 'school-cadetting', title: 'School Cadetting Awareness Programme', issuer: 'National Cadet Corps', issueDate: '2019', image: cadetting },
  { id: 'intro-to-ai-ethics', title: 'Intro to AI Ethics', issuer: 'Kaggle' },
]
