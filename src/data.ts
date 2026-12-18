export const PROFILE = {
  name: 'Rohit Pandita',
  email: 'rohpandita@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rohpandita',
  github: 'https://github.com/rohpandita',
  photo: '/rohit.webp',
  resumePdf: '/Rohit_Pandita_Resume.pdf',
  roles: ['Full Stack Developer', 'Cyber Security Engineer', 'AI & ML Builder', 'Cloud & DevOps Tinkerer'],
  intro:
    'I build and ship production web applications end to end, from responsive React and TypeScript front ends to modular NestJS and Node.js APIs backed by PostgreSQL and Redis, deployed with Docker on AWS. With an M.S. in Cyber Security, I bring a security-first mindset to every layer of the stack.',
  location: 'Vancouver, Canada · Pune, India',
}

export const STATS = [
  { value: 2, suffix: '+', label: 'Years shipping production apps' },
  { value: 200, suffix: '+', label: 'LeetCode DSA problems' },
  { value: 4, suffix: '', label: 'Security & cloud certifications' },
  { value: 10, suffix: '', label: 'CyberSci Regionals: Top 10 team' },
]

export type SkillGroup = { title: string; icon: string; color: string; items: string[] }

export const SKILLS: SkillGroup[] = [
  {
    title: 'Frontend',
    icon: '◧',
    color: 'cyan',
    items: ['React.js', 'Hooks', 'Redux Toolkit', 'React Query', 'Next.js (SSR/SSG)', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3', 'Vite', 'Webpack'],
  },
  {
    title: 'Backend',
    icon: '⌬',
    color: 'violet',
    items: ['NestJS', 'Node.js', 'Express', 'ASP.NET Core (.NET)', 'Django', 'FastAPI', 'RESTful APIs', 'Microservices', 'MVC', 'TypeORM', 'Prisma'],
  },
  {
    title: 'Databases & Caching',
    icon: '⛁',
    color: 'emerald',
    items: ['PostgreSQL', 'Redis', 'MySQL', 'MongoDB', 'Supabase', 'Schema design', 'Indexing', 'Query optimization'],
  },
  {
    title: 'DevOps & Cloud',
    icon: '☁',
    color: 'sky',
    items: ['AWS (EC2, S3, IAM, Lambda)', 'Docker', 'Docker Compose', 'Kubernetes', 'Nginx', 'GitHub Actions', 'CI/CD', 'Vercel'],
  },
  {
    title: 'Security',
    icon: '⛨',
    color: 'rose',
    items: ['JWT / OAuth 2.0', 'RBAC', 'OWASP Top 10', 'Secure API design', 'Penetration testing', 'Nmap', 'Metasploit', 'Wireshark', 'IDS/IPS', 'Malware analysis'],
  },
  {
    title: 'AI / ML',
    icon: '◉',
    color: 'fuchsia',
    items: ['Scikit-learn', 'TensorFlow / Keras', 'PyTorch', 'CNNs', 'Generative AI', 'LLMs', 'Pandas', 'NumPy'],
  },
  {
    title: 'Languages',
    icon: '{ }',
    color: 'amber',
    items: ['TypeScript', 'JavaScript', 'Python', 'C#', 'Java', 'SQL', 'C/C++', 'PHP', 'Bash', 'PowerShell'],
  },
  {
    title: 'Testing & Tools',
    icon: '⚙',
    color: 'lime',
    items: ['Jest', 'xUnit', 'Postman', 'Swagger/OpenAPI', 'Git/GitHub', 'VS Code', 'Visual Studio', 'Desktop GUI apps'],
  },
]

export const EXPERIENCE = [
  {
    company: 'Pytri Apprenticeship',
    role: 'AI & Data Science Intern',
    place: 'Montreal, Canada',
    period: '07/2025 – 12/2025',
    tags: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'LLMs', 'Pandas'],
    points: [
      'Developed and optimized ML models with Scikit-learn, TensorFlow (Keras) and PyTorch for predictive analytics and anomaly detection.',
      'Fine-tuned pre-trained deep learning models by modifying architectures and tuning hyperparameters.',
      'Performed data preprocessing, feature engineering and EDA with Pandas and NumPy.',
      'Built LLM-powered automation tools, plus dashboards and visualizations to communicate insights.',
    ],
  },
  {
    company: 'Bright Brain Technologies',
    role: 'Full Stack Developer',
    place: 'Pune, India',
    period: '06/2022 – 04/2024',
    tags: ['React', 'Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'Nginx', 'Docker', 'AWS'],
    points: [
      'Built scalable, responsive web apps with React (Hooks, Redux), Next.js, TypeScript and Tailwind CSS, including a reusable component library and SSR for faster loads and better SEO.',
      'Designed RESTful services with NestJS and Node.js (alongside ASP.NET Core and Django), using modules, DTO validation, guards and interceptors.',
      'Modeled schemas, migrations and indexes in PostgreSQL (plus MySQL, MongoDB) and tuned slow queries to cut API latency.',
      'Introduced Redis caching and session storage, reducing database load on high-traffic endpoints.',
      'Configured Nginx as a reverse proxy: SSL/TLS termination, gzip, static caching and routing.',
      'Secured apps with JWT auth and RBAC; documented and tested APIs with Swagger/OpenAPI and Postman.',
      'Containerized services with Docker and automated build/test/deploy pipelines to AWS with GitHub Actions.',
    ],
  },
  {
    company: 'Quiesta Technologies Pvt Ltd',
    role: 'Web Developer Intern',
    place: 'Pune, India',
    period: '11/2021 – 04/2022',
    tags: ['JavaScript', 'REST', 'Agile'],
    points: ['Developed responsive front-end features and backend endpoints in an agile team; debugged production issues.'],
  },
]

export const EDUCATION = [
  {
    degree: 'Master of Science in Cyber Security',
    school: 'New York Institute of Technology (NYIT)',
    place: 'Vancouver, Canada',
    period: 'May 2024 – Dec 2025',
    score: 'GPA 3.5 / 4',
  },
  {
    degree: 'Bachelor of Technology in Computer Science',
    school: 'Savitribai Phule Pune University (SPPU)',
    place: 'Pune, India',
    period: 'Graduated June 2022',
    score: 'CGPA 8.8 / 10',
  },
]

export const CERTIFICATIONS = [
  'CompTIA Security+',
  'Cisco Certified CyberOps Associate',
  'AWS Academy Cloud Security Foundations',
  'IBM Data Analyst Professional',
  'NIST Risk Management Framework (v2.0)',
]

export const ACHIEVEMENTS = [
  'CyberSci Regionals (Vancouver): Top 10 team',
  'HackTheBox University CTF: participant',
  'LeetCode: 200+ DSA problems solved',
  "Completed Striver's A2Z DSA Sheet",
]

export const PAPER = {
  title: 'Inverse Imaging: Reconstructing High-Resolution Images from Degraded Images',
  venue: 'EasyChair Preprint 7847 · 2022',
  authors: 'S. Mishra, M. Chide, A. Manmode, R. Pandita, M. Bhonsle',
  summary:
    'Uses convolutional neural networks with a U-Net architecture to solve inverse problems such as denoising and super-resolution, reconstructing clean, high-resolution images from degraded inputs.',
  url: 'https://easychair.org/publications/preprint/NqKc',
}

export type Project = {
  id: 'booking' | 'vantage' | 'blog' | 'threat' | 'sentinel'
  codename: string
  title: string
  tagline: string
  description: string
  highlights: string[]
  stack: string[]
  repo: string
  live?: string
  accent: string
}

export const PROJECTS: Project[] = [
  {
    id: 'booking',
    codename: 'CHRONOSLOT',
    title: 'Online Session Booking Platform',
    tagline: 'Pick a slot, pay, get confirmed. No double bookings, ever.',
    description:
      'A production booking site where guests choose a date and time, pay online and receive an email confirmation with a secure cancellation link. Includes an admin console for managing sessions.',
    highlights: [
      'Payments confirmed only through verified webhooks',
      'Database-level double-booking prevention',
      'Unpaid slots auto-release when checkout expires',
      'Admin panel with email allowlist auth',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Razorpay', 'Resend', 'Vercel'],
    repo: 'https://github.com/rohpandita/nickita-tarot-booking',
    live: 'https://nickita-tarot-booking.vercel.app',
    accent: 'from-cyan-400 to-blue-600',
  },
  {
    id: 'vantage',
    codename: 'VANTAGE',
    title: 'Vantage: RTSP Stream Viewer',
    tagline: 'Paste an rtsp:// URL, see live video in about two seconds.',
    description:
      'Browsers cannot play RTSP, the protocol most IP cameras speak. Vantage bridges the gap: a Go backend runs one shared FFmpeg process per camera, converts the stream to JPEG frames and fans them out over WebSockets to a React video wall with focus, fullscreen, snapshots and self-healing reconnects.',
    highlights: [
      'One FFmpeg worker per camera, shared by all viewers',
      'Latest-frame-wins buffers keep latency near zero',
      'Plain-language errors with backoff and auto-retry',
      'Off-screen and hidden tiles stop receiving frames',
    ],
    stack: ['Go', 'FFmpeg', 'WebSockets', 'React', 'TypeScript', 'Vite', 'MediaMTX'],
    repo: 'https://github.com/rohpandita/rtsp-stream-viewer',
    accent: 'from-sky-400 to-indigo-500',
  },
  {
    id: 'blog',
    codename: 'INKWELL NEXUS',
    title: 'Inkwell Nexus: Blogging Engine API',
    tagline: 'A highly available publishing backend built for scale.',
    description:
      'The backend of a blogging platform: users sign up, write articles, tag them, comment and save favourites. Each feature is its own NestJS module, with reads served from a replica and caching on a 3-node Redis Sentinel cluster with automatic failover.',
    highlights: [
      'JWT auth via Passport with bcrypt (12 rounds)',
      'Primary/replica PostgreSQL with TypeORM migrations',
      'Redis Sentinel cache with automatic failover',
      'Strict DTO validation and observability',
    ],
    stack: ['NestJS', 'TypeScript', 'TypeORM', 'PostgreSQL', 'Redis Sentinel', 'JWT', 'Vitest'],
    repo: 'https://github.com/rohpandita/blog-page',
    accent: 'from-fuchsia-400 to-purple-600',
  },
  {
    id: 'threat',
    codename: 'THREATLENS',
    title: 'ThreatLens: Real-Time ML Anomaly Detection',
    tagline: '10,000+ network events per second. 96% precision.',
    description:
      'A real-time network anomaly detection and zero-day triage pipeline. It pairs an Isolation Forest with a deep autoencoder, then classifies flagged traffic (DoS, PortScan, R2L, U2R, exfiltration) and streams it to a live operations dashboard.',
    highlights: [
      'Hybrid ensemble: Isolation Forest + autoencoder',
      'Supervised threat-category classifier',
      'FastAPI REST API and Streamlit dashboard',
      'Dockerized with a GitHub Actions test matrix',
    ],
    stack: ['Python', 'PyTorch', 'Scikit-learn', 'FastAPI', 'Streamlit', 'Docker'],
    repo: 'https://github.com/rohpandita/threat-lens',
    accent: 'from-emerald-400 to-teal-600',
  },
  {
    id: 'sentinel',
    codename: 'SENTINELBOX',
    title: 'SentinelBox: Automated Malware Analysis',
    tagline: 'Containerized sandbox that cuts triage time by 75%.',
    description:
      'An automated malware triage pipeline for SOC analysts. It fingerprints and scans suspect payloads with YARA, runs them in an isolated sandbox, scores the threat 0–100 and maps behaviour to MITRE ATT&CK techniques in an interactive report.',
    highlights: [
      'Hashing, entropy and Win32 API capability extraction',
      'YARA rules: ransomware, packers, Mimikatz, shells',
      'Process-tree, DNS and filesystem tracing',
      'MITRE ATT&CK mapping with HTML/JSON reports',
    ],
    stack: ['Python', 'Docker', 'FastAPI', 'YARA', 'MITRE ATT&CK'],
    repo: 'https://github.com/rohpandita/sentinel-box',
    accent: 'from-rose-400 to-orange-500',
  },
]
