export interface ProjectItem {
  id: string;
  index: string;
  category: 'ai' | 'systems';
  domainLabel: string;
  title: string;
  summary: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  repoName: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  metric: string;
}

export interface CertificateItem {
  title: string;
  issuerNote: string;
  url?: string;
}

export type CertificateCategory = 'hackathons' | 'programming' | 'softskills';

export const PROFILE = {
  monogram: 'PK',
  name: 'Kollipara Pavan Kumar',
  headlineRole: 'AI Systems & Full-Stack Builder',
  disciplines: 'Software Engineer · AI/ML Engineer · Web Developer',
  kicker: 'B.Tech CSE 2026 · Kalasalingam Academy · IEEE ICAAIC Author',
  quote: 'Code is not just logic — it’s the art of turning ideas into experiences.',
  bioParagraphs: [
    'I’m Kollipara Pavan Kumar, a Software & AI/ML Engineer who believes great software lives at the intersection of logic and creativity. I turn real-world problems into elegant, scalable digital experiences — from network intrusion detection systems to AI-powered learning platforms.',
    'I graduated with a B.Tech in Computer Science and Engineering (2026) from Kalasalingam Academy of Research and Education with a CGPA of 8.74. I combine academic rigour with hands-on systems engineering, an IEEE Xplore publication, and competitive hackathon experience.'
  ],
  driveStatement:
    'I build systems that learn and act reliably — from adaptive assessments and fine-tuned language models to real-time threat detection and agentic calendar workflows.',
  focusAreas: [
    'Artificial Intelligence',
    'Full-Stack Engineering',
    'Research & Publication',
    'Cybersecurity',
    'Hackathons',
    'Open Source'
  ],
  links: {
    resume: 'https://drive.google.com/file/d/1XrtOSeZzfJwt36tb1TP_wKTvkqJBzIv5/view?usp=sharing',
    github: 'https://github.com/Kpavan2023',
    linkedin: 'https://www.linkedin.com/in/pavan-kumar-kollipara-443947268/',
    email: 'pavankumarkollipara2@gmail.com'
  }
} as const;

export const EDUCATION: EducationItem[] = [
  {
    period: '2022 – 2026',
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'Kalasalingam Academy of Research and Education',
    metric: 'CGPA 8.74 · Graduated 2026'
  },
  {
    period: '2020 – 2022',
    degree: 'Senior Secondary (MPC)',
    institution: 'Narayana Junior College',
    metric: '96.6%'
  }
];


export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming Languages',
    items: [
      'Java',
      'Python',
      'SQL'
    ]
  },
  {
    category: 'Web & Backend',
    items: [
      'HTML5',
      'CSS3',
      'Flask',
      'FastAPI',
      'REST API Development',
      'API Integration',
      'MySQL'
    ]
  },
  {
    category: 'AI / ML',
    items: [
      'Machine Learning',
      'Deep Learning',
      'TensorFlow',
      'PyTorch',
      'Transformers',
      'Model Fine-Tuning'
    ]
  },
  {
    category: 'Applied AI & Agentic Systems',
    items: [
      'AI Agent Development',
      'Agentic Workflows',
      'LLM Integration',
      'AI-Powered Application Development',
      'Prompt Engineering',
      'LangChain',
      'LangGraph',
      'AI-Assisted Development',
      'AI Workflow Automation'
    ]
  },
  {
    category: 'Tools & Platforms',
    items: [
      'Firebase',
      'Supabase',
      'Git',
      'GitHub',
      'VS Code',
      'IntelliJ IDEA',
      'Google Colab',
      'Kaggle'
    ]
  },
  {
    category: 'Core Computer Science',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'Problem Solving'
    ]
  }
];


export const PROJECTS: ProjectItem[] = [
  {
    id: 'intrusion-detection',
    index: '01.',
    category: 'systems',
    domainLabel: 'Cybersecurity · Applied ML',
    title: 'Intrusion Detection System',
    summary:
      'Real-time network threat detection combining deep neural networks and gradient-boosted trees with explainable alert scoring and multi-channel notifications.',
    highlights: [
      'ML-based network intrusion detection trained on UNSW-NB15 using DNN + LightGBM (93.21% accuracy)',
      'Operations dashboard with live alert visualization, geolocation context, and risk-level scoring',
      'OTP-protected login, Twilio SMS / email alert dispatch, and LIME model explainability'
    ],
    stack: ['React', 'Flask', 'TensorFlow', 'LightGBM', 'MySQL'],
    githubUrl: 'https://github.com/Kpavan2023/Real-Time-Intrusion-Detection-System',
    repoName: 'Real-Time-Intrusion-Detection-System'
  },
  {
    id: 'smart-library',
    index: '02.',
    category: 'systems',
    domainLabel: 'Desktop Systems · Database',
    title: 'Smart Library Manager',
    summary:
      'Role-separated desktop library management platform featuring dedicated admin and reader workflows backed by relational MySQL persistence.',
    highlights: [
      'Structured desktop application built for reliable catalog, circulation, and record management',
      'Dedicated admin and user dashboards for inventory tracking and borrower operations',
      'MySQL database integration over JDBC with role-based authentication'
    ],
    stack: ['Java Swing', 'MySQL', 'JDBC'],
    githubUrl: 'https://github.com/Kpavan2023/Smart_Library_Manager',
    repoName: 'Smart_Library_Manager'
  },
  {
    id: 'smartqgen',
    index: '03.',
    category: 'ai',
    domainLabel: 'AI & NLP · Full-Stack',
    title: 'SmartQGen',
    summary:
      'End-to-end automated assessment generator leveraging LoRA fine-tuned T5 and DistilBERT models behind a FastAPI and TypeScript React interface.',
    highlights: [
      'Automated question generation pipeline transforming educational source text into structured assessments',
      'Fine-tuned T5 with LoRA adapters and DistilBERT for domain-specific question-answer synthesis',
      'Full-stack architecture pairing a React + TypeScript + Tailwind frontend with FastAPI and Supabase'
    ],
    stack: ['Python', 'T5 + LoRA', 'DistilBERT', 'FastAPI', 'React', 'TypeScript', 'Tailwind', 'Supabase'],
    githubUrl: 'https://github.com/Kpavan2023/SmartQGen',
    repoName: 'SmartQGen'
  },
  {
    id: 'meeting-assistant',
    index: '04.',
    category: 'ai',
    domainLabel: 'Agentic AI · Calendar Automation',
    title: 'Conversational Meeting Booking Assistant',
    summary:
      'Stateful multi-step LangGraph assistant that negotiates availability and schedules Google Calendar meetings through natural-language conversation.',
    highlights: [
      'Conversational agent automating end-to-end meeting scheduling through natural-language dialogue',
      'Multi-step stateful agentic graph orchestration engineered with LangGraph',
      'FastAPI backend integrating OpenAI GPT-3.5, Google Calendar API, and Firebase'
    ],
    stack: ['Python', 'FastAPI', 'LangGraph', 'OpenAI GPT-3.5', 'Firebase'],
    githubUrl: 'https://github.com/Kpavan2023/conversational_ai_agent_for_smart_meeting_booking',
    repoName: 'conversational_ai_agent_for_smart_meeting_booking'
  }
];

export const PUBLICATION = {
  badge: 'IEEE Xplore · 2025',
  title:
    'An AI-Powered Smart Learning Platform Integrating Adaptive Assessments, Personalized Learning Paths, and Performance Analytics',
  venue: 'ICAAIC 2025 — 4th Intl. Conference on Applied AI & Computing',
  doi: '10.1109/ICAAIC64647.2025.11330782',
  description:
    'Proposes an AI-powered smart learning platform integrating adaptive assessments, personalized learning paths, and predictive analytics. The system leverages machine learning techniques to analyze learner performance and dynamically recommend educational resources tailored to individual needs.',
  paperUrl: 'https://ieeexplore.ieee.org/document/11330782',
  certificateUrl: 'https://drive.google.com/file/d/1Mb-mSTp5lkC_dI8trd4MjaDDifz7Sq8F/view?usp=sharing'
} as const;

export const CERTIFICATES: Record<CertificateCategory, { label: string; items: CertificateItem[] }> = {
  hackathons: {
    label: 'Hackathons',
    items: [
      {
        title: 'IIT Madras Encryptcon',
        issuerNote: 'Verified Credential',
        url: 'https://drive.google.com/file/d/19F9MNVgAvmueNqr0MheRCOMLLKS2CaYK/view?usp=sharing'
      },
      {
        title: 'GenNext Vision Hackathon',
        issuerNote: 'Participation Record'
      },
      {
        title: 'KARE HackerZone 2.0',
        issuerNote: 'Participation Record'
      }
    ]
  },
  programming: {
    label: 'Programming',
    items: [
      {
        title: 'Java Programming A–Z',
        issuerNote: 'Verified Credential',
        url: 'https://drive.google.com/file/d/1998kG34LpYSKry9-AuvPW7brYyMUqX1u/view?usp=sharing'
      },
      {
        title: 'Oracle Cloud Infrastructure Foundations',
        issuerNote: 'Verified Credential',
        url: 'https://drive.google.com/file/d/179MjOtLiy7G04FZMPMuxRkt86J5UDI-o/view?usp=sharing'
      }
    ]
  },
  softskills: {
    label: 'Soft Skills',
    items: [
      {
        title: 'Soft Skills',
        issuerNote: 'Verified Credential',
        url: 'https://drive.google.com/file/d/196YajFHx1rHYChmrCJIAVQrPNfhatEpD/view?usp=sharing'
      },
      {
        title: 'Soft Skills Development',
        issuerNote: 'Verified Credential',
        url: 'https://drive.google.com/file/d/17BAosvqSycaYwJwyCxjNAx7wt2yCI_aK/view?usp=sharing'
      }
    ]
  }
};
