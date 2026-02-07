
import React from 'react';
import { WorkerSignal } from '../types';
import { Flame, UserCheck, TrendingUp } from 'lucide-react';
import TechStackBadge from './TechStackBadge';

interface ExecutiveMetricsProps {
  workers: WorkerSignal[];
}

const ExecutiveMetrics: React.FC<ExecutiveMetricsProps> = ({ workers }) => {
  const burnoutRiskCount = workers.filter(w => w.workHours > 11 || w.sentimentScore < 0.4).length;
  const hiddenTalentCount = workers.filter(w => w.prReviews > 5 && w.sentimentScore > 0.6).length;
  const avgRetention = (workers.reduce((acc, w) => acc + w.retentionProbability, 0) / workers.length * 100).toFixed(1);

  const metrics = [
    { 
      label: 'Burnout Risk', 
      value: burnoutRiskCount, 
      sub: `${((burnoutRiskCount / workers.length) * 100).toFixed(0)}% of team`,
      icon: <Flame size={24} className="text-orange-600" />, 
      color: 'bg-orange-50 text-orange-700 border-orange-100'
    },
    { 
      label: 'Hidden Talent', 
      value: hiddenTalentCount, 
      sub: 'Over-performing targets',
      icon: <UserCheck size={24} className="text-indigo-600" />, 
      color: 'bg-indigo-50 text-indigo-700 border-indigo-100'
    },
    { 
      label: 'Retention Prob.', 
      value: `${avgRetention}%`, 
      sub: 'System-wide health',
      icon: <TrendingUp size={24} className="text-emerald-600" />, 
      color: 'bg-emerald-50 text-emerald-700 border-emerald-100'
    },
  ];

  return (
    <div className="relative mb-8">
      <TechStackBadge stack={['React', 'Tailwind CSS', 'Lucide Icons']} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {metrics.map((m, idx) => (
          <div key={idx} className={`p-6 rounded-2xl border shadow-sm transition-transform hover:scale-[1.02] cursor-default ${m.color}`}>
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-white shadow-sm border border-black/5">
                {m.icon}
              </div>
              <span className="text-2xl font-bold">{m.value}</span>
            </div>
            <h3 className="text-sm font-semibold uppercase tracking-wider opacity-70 mb-1">{m.label}</h3>
            <p className="text-xs font-medium opacity-60">{m.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExecutiveMetrics;