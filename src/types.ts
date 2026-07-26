export interface SkillCategory {
  title: string;
  iconName: string;
  description: string;
  skills: { name: string; level: number; highlight?: boolean; tags?: string[] }[];
}

export interface Project {
  id: string;
  title: string;
  period: string;
  subtitle: string;
  description: string;
  longDescription: string;
  architecture: string[];
  techStack: string[];
  keyFeatures: string[];
  highlights: string[];
  demoType?: 'interactive_api' | 'code_snippet' | 'architecture';
  githubUrl?: string;
  liveUrl?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  date: string;
  verificationId?: string;
  verifyUrl: string;
  skillsLearned: string[];
  description: string;
  badgeColor: string;
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  major: string;
  period: string;
  cgpa: string;
  highlights: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export interface CodeSnippet {
  id: string;
  title: string;
  language: 'java' | 'javascript' | 'sql';
  filename: string;
  description: string;
  code: string;
}
