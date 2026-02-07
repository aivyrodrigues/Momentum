
import React from 'react';
import { WorkerSignal } from '../types';
import TechStackBadge from '../components/TechStackBadge';

interface HeatmapProps {
  workers: WorkerSignal[];
}

const Heatmap: React.FC<HeatmapProps> = ({ workers }) => {
  const departments = Array.from(new Set(workers.map(w => w.department)));
  
  return (
    <div className="space-y-8 animate-in fade-in duration-500 relative">
      <TechStackBadge stack={['Array Transformation', 'Tailwind Progress Bars', 'React Render List']} />
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Team Heatmap</h1>
        <p className="text-slate-500">Visualizing structural burnout and engagement signals across the organization.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map((dept) => {
          const deptWorkers = workers.filter(w => w.department === dept);
          const avgHours = deptWorkers.reduce((acc, w) => acc + w.workHours, 0) / deptWorkers.length;
          const avgSentiment = deptWorkers.reduce((acc, w) => acc + w.sentimentScore, 0) / deptWorkers.length;

          return (
            <div key={dept} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-4">{dept}</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-400 uppercase mb-2">
                    <span>Avg Work Hours</span>
                    <span className={avgHours > 10 ? 'text-red-500' : 'text-slate-600'}>{avgHours.toFixed(1)}h</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${avgHours > 10 ? 'bg-red-400' : 'bg-indigo-400'}`}
                      style={{ width: `${(avgHours / 15) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-400 uppercase mb-2">
                    <span>Engagement Index</span>
                    <span className={avgSentiment < 0.5 ? 'text-amber-500' : 'text-emerald-500'}>{(avgSentiment * 10).toFixed(1)}/10</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${avgSentiment < 0.5 ? 'bg-amber-400' : 'bg-emerald-400'}`}
                      style={{ width: `${avgSentiment * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-50 flex items-center justify-between text-xs text-slate-400">
                  <span>{deptWorkers.length} Active Node(s)</span>
                  <span className="font-bold text-slate-800">Operational</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Heatmap;