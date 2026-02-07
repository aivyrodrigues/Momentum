
import React from 'react';
import { WorkerSignal } from '../types';
import { MoreVertical, Mail, User } from 'lucide-react';
import TechStackBadge from './TechStackBadge';

interface WorkerTableProps {
  workers: WorkerSignal[];
  isMasked: boolean;
}

const WorkerTable: React.FC<WorkerTableProps> = ({ workers, isMasked }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden relative">
      <TechStackBadge stack={['Supabase Postgres', 'React Rendering', 'Tailwind Filters']} />
      <div className="px-8 py-5 border-b border-slate-100 flex justify-between items-center">
        <h2 className="text-lg font-bold text-slate-800">Live Work Signals</h2>
        <div className="flex gap-2">
          <span className="text-xs font-medium px-2 py-1 bg-slate-100 text-slate-500 rounded-lg border border-slate-200">
            Real-time Feed
          </span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-widest border-b border-slate-100">
              <th className="px-8 py-4">Employee</th>
              <th className="px-8 py-4">Role / Dept</th>
              <th className="px-8 py-4">Weekly Hours</th>
              <th className="px-8 py-4">Sentiment</th>
              <th className="px-8 py-4">PR Activity</th>
              <th className="px-8 py-4">Retention</th>
              <th className="px-8 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {workers.map((w) => {
              const isBurnout = w.workHours > 11 || w.sentimentScore < 0.4;
              const isTopTalent = w.prReviews > 5 && w.sentimentScore > 0.6;

              return (
                <tr key={w.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500">
                        <User size={20} />
                      </div>
                      <div>
                        <div className={`text-sm font-semibold text-slate-900 transition-all duration-300 ${isMasked ? 'blur-pii' : ''}`}>
                          {w.name}
                        </div>
                        <div className={`text-xs text-slate-400 transition-all duration-300 ${isMasked ? 'blur-pii' : ''}`}>
                          {w.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="text-sm font-medium text-slate-700">{w.role}</div>
                    <div className="text-xs text-slate-400">{w.department}</div>
                  </td>
                  <td className="px-8 py-5">
                    <div className={`text-sm font-bold ${w.workHours > 11 ? 'text-red-500' : 'text-slate-700'}`}>
                      {w.workHours}h
                    </div>
                    {w.workHours > 11 && (
                      <span className="text-[10px] font-bold text-red-400 uppercase">Limit Exceeded</span>
                    )}
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${w.sentimentScore < 0.4 ? 'bg-red-400' : 'bg-indigo-400'}`}
                          style={{ width: `${w.sentimentScore * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-bold text-slate-600">{(w.sentimentScore * 10).toFixed(1)}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-1.5">
                      <span className={`text-sm font-bold ${isTopTalent ? 'text-emerald-500' : 'text-slate-700'}`}>
                        {w.prReviews}
                      </span>
                      {isTopTalent && (
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
                      )}
                    </div>
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">reviews/week</div>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      w.retentionProbability > 0.8 ? 'bg-emerald-50 text-emerald-600' : 
                      w.retentionProbability > 0.5 ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'
                    }`}>
                      {(w.retentionProbability * 100).toFixed(0)}%
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <button className="text-slate-400 hover:text-slate-600 transition-colors">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default WorkerTable;