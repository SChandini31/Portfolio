export const profile = {
  name: 'Chandini',
  fullName: 'S. Chandini',
  initials: 'S',
  headline: 'I build useful things for the web.',
  role: 'Aspiring Software Engineer · Full-Stack Developer',
  intro: 'I’m a Computer Science Engineering student who enjoys turning real-world problems into practical, thoughtful software. I’m currently strengthening my foundations in Java, problem-solving and full-stack development.',
  location: 'India',
  education: 'B.Tech, Computer Science & Engineering',
  university: 'The Apollo University',
  graduation: '2027',
  email: 'skokila624@gmail.com', 
  github: 'https://github.com/SChandini31',
  linkedin: 'https://www.linkedin.com/in/%20s-chandini-93395b2b8', 
  resume: 'src/Chandini_Resume_SDE.pdf', 
};


export const projects = [
  {
    id: 'rms',
    name: 'Apollo Research Management System',
    short: 'Apollo RMS',
    category: 'Full Stack',
    featured: true,
    description:
      'A role-based research management platform designed to manage publication records, review workflows and research activities across an academic institution.',
    details:
      'Implemented multiple user roles, publication management for different research categories, staged approval workflows and role-aware dashboards. Includes publication fee tracking and Excel-based reporting.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    status: 'Deployed',
    demo: 'https://rms-frontend-azure.vercel.app/',
    accent: 'blue',
    mark: 'RMS',
  },
  {
    id: 'rul-tcn',
    name: 'Battery SOH & RUL Prediction Dashboard',
    short: 'RUL-TCN',
    category: 'AI / ML',
    featured: true,
    description:
      'An analytics dashboard for exploring lithium-ion battery State of Health (SOH) and Remaining Useful Life (RUL) predictions.',
    details:
      'Connects a dashboard interface with a Temporal Convolutional Network-based prediction workflow and battery ageing data. Provides visualization of battery health, remaining useful life and model evaluation.',
    stack: ['Python', 'FastAPI', 'NumPy', 'React'],
    status: 'Completed',
    demo: '',
    repo: '',
    accent: 'violet',
    mark: 'SOH',
  },
  {
    id: 'smartmark',
    name: 'Smart Bookmark & Knowledge Manager',
    short: 'SmartMark',
    category: 'Full Stack',
    featured: true,
    description:
      'A knowledge management application that allows users to save, organize and retrieve useful information from documents, websites, GitHub repositories and other online resources.',
    details:
      'Developed a JavaScript-based frontend and a FastAPI backend with PostgreSQL and pgvector. Implemented document processing, text chunking, embedding generation using all-MiniLM-L6-v2 and semantic search to help users discover relevant saved information.',
    stack: [
      'JavaScript',
      'React',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'pgvector',
      'Alembic',
    ],
    status: 'Completed',
    demo: '',
    repo: 'https://github.com/SChandini31/SmartMark-',
    backendRepo: 'https://github.com/SChandini31/SmartMark--Backend',
    accent: 'cyan',
    mark: 'SM',
  },
  {
    id: 'sutra',
    name: 'SUTRA — Student Performance Tracker',
    short: 'SUTRA',
    category: 'Full Stack',
    featured: false,
    description:
      'A role-based academic management platform that helps students, faculty, administrators and parents monitor and manage student academic performance.',
    details:
      'Implemented separate dashboards and role-based access for students, faculty, administrators and parents. Students can view marks, assignments and academic progress, while faculty can upload marks, manage assignments and track submissions. Includes JWT-based authentication and responsive UI.',
    stack: [
      'React.js',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Prisma ORM',
      'JWT',
    ],
    status: 'Completed',
    demo: 'https://sutra-student.netlify.app/',
    repo: 'https://github.com/SChandini31/Sutra---Student-Performance-Tracker',
    accent: 'amber',
    mark: 'ST',
  },
];


export const skills = [
  { group: 'Languages', items: ['Java', 'JavaScript', 'Python', 'SQL'] },
  { group: 'Frontend', items: ['React', 'HTML5', 'CSS3', 'Responsive UI'] },
  { group: 'Backend & Data', items: ['Node.js', 'Express.js', 'FastAPI', 'MongoDB', 'PostgreSQL'] },
  { group: 'Tools & Concepts', items: ['Git & GitHub', 'REST APIs', 'JWT', 'DBMS', 'OOP', 'DSA'] },
];

export const experience = [
  { role: 'Frontend Developer Intern', company: 'Webvoid Technologies', period: 'May 2026 – Nov 2026', note: 'Worked on frontend development and explored Generative AI and retrieval-augmented generation (RAG) concepts.' },
  { role: 'Research Intern — Computer Science', company: 'IIT Tirupati', period: 'May 2026 – Jul 2026', note: 'Research internship under Dr. S. Raja, with exposure to quantum computing concepts and the Deutsch–Jozsa algorithm.' },
];

export const certifications = [
  'NPTEL — Programming in Java',
  'Cisco — Python Essentials 1',
  'Google Cloud — Cloud Foundations',
  'IBM SkillsBuild — AI & Cloud',
];
