export type ProjectStatus = 'Production' | 'Testing' | 'R&D' | 'In Progress' | 'Prototype';

export type ProjectCategory = 
  | 'Voice & Speech' 
  | 'Evaluation & Mentorship' 
  | 'Analytics & Data' 
  | 'Hiring Automation' 
  | 'Core Infrastructure';

export interface Project {
  id: string;
  name: string;
  summary: string;
  liveLink?: string;
  testingLink?: string;
  branch?: string;
  features: string[];
  currentDev: string;
  futureEnhancements?: string;
  contributors: string[];
  onePager?: string;
  database?: string;
  frontendHost?: string;
  backend?: string;
  llm?: string;
  blockers?: string;
  userCount?: string;
  status: ProjectStatus;
  category: ProjectCategory;
  summaryNotes?: string;
  nextSteps?: string;
  requirementsNotes?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  category: 'Leadership' | 'AI & Voice' | 'Pedagogy & Evaluation' | 'Field & Infrastructure';
  bio: string;
  projectsContributed: string[];
  campusLocation?: string;
  avatarUrl?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  readTime: string;
  content?: string;
  link?: string;
  author?: string;
}
