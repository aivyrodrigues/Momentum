
import React from 'react';
import { Code2 } from 'lucide-react';

interface TechStackBadgeProps {
  stack: string[];
}

const TechStackBadge: React.FC<TechStackBadgeProps> = ({ stack }) => {
  return (
    <div className="absolute top-4 right-4 z-20 group">
      <div className="flex items-center justify-center w-6 h-6 rounded-md bg-slate-100/50 text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all cursor-help border border-slate-200 group-hover:border-indigo-500 shadow-sm">
        <Code2 size={14} />
      </div>
      
      {/* Tooltip Content */}
      <div className="absolute right-0 top-8 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-200 z-30">
        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-2xl border border-slate-700 w-48 tech-tooltip">
          <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-2">Module Tech Stack</p>
          <div className="flex flex-wrap gap-1.5">
            {stack.map((tech, i) => (
              <span key={i} className="px-2 py-0.5 bg-slate-800 rounded-md text-[10px] font-medium border border-slate-700 whitespace-nowrap">
                {tech}
              </span>
            ))}
          </div>
          <div className="absolute -top-1.5 right-2.5 w-3 h-3 bg-slate-900 rotate-45 border-t border-l border-slate-700"></div>
        </div>
      </div>
    </div>
  );
};

export default TechStackBadge;
