export const profile = {
  name: 'Chandini',
  fullName: 'S. Chandini',
  initials: 'SC',
  headline: 'I build useful things for the web.',
  role: 'Aspiring Software Engineer · Full-Stack Developer',
  intro: 'I’m a Computer Science Engineering student who enjoys turning real-world problems into practical, thoughtful software. I’m currently strengthening my foundations in Java, problem-solving and full-stack development.',
  location: 'India',
  education: 'B.Tech, Computer Science & Engineering',
  university: 'The Apollo University',
  graduation: '2027',
  email: 'skokila624@gmail.com', // Replace with your professional email
  github: 'https://github.com/SChandini31', // Replace with your GitHub profile
  linkedin: 'https://www.linkedin.com/in/%20s-chandini-93395b2b8', // Replace with your LinkedIn profile
  resume: '/Chandini-Resume.pdf', // Add your PDF to public/ using this filename
};

// Update repository/demo URLs when each project is ready to share.
// Keep unavailable links as empty strings; the UI will show a status instead of a broken link.
export const projects = [
  {
    id: 'rms', name: 'Apollo Research Management System', short: 'Apollo RMS', category: 'Full Stack', featured: true,
    description: 'A role-based research management platform designed to manage publication records, review workflows and research activity across an academic institution.',
    details: 'Built around multiple user roles and a staged approval flow. The platform brings different research publication types into a common workflow and supports role-aware views and reporting.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    status: 'Deployed', demo: 'https://rms-frontend-azure.vercel.app/', repo: '',
    accent: 'blue', mark: 'RMS',
  },
  {
    id: 'rul-tcn', name: 'Battery SOH & RUL Prediction Dashboard', short: 'RUL-TCN', category: 'AI / ML', featured: true,
    description: 'An analytics dashboard for exploring lithium-ion battery State of Health (SOH) and Remaining Useful Life (RUL) predictions.',
    details: 'The project connects a dashboard interface with a Temporal Convolutional Network-based prediction workflow and battery ageing data. The focus is on making model outputs and evaluation easier to inspect.',
    stack: ['Python', 'FastAPI', 'PyTorch / TCN', 'React'],
    status: 'In development', demo: '', repo: '', accent: 'violet', mark: 'SOH',
  },
  {
    id: 'smartmark', name: 'Smart Bookmark & Knowledge Manager', short: 'SmartMark', category: 'Full Stack', featured: true,
    description: 'A knowledge management tool for saving useful links and organizing information so it is easier to find and revisit.',
    details: 'The planned stack includes a JavaScript frontend, FastAPI backend, PostgreSQL with pgvector and semantic representations for knowledge retrieval. Update this card as features are tested and completed.',
    stack: ['JavaScript', 'FastAPI', 'PostgreSQL', 'pgvector'], status: 'In development', demo: '', repo: '', accent: 'cyan', mark: 'SM',
  },
  {
    id: 'sutra', name: 'SUTRA — Student Performance Tracker', short: 'SUTRA', category: 'Full Stack', featured: false,
    description: 'A student performance tracking concept focused on bringing academic progress and performance information into one place.',
    details: 'Replace this with the verified features, roles, analytics and technology choices from your implementation.',
    stack: ['Add your stack'], status: 'Update details', demo: '', repo: '', accent: 'amber', mark: 'ST',
  },
  {
    id: 'job-portal', name: 'Job Portal', short: 'Job Portal', category: 'Full Stack', featured: false,
    description: 'A job discovery and application platform concept connecting candidates with opportunities through a structured workflow.',
    details: 'Add the actual candidate/recruiter flows, search filters, application tracking and implementation details that exist in your version.',
    stack: ['Add your stack'], status: 'Update details', demo: '', repo: '', accent: 'pink', mark: 'JP',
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
