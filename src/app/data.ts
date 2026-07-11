export type Certificate = {
  title: string
  image: string
  pdf: string
}

export type Achievement = {
  icon: string
  label: string
  value: string
  sub: string
  certificate?: Certificate
}

export type Project = {
  name: string
  badge: string
  date: string
  tag: string
  description: string
  metrics: { label: string; value: string }[]
  stack: string[]
  github: string
  live: string
}

export const projects: Project[] = [
  {
    name: 'TRUST-AGENT — Multi-Agent Misinformation Detection',
    badge: 'AI / GenAI',
    date: 'March 2026',
    tag: 'Mini Project · Team Lead',
    description:
      'LangGraph multi-agent pipeline with 5 parallel specialist agents (Entity, Temporal, Credibility, CLIP, Plausibility) for out-of-context misinformation detection. Async FastAPI backend with GPT-4o reasoning, BLIP image captioning, and adaptive weighted score fusion.',
    metrics: [
      { label: 'F1-Score', value: '93.6%' },
      { label: 'Accuracy', value: '93.3%' },
      { label: 'Recall', value: '97.5%' },
      { label: 'Benchmark', value: 'VERITE' },
    ],
    stack: ['Python', 'LangGraph', 'GPT-4o', 'FastAPI', 'React', 'CLIP', 'spaCy'],
    github: 'https://github.com/yukta2505/trust-agent-misinformation-detection',
    live: '',
  },
  {
    name: 'Converso — Real-Time AI Teaching Platform',
    badge: 'AI / Full-Stack',
    date: 'Dec 2025',
    tag: '',
    description:
      'Real-time AI voice sessions with Vapi SDK, Deepgram STT, ElevenLabs TTS, and OpenAI GPT-4. JWT-based Supabase RLS with Clerk auth passthrough for secure multi-tenant data access. Tiered feature-gating (3/10/pro) with PostgreSQL-backed content filtering. Deployed on Vercel.',
    metrics: [],
    stack: ['Next.js', 'Node.js', 'Supabase', 'Vapi', 'Clerk', 'PostgreSQL'],
    github: 'https://github.com/yukta2505/Saas_App',
    live: 'https://saas-app-grwy.vercel.app/',
  },
  {
    name: 'NLP-Based Psychological Consultation Analysis',
    badge: 'NLP / ML',
    date: '2026',
    tag: '',
    description:
      'Research-grade NLP system converting unstructured psychological consultation notes into structured clinical insights. Parallel pipeline with DistilBERT emotion detection, RoBERTa disorder classification, spaCy NER, and XGBoost therapy recommendation. Includes risk flagging, severity mapping to clinical scales (PHQ-9, GAD-7), dynamic mind map generation, and longitudinal patient tracking.',
    metrics: [
      { label: 'Disorder Accuracy', value: '83.5%' },
      { label: 'Therapy Accuracy', value: '88.0%' },
      { label: 'Therapy Precision', value: '93.0%' },
      { label: 'Disorders', value: '10 classes' },
    ],
    stack: ['Python', 'PyTorch', 'HuggingFace', 'spaCy', 'XGBoost', 'FastAPI', 'React'],
    github: 'https://github.com/yukta2505/NLP-Based-Psychological-Consultation-Analysis-',
    live: '',
  },
  {
    name: 'GigFlow — Smart Leads Dashboard',
    badge: 'Full-Stack',
    date: '2025',
    tag: '',
    description:
      'Full-stack lead management dashboard with JWT authentication, role-based access control (Admin/Sales), advanced multi-filter support, debounced search, backend pagination, and CSV export. Professional dark UI with Docker Compose support.',
    metrics: [],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'TypeScript', 'Docker', 'JWT'],
    github: 'https://github.com/yukta2505/GigFlow-Smart-Leads-DashBoard',
    live: 'https://gig-flow-smart-leads-dash-board-li2.vercel.app/',
  },
  {
    name: 'Food Calorie Detection — EfficientNetB0 + Grad-CAM',
    badge: 'Computer Vision / ML',
    date: '2025',
    tag: '',
    description:
      'Transfer learning image classifier on Food-101 (101 classes) using EfficientNetB0 with two-phase training (frozen base → fine-tune). Includes calorie estimation per portion size, Grad-CAM explainability heatmaps, and a Gradio interactive demo.',
    metrics: [
      { label: 'Top-1 Accuracy', value: '68.4%' },
      { label: 'Top-5 Accuracy', value: '88.7%' },
      { label: 'Calorie MAE', value: '±46 kcal' },
      { label: 'Classes', value: '101' },
    ],
    stack: ['Python', 'TensorFlow', 'EfficientNetB0', 'Grad-CAM', 'Gradio', 'Kaggle'],
    github: 'https://github.com/yukta2505/Food-Calorie-Detection',
    live: '',
  },
  {
    name: 'Smart Employee Portal',
    badge: 'Full-Stack',
    date: 'April 2026',
    tag: '',
    description:
      'Full-stack employee management system with role-based access control, leave tracking, and approval workflows. RESTful APIs with Spring Boot, relational MySQL schema design, unit tests with JUnit 5 and Mockito, containerized with Docker.',
    metrics: [],
    stack: ['Spring Boot', 'React', 'MySQL', 'Docker', 'JUnit 5', 'Mockito'],
    github: 'https://github.com/yukta2505/Smart-Employee-Portal',
    live: '',
  },
]

export const skills = [
  {
    label: 'Languages',
    tags: [
      { name: 'Java', hot: false },
      { name: 'Python', hot: false },
      { name: 'JavaScript', hot: false },
      { name: 'SQL', hot: false },
      { name: 'TypeScript', hot: false },
    ],
  },
  {
    label: 'AI / ML & GenAI',
    tags: [
      { name: 'LangChain', hot: false },
      { name: 'LangGraph', hot: false },
      { name: 'RAG', hot: true },
      { name: 'ChromaDB', hot: true },
      { name: 'LlamaIndex', hot: true },
      { name: 'OpenAI API', hot: false },
      { name: 'Gemini API', hot: false },
      { name: 'HuggingFace', hot: false },
      { name: 'PyTorch', hot: false },
    ],
  },
  {
    label: 'Backend & Databases',
    tags: [
      { name: 'Node.js', hot: false },
      { name: 'FastAPI', hot: false },
      { name: 'Spring Boot', hot: false },
      { name: 'MySQL', hot: false },
      { name: 'PostgreSQL', hot: false },
      { name: 'MongoDB', hot: false },
      { name: 'Redis', hot: false },
      { name: 'Supabase', hot: false },
    ],
  },
  {
    label: 'Frontend',
    tags: [
      { name: 'React.js', hot: false },
      { name: 'Next.js', hot: false },
      { name: 'Tailwind CSS', hot: false },
      { name: 'HTML', hot: false },
      { name: 'CSS', hot: false },
    ],
  },
  {
    label: 'Tools & Testing',
    tags: [
      { name: 'Docker', hot: false },
      { name: 'Git', hot: false },
      { name: 'Kafka', hot: false },
      { name: 'Vapi', hot: false },
      { name: 'JUnit 5', hot: false },
      { name: 'Mockito', hot: false },
      { name: 'Postman', hot: false },
    ],
  },
  {
    label: 'Coursework',
    tags: [
      { name: 'DSA', hot: false },
      { name: 'Computer Networks', hot: false },
      { name: 'Operating Systems', hot: false },
      { name: 'Machine Learning', hot: false },
      { name: 'Deep Learning', hot: false },
      { name: 'NLP', hot: false },
      { name: 'AI', hot: false },
      { name: 'DBMS', hot: false },
    ],
  },
]

export const achievements: Achievement[] = [
  {
    icon: '🏆',
    label: 'Academic',
    value: 'Perfect 10 SGPA',
    sub: 'Semester 6 · B.Tech CSE (AI & ML)',
  },
  {
    icon: '💻',
    label: 'Competitive Programming',
    value: '300+ DSA Problems',
    sub: 'LeetCode (Java) · HackerRank Gold in Python & SQL',
  },
  {
    icon: '⚡',
    label: 'Hackathons',
    value: '5+ Hackathons',
    sub: 'SIH 2024 & 2025 · IIIT Nagpur Tantrafiesta · RCOEM Filecoin',
  },
  {
    icon: '📜',
    label: 'Certification',
    value: 'JPMorgan Chase',
    sub: 'Software Engineering Simulation · Kafka, REST API, H2',
    certificate: {
      title: 'JPMorgan Chase — Software Engineering Job Simulation',
      image: '/certificates/jpmorgan.jpg',
      pdf: '/certificates/jpmorgan.pdf',
    },
  },
  {
    icon: '📜',
    label: 'Certification',
    value: 'NVIDIA',
    sub: 'Fundamentals of Deep Learning · Feb 2026',
    certificate: {
      title: 'NVIDIA — Fundamentals of Deep Learning',
      image: '/certificates/nvidia.jpg',
      pdf: '/certificates/nvidia.pdf',
    },
  },
  {
    icon: '📜',
    label: 'Certification',
    value: 'AICTE — EduSkills',
    sub: 'Web Full Stack Developer Virtual Internship · Oct–Dec 2024',
    certificate: {
      title: 'AICTE — Web Full Stack Developer Virtual Internship',
      image: '/certificates/aicte.png',
      pdf: '/certificates/aicte.pdf',
    },
  },
  {
    icon: '👥',
    label: 'Leadership',
    value: 'Mini Project Team Lead',
    sub: 'TRUST-AGENT · College Art Club Member (2 yrs)',
  },
]