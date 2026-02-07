
import React from 'react';
import { LayoutDashboard, Flame, ShieldCheck, TrendingUp, UserCheck } from 'lucide-react';
import { WorkerSignal } from './types';

// Aggregated from the provided synthetic dataset focusing on recent trends
export const MOCK_WORKERS: WorkerSignal[] = [
  { 
    id: 'bdd640fb', 
    name: 'Daniel Doyle', 
    email: 'd.doyle@talentengine.ai', 
    role: 'Product Manager', 
    department: 'Product', 
    workHours: 8.5, 
    sentimentScore: 0.82, 
    prReviews: 1.2, 
    retentionProbability: 0.88 
  },
  { 
    id: '8b9d2434', 
    name: 'Javier Johnson', 
    email: 'j.johnson@talentengine.ai', 
    role: 'Designer', 
    department: 'Design', 
    workHours: 11.8, 
    sentimentScore: 0.22, 
    prReviews: 1.1, 
    retentionProbability: 0.35 
  },
  { 
    id: '9a1de644', 
    name: 'Cristian Santos', 
    email: 'c.santos@talentengine.ai', 
    role: 'Designer', 
    department: 'Design', 
    workHours: 11.5, 
    sentimentScore: 0.18, 
    prReviews: 0.8, 
    retentionProbability: 0.28 
  },
  { 
    id: '72ff5d2a', 
    name: 'Rhonda Smith', 
    email: 'r.smith@talentengine.ai', 
    role: 'Designer', 
    department: 'Design', 
    workHours: 8.2, 
    sentimentScore: 0.95, 
    prReviews: 6.2, 
    retentionProbability: 0.97 
  },
  { 
    id: '6c307511', 
    name: 'Christopher Bernard', 
    email: 'c.bernard@talentengine.ai', 
    role: 'Designer', 
    department: 'Design', 
    workHours: 8.1, 
    sentimentScore: 0.94, 
    prReviews: 5.8, 
    retentionProbability: 0.96 
  },
  { 
    id: '6142ea7d', 
    name: 'Ryan Munoz', 
    email: 'r.munoz@talentengine.ai', 
    role: 'QA Engineer', 
    department: 'Engineering', 
    workHours: 11.4, 
    sentimentScore: 0.28, 
    prReviews: 1.1, 
    retentionProbability: 0.31 
  },
  { 
    id: '759cde66', 
    name: 'Valerie Gray', 
    email: 'v.gray@talentengine.ai', 
    role: 'Designer', 
    department: 'Design', 
    workHours: 11.2, 
    sentimentScore: 0.24, 
    prReviews: 0.5, 
    retentionProbability: 0.33 
  },
  { 
    id: 'a0ee89ae', 
    name: 'Shannon Ray', 
    email: 's.ray@talentengine.ai', 
    role: 'Software Engineer', 
    department: 'Engineering', 
    workHours: 11.6, 
    sentimentScore: 0.29, 
    prReviews: 0.7, 
    retentionProbability: 0.38 
  },
  { 
    id: 'a9488d99', 
    name: 'Dylan Miller', 
    email: 'd.miller@talentengine.ai', 
    role: 'Designer', 
    department: 'Design', 
    workHours: 11.3, 
    sentimentScore: 0.26, 
    prReviews: 0.8, 
    retentionProbability: 0.34 
  },
  { 
    id: '614ff3d7', 
    name: 'Mark Diaz', 
    email: 'm.diaz@talentengine.ai', 
    role: 'QA Engineer', 
    department: 'Engineering', 
    workHours: 8.2, 
    sentimentScore: 0.79, 
    prReviews: 1.4, 
    retentionProbability: 0.85 
  }
];

export const NAV_ITEMS = [
  { id: 'Overview', icon: <LayoutDashboard size={20} />, label: 'Overview' },
  { id: 'Team Heatmap', icon: <Flame size={20} />, label: 'Team Heatmap' },
  { id: 'Privacy Vault', icon: <ShieldCheck size={20} />, label: 'Privacy Vault' },
];

export const METRIC_CARDS = [
  { title: 'Burnout Risk', icon: <Flame className="text-orange-500" />, color: 'border-orange-200 bg-orange-50' },
  { title: 'Hidden Talent', icon: <UserCheck className="text-indigo-500" />, color: 'border-indigo-200 bg-indigo-50' },
  { title: 'Retention Prob.', icon: <TrendingUp className="text-emerald-500" />, color: 'border-emerald-200 bg-emerald-50' },
];
