
export interface WorkerSignal {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  workHours: number;
  sentimentScore: number;
  prReviews: number;
  retentionProbability: number;
  seniority?: string; // Added to match profile requirements
}

export interface ExecutiveSummary {
  headline: string;
  keyInsights: string[];
  coachingPrompts: string[];
  riskAssessment: 'Low' | 'Medium' | 'High';
}

export type ViewType = 'Overview' | 'Team Heatmap' | 'Privacy Vault';

export type UserRole = 'admin' | 'employee' | null;
