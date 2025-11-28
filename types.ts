export interface Project {
  title: string;
  type: string;
  period: string;
  description: string[];
  tech?: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export enum ChatSender {
  USER = 'user',
  AI = 'ai'
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: ChatSender;
  isTyping?: boolean;
}