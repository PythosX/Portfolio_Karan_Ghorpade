export interface FeaturedProject {
  id: string;
  title: string;
  repoName: string;
  category: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  accentColor: string;
  year: string;
}

export const KARAN_PROFILE = {
  name: 'Karan Dnyandeo Ghorpade',
  shortName: 'Karan',
  username: 'PythosX',
  role: 'B.Tech Computer Engineering Student',
  heroTitle: 'AI & Full-Stack Builder',
  location: 'Mumbai, Maharashtra, India',
  timezone: 'Asia/Kolkata',
  phone: '+91 8879787320',
  email: 'contact.karanghorpade@gmail.com',
  github: 'https://github.com/PythosX',
  linkedin: 'https://www.linkedin.com/in/karanghorpade',
  avatar: '/profile.png',
  bio: "Hey, I'm Karan (PythosX) — a B.Tech Computer Engineering student from Mumbai building AI-powered developer tools, multi-agent systems, and clean web experiences.",
  languages: ['HTML', 'CSS', 'JavaScript', 'Python'],
  education: [
    {
      institution:
        "Mahavir Education Trust's Shah & Anchor Kutchhi Engineering College, Chembur, Mumbai",
      degree: 'Bachelor of Technology (B.Tech) in Computer Engineering',
      period: '2026 – 2030',
      detail: 'Undergraduate Computer Engineering',
    },
    {
      institution: 'N.G. Acharya & D.K. Marathe College, Chembur, Mumbai',
      degree: 'Higher Secondary Certificate (12th Standard)',
      period: '2026',
      detail: 'Score: 80.5%',
    },
  ],
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'commitcraft',
    title: 'CommitCraft',
    repoName: 'CommitCraft',
    category: 'Developer Tooling',
    description:
      'GitHub Publishing & Commit Automation Platform — Your Code. Your Commits. Your Schedule. Built to publish repositories with clean, ordered, scheduled commits.',
    techStack: ['JavaScript', 'HTML', 'CSS', 'GitHub API', 'Vercel'],
    githubUrl: 'https://github.com/PythosX/CommitCraft',
    liveUrl: 'https://commitcraft-pythosx-smoky.vercel.app',
    accentColor: '#ef4444',
    year: '2026',
  },
  {
    id: 'git-canvas',
    title: 'Git_Canvas',
    repoName: 'Git_Canvas',
    category: 'GitHub Profile Studio',
    description:
      'Build a stunning GitHub profile with expressive layouts, developer-inspired themes, live previews, and automated GitHub statistics.',
    techStack: ['JavaScript', 'HTML', 'CSS', 'GitHub API', 'Vercel'],
    githubUrl: 'https://github.com/PythosX/Git_Canvas',
    liveUrl: 'https://git-canvas-pythosx.vercel.app',
    accentColor: '#f97316',
    year: '2026',
  },
  {
    id: 'dev-analyzer',
    title: 'Dev Analyzer',
    repoName: 'Dev-Analyzer',
    category: 'Analytics Engine',
    description:
      'Deterministic analysis engine for GitHub developers and repositories featuring Developer & Repo Analysis, Battle Mode, Roast Mode, and intelligence reports.',
    techStack: ['TypeScript', 'JavaScript', 'GitHub API', 'Vercel'],
    githubUrl: 'https://github.com/PythosX/Dev-Analyzer',
    liveUrl: 'https://git-verdict-pythosx.vercel.app/',
    accentColor: '#3b82f6',
    year: '2026',
  },
  {
    id: 'pythos-studio',
    title: 'Pythos_Studio',
    repoName: 'Pythos_Studio',
    category: 'Tech Blog Platform',
    description:
      'The Tech Blog Studio { Pythos Studio } — technology made understandable, built by curiosity with clean editorial layouts.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    githubUrl: 'https://github.com/PythosX/Pythos_Studio',
    liveUrl: 'https://pythosstudiopythosx-three.vercel.app',
    accentColor: '#a855f7',
    year: '2026',
  },
  {
    id: 'shadow-assistant',
    title: 'Shadow Assistant',
    repoName: 'Shadow-Assistant-V2',
    category: 'Hackathon AI Agent',
    description:
      'WeCodeCoder 30-hour Hackathon project — an AI-powered DM assistant that retrieves creator memory, handles routine Telegram replies in real time, and escalates sponsorships and business opportunities.',
    techStack: ['Python', 'AI Agents', 'Telegram Bot API', 'Memory RAG'],
    githubUrl: 'https://github.com/PythosX/Shadow-Assistant-V2',
    liveUrl: 'https://shadow-alpha-ebon.vercel.app',
    accentColor: '#dc2626',
    year: '2026',
  },
  {
    id: 'agentix',
    title: 'Agentix',
    repoName: 'Agentix',
    category: '24h Hackathon • Multi-Agent',
    description:
      'A multi-agent AI workspace where different models collaborate, challenge each other, and specialize in different tasks into one intelligent workflow.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Multi-Agent AI'],
    githubUrl: 'https://github.com/PythosX/Agentix',
    accentColor: '#10b981',
    year: '2026',
  },
  {
    id: 'system',
    title: 'System',
    repoName: 'System',
    category: 'Productivity & Study OS',
    description:
      'Cinematic, manhwa-inspired personal productivity and adaptive study management system featuring Quest Center, Goal System, Chronicle calendar, and Memory Vault.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Motion'],
    githubUrl: 'https://github.com/PythosX/System',
    accentColor: '#06b6d4',
    year: '2026',
  },
  {
    id: 'vibescan',
    title: 'VibeScan',
    repoName: 'VibeScan',
    category: 'AI Language Analyzer',
    description:
      'Read between the vibes — AI dating-profile language interpretation that breaks down bios or screenshots into positive, ambiguous, and concerning signals.',
    techStack: ['JavaScript', 'HTML', 'CSS', 'AI Vision', 'Vercel'],
    githubUrl: 'https://github.com/PythosX/VibeScan',
    liveUrl: 'https://vibescan-pythosx.vercel.app/',
    accentColor: '#ec4899',
    year: '2026',
  },
];
