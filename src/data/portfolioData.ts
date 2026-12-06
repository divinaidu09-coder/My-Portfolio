export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  status?: 'IN PROGRESS';
  description: string;
  features: string[];
  technologies: string[];
  imageUrl: string;
  imageAlt: string;
  projectUrl?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  gradientClass: string;
  skills: string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  degreeOrQualification: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
  location: string;
}

export interface CertificationEntry {
  id: string;
  number: string;
  title: string;
  provider: string;
  date: string;
  certificateUrl?: string;
}

export const PROFILE = {
  brand: 'DIVYASREE.DEV',
  monogram: 'DS',
  greeting: "HELLO, I'M",
  fullName: 'NANDURI EKA DIVYA SREE',
  roleLine1: 'Aspiring AI Engineer',
  roleLine2: 'AI & Machine Learning Enthusiast | Generative AI Explorer',
  heroIntro:
    'I am an Artificial Intelligence and Machine Learning student at Parul University, passionate about developing intelligent applications and exploring innovative AI technologies. I have hands-on academic project experience in Python, Machine Learning, Generative AI, and application development. I am continuously improving my technical knowledge and looking for opportunities to contribute to real-world technology solutions.',
  aboutIntro:
    'I am a motivated B.Tech student specializing in Artificial Intelligence and Machine Learning at Parul University. I am interested in AI Engineering, Machine Learning, Generative AI, and software development. Through academic projects, I have gained hands-on exposure to building AI-powered applications, working with modern development technologies, and analyzing data. I enjoy learning new technologies, solving problems, and developing practical solutions.',
  typingRoles: [
    'Aspiring AI Engineer',
    'Machine Learning Enthusiast',
    'Generative AI Explorer',
    'Python Developer',
  ],
  floatingTech: ['Python', 'AI', 'Machine Learning', 'Generative AI', 'RAG'],
  degreeShort: 'B.Tech AI & ML',
  degree: 'B.Tech – Artificial Intelligence and Machine Learning',
  university: 'Parul University',
  graduationYear: '2027',
  cgpa: '7.29',
  careerGoal: 'Aspiring AI Engineer | AI Engineer Intern',
  email: 'divinaidu09@gmail.com',
  linkedin: 'https://www.linkedin.com/in/divya-sree-nanduri-701b94344/',
  github: 'https://github.com/divinaidu09-coder',
  leetcode: 'https://leetcode.com/u/divyananduri/',
  resumePath: '/assets/aistudio/Eka_Divya_Sree_Resume_7cf8d74a.pdf',
  resumeDownloadName: 'Nanduri_Eka_Divya_Sree_Resume.pdf',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'PROGRAMMING LANGUAGES',
    gradientClass: 'from-[#7C3AED] via-[#A855F7] to-[#3B82F6]',
    skills: ['Python', 'C', 'Java'],
  },
  {
    id: 'databases',
    title: 'DATABASES',
    gradientClass: 'from-[#3B82F6] via-[#22D3EE] to-[#7C3AED]',
    skills: ['SQL', 'MongoDB'],
  },
  {
    id: 'ai',
    title: 'ARTIFICIAL INTELLIGENCE',
    gradientClass: 'from-[#A855F7] via-[#7C3AED] to-[#22D3EE]',
    skills: [
      'Artificial Intelligence',
      'Machine Learning',
      'Generative AI',
      'Prompt Engineering',
      'Large Language Models (LLMs)',
      'Retrieval-Augmented Generation (RAG)',
      'AI Agents',
    ],
  },
  {
    id: 'tools',
    title: 'TOOLS',
    gradientClass: 'from-[#22D3EE] via-[#3B82F6] to-[#A855F7]',
    skills: ['Git', 'GitHub', 'Power BI', 'MS Excel', 'Microsoft Office'],
  },
  {
    id: 'ai-tools',
    title: 'AI TOOLS',
    gradientClass: 'from-[#7C3AED] via-[#3B82F6] to-[#22D3EE]',
    skills: [
      'ChatGPT',
      'Google Gemini',
      'Claude AI',
      'Grok',
      'Sarvam AI',
      'Ollama',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'earthsense-ai',
    number: '01',
    title: 'EARTHSENSE AI',
    subtitle: 'Satellite Image Classification Using Neural Networks',
    category: 'Deep Learning · Geospatial AI',
    description:
      'An AI-based satellite image classification system using Deep Learning and ResNet-50 to identify different land-cover types using Sentinel-2 satellite imagery and the EuroSAT dataset.',
    features: [
      'Satellite image classification.',
      'ResNet-50 architecture.',
      'Sentinel-2 satellite imagery.',
      'EuroSAT dataset.',
      'Forest, Water Bodies, Agricultural Land, Residential, and Industrial Area classification.',
      'Vegetation analysis.',
      'Satellite image comparison.',
      'Location-based civilian risk assessment.',
    ],
    technologies: [
      'Python',
      'Deep Learning',
      'ResNet-50',
      'FastAPI',
      'React.js',
      'OpenStreetMap',
    ],
    imageUrl: '/src/assets/images/earthsense_satellite_ui_1796515718605.jpg',
    imageAlt:
      'EarthSense AI satellite intelligence dashboard showing Sentinel-2 map, ResNet-50 land-cover classification, vegetation NDVI analysis, and risk assessment',
  },
  {
    id: 'novanews',
    number: '02',
    title: 'NOVANEWS',
    subtitle: 'NovaNews – AI-Powered Intelligent News Aggregator',
    category: 'Generative AI · RAG Full-Stack Platform',
    description:
      'A full-stack AI-powered news website that provides personalized news, category-wise filtering, AI-generated summaries, and intelligent article-based question answering.',
    features: [
      'User authentication.',
      'Personalized news feed.',
      'Category-wise news filtering.',
      'Responsive user interface.',
      'AI-powered news summarization.',
      'RAG-based article question answering.',
      'Smart question suggestions.',
      'Intelligent AI responses.',
    ],
    technologies: [
      'Angular',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Python',
      'Flask',
      'LangChain',
      'ChromaDB',
      'Groq Llama 3.3 70B',
    ],
    imageUrl: '/src/assets/images/novanews_ai_ui_1796515719877.jpg',
    imageAlt:
      'NovaNews AI-powered intelligent news aggregator UI showing article cards, category filters, AI summary panel, and RAG QA assistant',
  },
  {
    id: 'supermarket-sales',
    number: '03',
    title: 'SUPERMARKET SALES ANALYSIS DASHBOARD',
    subtitle: 'Interactive Power BI Business Intelligence',
    category: 'Business Intelligence · Data Analytics',
    status: 'IN PROGRESS',
    description:
      'An interactive Power BI dashboard developed to analyze supermarket sales data and identify business trends.',
    features: [
      'Total Sales.',
      'Gross Income.',
      'Total Orders.',
      'Quantity Sold.',
      'Average Sales.',
      'Product line analysis.',
      'City-wise sales.',
      'Payment method analysis.',
      'Customer purchasing patterns.',
      'Interactive visualizations, slicers, and filters.',
    ],
    technologies: [
      'Power BI',
      'Power Query',
      'Data Cleaning',
      'Data Transformation',
      'Data Analysis',
    ],
    imageUrl: '/src/assets/images/supermarket_powerbi_ui_1796514409595.jpg',
    imageAlt:
      'Supermarket Sales Analysis Dashboard Power BI interface showing KPI cards, sales trends, product category chart, city-wise sales, and payment analysis',
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    id: 'parul-university',
    institution: 'PARUL UNIVERSITY',
    degreeOrQualification:
      'Bachelor of Technology – Artificial Intelligence and Machine Learning',
    duration: 'September 2023 – May 2027',
    scoreLabel: 'CGPA',
    scoreValue: '7.29',
    location: 'Vadodara, Gujarat',
  },
  {
    id: 'sri-chaitanya',
    institution: 'SRI CHAITANYA JUNIOR COLLEGE',
    degreeOrQualification: '12th Standard',
    duration: 'June 2022 – April 2023',
    scoreLabel: 'Percentage',
    scoreValue: '87.7%',
    location: 'Machilipatnam, Andhra Pradesh',
  },
  {
    id: 'jawahar-high-school',
    institution: 'JAWAHAR HIGH SCHOOL',
    degreeOrQualification: '10th Standard',
    duration: 'June 2020 – April 2021',
    scoreLabel: 'Percentage',
    scoreValue: '98.66%',
    location: 'Machilipatnam, Andhra Pradesh',
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'cert-01',
    number: '01',
    title: 'Introduction to Generative AI Studio',
    provider: 'Google Cloud × Simplilearn SkillUp',
    date: 'July 2026',
  },
  {
    id: 'cert-02',
    number: '02',
    title: 'Agentic AI Field Course',
    provider: 'LearnHive',
    date: 'December 2026',
  },
  {
    id: 'cert-03',
    number: '03',
    title: 'Introduction to Project Management with ClickUp',
    provider: 'Coursera',
    date: 'August 2026',
  },
  {
    id: 'cert-04',
    number: '04',
    title: 'Introduction to Computer Network and Internet Protocol',
    provider: 'NPTEL',
    date: 'May 2025',
  },
  {
    id: 'cert-05',
    number: '05',
    title: 'Introduction to Internet of Things',
    provider: 'NPTEL',
    date: 'November 2026',
  },
];

export const STRENGTHS: string[] = [
  'Analytical Thinking',
  'Problem Solving',
  'Teamwork',
  'Communication',
  'Adaptability',
  'Time Management',
  'Quick Learning',
  'Team Coordination',
  'Task Planning',
  'Documentation',
  'Requirement Understanding',
  'Attention to Detail',
];

export const LANGUAGES: string[] = ['English', 'Telugu', 'Hindi'];
