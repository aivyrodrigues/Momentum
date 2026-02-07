
import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, BrainCircuit } from 'lucide-react';
import { getExecutiveSummary } from '../services/geminiService';
import { WorkerSignal, ExecutiveSummary } from '../types';
import TechStackBadge from './TechStackBadge';

interface AIReasoningBoxProps {
  workers: WorkerSignal[];
}

const AIReasoningBox: React.FC<AIReasoningBoxProps> = ({ workers }) => {
  const [summary, setSummary] = useState<ExecutiveSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      setLoading(true);
      const result = await getExecutiveSummary(workers);
      setSummary(result);
      setLoading(false);
    };
    fetchSummary();
  }, [workers]);

  if (loading) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 mb-8 shadow-sm relative">
        <TechStackBadge stack={['Gemini API', 'React Hooks', 'Tailwind animate-pulse']} />
        <div className="flex items-center gap-3 mb-6">
          <BrainCircuit className="text-indigo-500 animate-pulse" />
          <h2 className="text-lg font-bold text-slate-800">AI Momentum Reasoning</h2>
        </div>
        <div className="space-y-4">
          <div className="h-4 bg-slate-100 rounded-full w-3/4 animate-pulse"></div>
          <div className="h-4 bg-slate-100 rounded-full w-1/2 animate-pulse"></div>
          <div className="h-4 bg-slate-100 rounded-full w-2/3 animate-pulse"></div>
          <div className="pt-4 flex items-center gap-2 text-slate-400 text-sm font-medium">
             <span className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></span>
             </span>
             Syncing worker signals...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-8 mb-8 shadow-sm overflow-hidden relative group">
      <TechStackBadge stack={['Google Gemini 3 Flash', 'JSON Schema Tooling', 'React State']} />
      <div className="absolute -right-16 -top-16 w-64 h-64 bg-indigo-50 rounded-full blur-3xl group-hover:bg-indigo-100 transition-colors duration-500"></div>
      
      <div className="relative z-10">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <Sparkles size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800">Executive AI Summary</h2>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">Momentum Engine v2.5</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                  summary?.riskAssessment === 'High' ? 'bg-red-100 text-red-700' : 
                  summary?.riskAssessment === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                }`}>
                  Risk: {summary?.riskAssessment}
                </span>
              </div>
            </div>
          </div>
          <button className="text-sm font-semibold text-slate-500 flex items-center gap-1 hover:text-indigo-600 transition-colors">
            Full Analysis <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-xl font-semibold text-slate-900 mb-4 leading-tight">{summary?.headline}</h3>
            <div className="space-y-4">
              {summary?.keyInsights.map((insight, i) => (
                <div key={i} className="flex gap-3 text-sm text-slate-600 border-l-2 border-indigo-200 pl-4 py-1">
                  {insight}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Manager Action Plan</h4>
            <div className="space-y-3">
              {summary?.coachingPrompts.map((prompt, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-100 shadow-sm text-sm font-medium text-slate-800">
                  <div className="w-6 h-6 bg-indigo-100 rounded-full flex-shrink-0 flex items-center justify-center text-indigo-600 text-xs">
                    {i + 1}
                  </div>
                  {prompt}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIReasoningBox;