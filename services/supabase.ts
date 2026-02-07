
import { createClient } from '@supabase/supabase-js';
import { WorkerSignal } from '../types';

const SUPABASE_URL = 'https://wxgcwuquosdobwfxgyxq.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind4Z2N3dXF1b3Nkb2J3ZnhneXhxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA0MzI4ODYsImV4cCI6MjA4NjAwODg4Nn0.2vglTzTzRbmTaNwZfwnR72WMKVN07qhsm1c7M00vE_8';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const mapWorkerSignal = (row: any): WorkerSignal => ({
  id: row.id || row.emp_id,
  name: row.name,
  email: row.email || `${row.name.toLowerCase().replace(' ', '.')}@corp.com`,
  role: row.role,
  department: row.department || 'General',
  workHours: row.work_hours,
  sentimentScore: row.sentiment_score,
  prReviews: row.pr_reviews,
  retentionProbability: row.retention_probability || (1 - (row.work_hours > 11 ? 0.4 : 0.1)),
  seniority: row.seniority || 'Mid-Level / L4' // Mapping seniority or providing default
});

export const fetchLiveSignals = async (): Promise<WorkerSignal[]> => {
  const { data, error } = await supabase
    .from('worker_signals')
    .select('*');

  if (error) {
    console.error('Supabase fetch error:', error);
    throw error;
  }

  return (data || []).map(mapWorkerSignal);
};
