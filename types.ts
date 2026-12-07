export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  productInterest: string;
  budget: string;
  urgency: 'Low' | 'Medium' | 'High';
  status: 'New' | 'Contacted' | 'Interested' | 'Closed' | 'Lost';
  notes: string;
  lastContactDate?: string;
}

export interface SalesMetric {
  label: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down' | 'neutral';
}

export interface AutomationTemplate {
  title: string;
  description: string;
  content: string; // Code or Script
  type: 'email' | 'script' | 'chatbot' | 'form';
}

export enum AIModel {
  FLASH = 'gemini-2.5-flash',
  PRO = 'gemini-3-pro-preview'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface DayPlan {
  day: number;
  topic: string;
  summary: string;
}

export interface CourseOutline {
  title: string;
  description: string;
  days: DayPlan[];
}

export interface MiniProject {
  title: string;
  description: string;
  datasetSource: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface LessonContent {
  explanation: string;
  codeExample: string;
  miniProject: MiniProject;
  quiz: QuizQuestion[];
}

export interface AutomationAsset {
  videoScript: string;
  voiceoverText: string;
  thumbnailPrompt: string;
}