export enum Sentiment {
  Positive = 'Positive',
  Neutral = 'Neutral',
  Negative = 'Negative',
  Angry = 'Angry',
  Urgent = 'Urgent',
  Confused = 'Confused'
}

export type ResponseTone = 'Professional' | 'Friendly' | 'Empathetic' | 'Formal' | 'Direct';
export type ResponseLength = 'Concise' | 'Standard' | 'Detailed';

export interface ResponseConfig {
  tone: ResponseTone;
  length: ResponseLength;
  context?: string;
}

export interface EmailAnalysis {
  sentiment: Sentiment;
  intent: string;
  urgencyScore: number; // 1-10
  summary: string;
  suggestedReply: string;
  confidence: number;
}

export interface Email {
  id: string;
  sender: string;
  senderEmail: string;
  subject: string;
  body: string;
  timestamp: string;
  isRead: boolean;
  status: 'unprocessed' | 'analyzing' | 'processed' | 'replied';
  analysis?: EmailAnalysis;
  draftReply?: string;
}

export interface ActivityDataPoint {
    name: string;
    emails: number;
}

export interface LogEntry {
    id: string;
    message: string;
    timestamp: string;
    type: 'info' | 'success' | 'warning';
}

export interface DashboardStats {
  totalEmails: number;
  sentimentBreakdown: { name: string; value: number; color: string }[];
  avgResponseTime: string;
  accuracy: number;
  activityData: ActivityDataPoint[];
  recentLogs: LogEntry[];
}