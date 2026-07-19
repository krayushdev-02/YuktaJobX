export interface User {
  id: string;
  email: string;
  passwordHash: string;
  role: 'GUEST' | 'JOB_SEEKER' | 'EMPLOYER' | 'RECRUITER' | 'ADMIN';
  companyId?: string;
  createdAt: string;
}

export interface Profile {
  id: string;
  userId: string;
  fullName: string;
  title: string;
  bio: string;
  avatarUrl: string;
  resumeUrl: string;
  resumeParsedText: string;
  skills: string[];
  experience: {
    id: string;
    title: string;
    company: string;
    start: string;
    end: string;
    description: string;
  }[];
  education: {
    id: string;
    school: string;
    degree: string;
    field: string;
    year: string;
  }[];
  location: string;
  website: string;
  github: string;
  linkedin: string;
}

export interface Company {
  id: string;
  name: string;
  logoUrl: string;
  coverUrl: string;
  description: string;
  website: string;
  industry: string;
  size: string;
  locations: string[];
  verified: boolean;
  subscriptionPlan: 'FREE' | 'GROWTH' | 'ENTERPRISE';
  rating: number;
  benefits: string[];
  culture: string;
}

export interface Job {
  id: string;
  companyId: string;
  title: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  salaryMin: number;
  salaryMax: number;
  currency: string;
  experienceMin: number;
  experienceMax: number;
  location: string;
  workMode: 'REMOTE' | 'HYBRID' | 'ONSITE';
  jobType: 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'INTERNSHIP';
  skillsRequired: string[];
  isFeatured: boolean;
  verified: boolean;
  status: 'OPEN' | 'CLOSED';
  createdAt: string;
}

export interface Application {
  id: string;
  jobId: string;
  seekerId: string;
  resumeUrl: string;
  coverLetter: string;
  status: 'APPLIED' | 'SCREENING' | 'INTERVIEW' | 'OFFER' | 'REJECTED' | 'HIRED';
  aiMatchScore: number;
  aiMatchExplanation: string;
  statusHistory: { status: string; date: string; notes: string }[];
  createdAt: string;
}

export interface SavedJob {
  id: string;
  userId: string;
  jobId: string;
  createdAt: string;
}

export interface Interview {
  id: string;
  applicationId: string;
  title: string;
  scheduledAt: string;
  location: string;
  meetingLink?: string;
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
  notes?: string;
  feedback?: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  isRead: boolean;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  content: string;
  type: 'INFO' | 'WARNING' | 'APPLICATION_STATUS' | 'INTERVIEW';
  isRead: boolean;
  createdAt: string;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  coverUrl: string;
  author: string;
  category: string;
  readTime: string;
  createdAt: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const INITIAL_COMPANIES: Company[] = [
  {
    id: "c-1",
    name: "YuktaCorp AI",
    logoUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&h=100&fit=crop&crop=faces",
    coverUrl: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200&h=400&fit=crop",
    description: "YuktaCorp AI is leading the next wave of intelligent agents and cognitive process automation for enterprises globally.",
    website: "https://yuktacorp.ai",
    industry: "Artificial Intelligence",
    size: "50-250 employees",
    locations: ["San Francisco, CA", "Bangalore, India", "London, UK"],
    verified: true,
    subscriptionPlan: "ENTERPRISE",
    rating: 4.8,
    benefits: ["Unlimited PTO", "Health & Dental Coverage", "Remote First Working", "Annual Learning Stipend"],
    culture: "Innovators first, collaborative environment with a huge emphasis on building high-impact cognitive tools."
  },
  {
    id: "c-2",
    name: "Stripe",
    logoUrl: "https://images.unsplash.com/photo-1614680376593-902f74fa0d41?w=100&h=100&fit=crop",
    coverUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&h=400&fit=crop",
    description: "Financial infrastructure for the internet. Stripe helps millions of companies start, run, and scale their businesses online.",
    website: "https://stripe.com",
    industry: "Fintech",
    size: "1000-5000 employees",
    locations: ["Dublin, Ireland", "San Francisco, CA", "Singapore"],
    verified: true,
    subscriptionPlan: "ENTERPRISE",
    rating: 4.6,
    benefits: ["Robust Pension matching", "Comprehensive Wellness program", "Catered office meals", "Home office budget"],
    culture: "Meticulous documentation, writing-first culture, high ownership, and clean engineering standards."
  },
  {
    id: "c-3",
    name: "Vercel",
    logoUrl: "https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=100&h=100&fit=crop",
    coverUrl: "https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&h=400&fit=crop",
    description: "Vercel provides the developer experience and infrastructure to build, deploy, and scale frontend applications globally.",
    website: "https://vercel.com",
    industry: "Cloud Infrastructure",
    size: "250-500 employees",
    locations: ["Remote", "New York, NY"],
    verified: true,
    subscriptionPlan: "GROWTH",
    rating: 4.7,
    benefits: ["100% remote working", "New MacBook Pro + Monitor", "Equity options", "Parental leave policy"],
    culture: "Obsession with performance, speed, elegant UI/UX design, and open-source contributions."
  },
  {
    id: "c-4",
    name: "Supabase",
    logoUrl: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=100&h=100&fit=crop",
    coverUrl: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1200&h=400&fit=crop",
    description: "Supabase is an open source Firebase alternative. Build production-grade backends with Postgres, Auth, Realtime, and Storage.",
    website: "https://supabase.com",
    industry: "Database & Cloud",
    size: "100-250 employees",
    locations: ["Singapore", "Remote"],
    verified: true,
    subscriptionPlan: "FREE",
    rating: 4.9,
    benefits: ["Remote work stipends", "Co-working membership", "Generous equity grant", "Flexible schedule"],
    culture: "Open source core, engineering-led, remote asynchronous collaboration, highly active community focus."
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: "u-seeker",
    email: "seeker@yukta.com",
    passwordHash: "seeker123",
    role: "JOB_SEEKER",
    createdAt: "2026-01-10T12:00:00Z"
  },
  {
    id: "u-employer",
    email: "employer@yukta.com",
    passwordHash: "employer123",
    role: "EMPLOYER",
    companyId: "c-1",
    createdAt: "2026-01-11T12:00:00Z"
  },
  {
    id: "u-recruiter",
    email: "recruiter@yukta.com",
    passwordHash: "recruiter123",
    role: "RECRUITER",
    createdAt: "2026-01-12T12:00:00Z"
  },
  {
    id: "u-admin",
    email: "admin@yukta.com",
    passwordHash: "admin123",
    role: "ADMIN",
    createdAt: "2026-01-01T12:00:00Z"
  }
];

export const INITIAL_PROFILES: Profile[] = [
  {
    id: "p-seeker",
    userId: "u-seeker",
    fullName: "Alex Rivera",
    title: "Senior Full Stack Engineer",
    bio: "Passionate developer specialized in React, Next.js, and scalable Node.js microservices. Building AI solutions that matter.",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=faces",
    resumeUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    resumeParsedText: "Alex Rivera. Senior Full Stack Engineer. Skills: React, Next.js, TypeScript, Node.js, Python, PostgreSQL, REST APIs. Experience: 4 years at TechSol, 2 years at Innovate LLC.",
    skills: ["React", "Next.js", "TypeScript", "Node.js", "Python", "PostgreSQL", "Tailwind CSS", "REST APIs", "OpenAI API"],
    experience: [
      {
        id: "exp-1",
        title: "Senior Frontend Engineer",
        company: "Innovate LLC",
        start: "2024-03",
        end: "Present",
        description: "Leading migration of core dashboard to Next.js App Router. Built reusable charting modules and automated code generation workflows using LLMs."
      },
      {
        id: "exp-2",
        title: "Full Stack Developer",
        company: "TechSol India",
        start: "2022-01",
        end: "2024-02",
        description: "Implemented billing gateway services using Stripe, managed Postgres database migrations, and improved application load speeds by 40%."
      }
    ],
    education: [
      {
        id: "edu-1",
        school: "University of California, Berkeley",
        degree: "Bachelor of Science",
        field: "Computer Science",
        year: "2021"
      }
    ],
    location: "San Francisco, CA (Open to Remote)",
    website: "https://alexrivera.dev",
    github: "https://github.com/alexrivera",
    linkedin: "https://linkedin.com/in/alexrivera"
  }
];

export const INITIAL_JOBS: Job[] = [
  {
    id: "j-1",
    companyId: "c-1",
    title: "Senior AI Engineer (Agentic AI)",
    description: "We are seeking a brilliant AI Engineer to design, build, and optimize next-generation AI agents capable of autonomous code-writing and decision making. You will play a crucial role in building our core proprietary agent runtime framework.",
    requirements: [
      "3+ years experience with OpenAI, Gemini, or Claude APIs.",
      "Proficient in Python, LangChain, or LlamaIndex.",
      "Deep understanding of vector databases (Pinecone, pgvector).",
      "Experience deploying LLM applications to production (monitoring, rate limits, prompt engineering)."
    ],
    responsibilities: [
      "Design autonomous agent structures with tool-calling capabilities.",
      "Optimize agent loops for speed, token efficiency, and accuracy.",
      "Collaborate with backend engineers to integrate agent workflows into our dashboard app.",
      "Research the latest state-of-the-art papers on agent planning and fine-tuning."
    ],
    salaryMin: 140000,
    salaryMax: 185000,
    currency: "USD",
    experienceMin: 3,
    experienceMax: 7,
    location: "San Francisco, CA",
    workMode: "HYBRID",
    jobType: "FULL_TIME",
    skillsRequired: ["Python", "OpenAI API", "Vector Databases", "LangChain", "TypeScript"],
    isFeatured: true,
    verified: true,
    status: "OPEN",
    createdAt: "2026-07-15T09:30:00Z"
  },
  {
    id: "j-2",
    companyId: "c-1",
    title: "Lead Frontend Developer",
    description: "Join us in crafting the absolute best user interface for scheduling, managing, and reviewing autonomous agent fleets. You will own the UX design implementation from scratch using Tailwind CSS v4, shadcn/ui, and React 19.",
    requirements: [
      "5+ years of production experience in frontend engineering.",
      "Expert knowledge of React, Next.js (App Router), and TypeScript.",
      "Passionate about pixel-perfect implementation, layout aesthetics, and micro-animations.",
      "Experience with state management libraries like Zustand or Redux."
    ],
    responsibilities: [
      "Develop custom dashboard panels displaying live streaming logs from agents.",
      "Optimize rendering lists and charts using canvas/SVG overlays.",
      "Maintain a design system alongside UI/UX designers.",
      "Mentor junior frontend engineers in writing clean, reusable components."
    ],
    salaryMin: 120000,
    salaryMax: 160000,
    currency: "USD",
    experienceMin: 5,
    experienceMax: 10,
    location: "Remote (Global)",
    workMode: "REMOTE",
    jobType: "FULL_TIME",
    skillsRequired: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Zustand"],
    isFeatured: true,
    verified: true,
    status: "OPEN",
    createdAt: "2026-07-16T11:00:00Z"
  },
  {
    id: "j-3",
    companyId: "c-2",
    title: "Staff Payment Infrastructure Engineer",
    description: "We are seeking a seasoned Backend Engineer to work on Stripe Core Billing rails. You will help build low-latency interfaces that process billions of events daily while enforcing absolute system correctness.",
    requirements: [
      "7+ years of experience in backend infrastructure (Java, Ruby, or Go).",
      "Deep expertise in database transactions, concurrency, and idempotent API designs.",
      "Previous experience at a financial technology or payment gateway company is a major plus.",
      "Strong systems-thinking background."
    ],
    responsibilities: [
      "Re-architect multi-region ledger databases for zero-downtime upgrades.",
      "Review and design APIs that other tech companies integrate into their websites.",
      "Manage scaling bottlenecks on PostgreSQL clusters during Peak Holiday shopping periods."
    ],
    salaryMin: 190000,
    salaryMax: 240000,
    currency: "USD",
    experienceMin: 7,
    experienceMax: 15,
    location: "Dublin, Ireland",
    workMode: "ONSITE",
    jobType: "FULL_TIME",
    skillsRequired: ["Go", "Ruby", "PostgreSQL", "Distributed Systems"],
    isFeatured: false,
    verified: true,
    status: "OPEN",
    createdAt: "2026-07-12T08:00:00Z"
  },
  {
    id: "j-4",
    companyId: "c-3",
    title: "Senior Full Stack Devops Engineer",
    description: "Vercel is looking for a DevOps Engineer with rich experience building developer pipelines, container orchestrations, and CDN routing logic at scale. You will work on enhancing edge function middleware loading speeds.",
    requirements: [
      "4+ years experience in platform engineering.",
      "Solid knowledge of AWS, Cloudflare, or Vercel architectures.",
      "Excellent skill with shell scripting, Docker, and infrastructure as code (Terraform).",
      "Knowledge of Node.js or Rust."
    ],
    responsibilities: [
      "Implement zero-downtime routing strategies for edge middleware.",
      "Maintain automated CI/CD deployment logic for over 50 service pipelines.",
      "Coordinate with engineering team to decrease container cold-start delay."
    ],
    salaryMin: 130000,
    salaryMax: 175000,
    currency: "USD",
    experienceMin: 4,
    experienceMax: 8,
    location: "Remote (USA/Europe)",
    workMode: "REMOTE",
    jobType: "FULL_TIME",
    skillsRequired: ["AWS", "Docker", "Terraform", "Rust", "Node.js"],
    isFeatured: true,
    verified: true,
    status: "OPEN",
    createdAt: "2026-07-17T14:22:00Z"
  },
  {
    id: "j-5",
    companyId: "c-4",
    title: "Junior Backend Developer",
    description: "Supabase is looking for a junior backend developer to join the Auth services team. You'll contribute to extending support for OAuth providers, passkeys, and multi-factor authentication inside our Go/Rust codebase.",
    requirements: [
      "1-2 years coding experience in Go, Node.js, or Rust.",
      "Basic understanding of JWTs, OAuth protocol, and relational databases.",
      "Active participant in open-source projects is highly regarded.",
      "Strong desire to learn."
    ],
    responsibilities: [
      "Fix bugs related to email template rendering and link redirections.",
      "Write unit tests for authentication flow middlewares.",
      "Review community PRs and provide support in developer forums."
    ],
    salaryMin: 70000,
    salaryMax: 95000,
    currency: "USD",
    experienceMin: 1,
    experienceMax: 3,
    location: "Singapore",
    workMode: "HYBRID",
    jobType: "FULL_TIME",
    skillsRequired: ["Go", "JWT", "OAuth", "PostgreSQL"],
    isFeatured: false,
    verified: false,
    status: "OPEN",
    createdAt: "2026-07-18T10:00:00Z"
  }
];

export const INITIAL_APPLICATIONS: Application[] = [
  {
    id: "app-1",
    jobId: "j-1",
    seekerId: "p-seeker",
    resumeUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    coverLetter: "Hi Team, I am really excited about building cognitive agent loops. I have experience utilizing OpenAI and LangChain in my previous roles, and I'd love to apply my skill sets to YuktaCorp AI's future projects.",
    status: "INTERVIEW",
    aiMatchScore: 88,
    aiMatchExplanation: "Highly compatible! Candidate has direct matches for React, Next.js, and TypeScript, along with experience using the OpenAI API. Slight skill gap in vector databases and Python, but highly qualified overall.",
    statusHistory: [
      { status: "APPLIED", date: "2026-07-16T12:00:00Z", notes: "Application submitted via YuktaJobX." },
      { status: "SCREENING", date: "2026-07-17T09:00:00Z", notes: "ATS match confirmed candidate meets core criteria." },
      { status: "INTERVIEW", date: "2026-07-18T14:30:00Z", notes: "Technical interview scheduled with Lead AI Lead." }
    ],
    createdAt: "2026-07-16T12:00:00Z"
  }
];

export const INITIAL_INTERVIEWS: Interview[] = [
  {
    id: "int-1",
    applicationId: "app-1",
    title: "YuktaCorp AI - Technical Coding & Agents Design",
    scheduledAt: "2026-07-22T10:00:00Z",
    location: "Google Meet",
    meetingLink: "https://meet.google.com/abc-defg-hij",
    status: "SCHEDULED",
    notes: "Review agent loop structures, vector indices, and basic React layout handling. Bring code editor."
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: "n-1",
    userId: "u-seeker",
    title: "Application Status Update",
    content: "Your application for 'Senior AI Engineer (Agentic AI)' at YuktaCorp AI has been moved to: INTERVIEW.",
    type: "APPLICATION_STATUS",
    isRead: false,
    createdAt: "2026-07-18T14:30:00Z"
  },
  {
    id: "n-2",
    userId: "u-seeker",
    title: "Interview Scheduled",
    content: "Technical Coding interview with YuktaCorp AI is scheduled for July 22, 2026, at 10:00 AM.",
    type: "INTERVIEW",
    isRead: false,
    createdAt: "2026-07-18T14:32:00Z"
  }
];

export const INITIAL_MESSAGES: Message[] = [
  {
    id: "msg-1",
    senderId: "u-employer",
    receiverId: "u-seeker",
    content: "Hi Alex, we reviewed your resume and really like your React/Next.js experience. Are you available for a brief technical screening call next week?",
    isRead: true,
    createdAt: "2026-07-17T08:50:00Z"
  },
  {
    id: "msg-2",
    senderId: "u-seeker",
    receiverId: "u-employer",
    content: "Hi there! Yes, absolutely. I would be thrilled to talk. I am free most mornings before 11 AM PST. Let me know what slot works best!",
    isRead: true,
    createdAt: "2026-07-17T09:10:00Z"
  },
  {
    id: "msg-3",
    senderId: "u-employer",
    receiverId: "u-seeker",
    content: "Perfect. I have scheduled it on the platform for July 22nd. You should have received a notification with the link. Looking forward to it!",
    isRead: false,
    createdAt: "2026-07-18T14:35:00Z"
  }
];

export const INITIAL_BLOGS: Blog[] = [
  {
    id: "b-1",
    title: "How to Build a High-Converting Portfolio for Software Engineers",
    slug: "how-to-build-high-converting-portfolio",
    summary: "Discover the exact layout, descriptions, and projects that hiring managers look for when recruiting developers in 2026.",
    content: `
# Creating a Stellar Portfolio

When applying for engineering jobs, a repository of projects is worth more than a dozen certification logos. 
Here are key pillars for your developer portfolio:

## 1. Quality Over Quantity
Do not display 15 simple tutorial apps. Show **2 or 3 high-fidelity applications** that solve actual problems. They should:
* Have clean, modern styles (no default bootstrap templates)
* Feature active authentication and database persistence
* Have production-level deployment setups (Vercel, Netlify)

## 2. Document Your Thought Process
Include a readable README for each project explaining the:
* Tech stack decisions
* Architecture choices
* Obstacles faced and how you overcame them

Follow these steps and you will stand out from 90% of other applicants!
    `,
    coverUrl: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=400&fit=crop",
    author: "Elena Petrova (HR Director)",
    category: "Career Advice",
    readTime: "4 min read",
    createdAt: "2026-07-10T10:00:00Z"
  },
  {
    id: "b-2",
    title: "De-mystifying Agentic Loops: The Future of LLM Development",
    slug: "demystifying-agentic-loops-llm-development",
    summary: "What are agents, how do they schedule execution, and why are they replacing simple linear RAG applications?",
    content: `
# The Shift to Agentic Workflows

In early AI development, we relied on simple single-turn prompt-responses. Today, we build **autonomous loops** that can plan, reflect, and correct themselves.

## Why Agents are Powerful
1. **Tool Usage:** They can read files, write code, query databases, and fetch live search results.
2. **Reflection:** If a task fails or a lint check errors out, the agent inspects the feedback and iterates.
3. **Planning:** Large problems are split into sub-tasks and executed in logical order.

Explore how YuktaJobX integrates agent pipelines to match resumes directly to job descriptions!
    `,
    coverUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=400&fit=crop",
    author: "Dr. Siddharth Kumar (AI Lead)",
    category: "AI & Tech",
    readTime: "6 min read",
    createdAt: "2026-07-15T09:00:00Z"
  }
];

export const INITIAL_FAQS: FAQ[] = [
  {
    id: "f-1",
    question: "How does the AI Match Score work?",
    answer: "Our AI model compares the parsed text of your uploaded resume against the job description requirements, factoring in key skills, years of experience, and location matches to generate a percentage rating and visual explanation.",
    category: "Job Seekers"
  },
  {
    id: "f-2",
    question: "Is there a limit on free job postings?",
    answer: "Free employer accounts can keep up to 3 active job postings. To access candidate ranking tools, boost listings, or post more roles, explore our Growth and Enterprise pricing tiers.",
    category: "Employers"
  },
  {
    id: "f-3",
    question: "How do I participate in mock interviews?",
    answer: "Navigate to the 'AI Interview Coach' tab inside the AI tools section, select your target category (e.g., Software Development, Product Management), and start. You will receive prompt questions, type or dictate your answers, and receive analytical performance scores.",
    category: "Job Seekers"
  }
];
