
import React, { useState } from 'react';
import { 
  Send, 
  MessageSquare, 
  ShieldCheck, 
  Heart, 
  LogOut, 
  ClipboardCheck, 
  UserCircle, 
  Terminal,
  ChevronRight,
  Fingerprint,
  IdCard,
  Briefcase,
  Award
} from 'lucide-react';
import { WorkerSignal } from '../types';
import TechStackBadge from './TechStackBadge';

interface EmployeeDashboardProps {
  profile: WorkerSignal;
  onLogout: () => void;
}

type EmployeeView = 'Survey' | 'Profile';

const EmployeeDashboard: React.FC<EmployeeDashboardProps> = ({ profile, onLogout }) => {
  const [activeView, setActiveView] = useState<EmployeeView>('Survey');
  const [formData, setFormData] = useState({
    sentiment: Math.round(profile.sentimentScore * 10), // Initialize with current DB sentiment
    feedback: '',
    suggestion: '',
    isAnonymous: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulating secure transmission to Supabase/Gemini pipeline
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const renderSurvey = () => {
    if (submitted) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-in zoom-in duration-300">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-[24px] flex items-center justify-center mb-6 shadow-sm">
            <ShieldCheck size={40} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Signal Sync Successful</h2>
          <p className="text-slate-500 max-w-sm mb-8">
            Your daily insights have been encrypted and contributed to the Momentum health engine.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="px-8 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all active:scale-95"
          >
            Submit New Pulse
          </button>
        </div>
      );
    }

    return (
      <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
        <TechStackBadge stack={['React Hooks', 'Framer-like transitions', 'Tailwind Forms']} />
        <header className="mb-12">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Daily Signal Pulse</h1>
          <p className="text-slate-500">Share your fulfillment and qualitative status for AI-driven coaching.</p>
        </header>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white border border-slate-200 rounded-[32px] p-10 shadow-sm relative">
              <div className="flex items-center gap-3 mb-10">
                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                   <Heart size={22} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-800">Fulfillment Index</h2>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Emotional State Signal</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center px-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Struggling</span>
                  <span className="text-2xl font-black text-indigo-600">{formData.sentiment}/10</span>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Thriving</span>
                </div>
                <div className="flex justify-between gap-2">
                  {[1,2,3,4,5,6,7,8,9,10].map(num => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setFormData({...formData, sentiment: num})}
                      className={`flex-1 aspect-square rounded-2xl text-sm font-bold transition-all border-2 ${
                        formData.sentiment === num 
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-600/20 scale-110 z-10' 
                        : 'bg-white border-slate-100 text-slate-400 hover:border-indigo-200 hover:text-indigo-500'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-[32px] p-10 shadow-sm relative">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-slate-50 text-slate-600 rounded-xl flex items-center justify-center">
                   <MessageSquare size={22} />
                </div>
                <h2 className="text-lg font-bold text-slate-800">Growth & Blockers</h2>
              </div>
              <textarea 
                value={formData.feedback}
                onChange={(e) => setFormData({...formData, feedback: e.target.value})}
                placeholder="What impacted your focus today? Any structural wins or blockers for the team?"
                className="w-full min-h-[160px] bg-slate-50 border border-slate-100 rounded-2xl p-6 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:bg-white transition-all text-sm resize-none"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-900 rounded-[32px] p-8 text-white shadow-xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                 <ShieldCheck size={80} />
               </div>
               <div className="relative z-10">
                 <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Fingerprint size={18} className="text-indigo-400" /> Secure Sync
                 </h3>
                 <p className="text-slate-400 text-xs leading-relaxed mb-6">
                   Identity is blurred in high-level analytics to ensure unbiased culture sentiment tracking.
                 </p>
                 <label className="flex items-center gap-3 cursor-pointer group">
                   <div 
                    onClick={() => setFormData({...formData, isAnonymous: !formData.isAnonymous})}
                    className={`w-10 h-5 rounded-full flex items-center px-1 transition-colors ${formData.isAnonymous ? 'bg-indigo-500 justify-end' : 'bg-slate-700 justify-start'}`}
                   >
                     <div className="w-3 h-3 bg-white rounded-full shadow-sm"></div>
                   </div>
                   <span className="text-xs font-bold text-slate-300 group-hover:text-white uppercase tracking-widest">Anonymize Suggestion</span>
                 </label>
               </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
               <h3 className="text-xs font-bold text-slate-500 mb-4 uppercase tracking-widest">Direct Suggestions</h3>
               <textarea 
                  value={formData.suggestion}
                  onChange={(e) => setFormData({...formData, suggestion: e.target.value})}
                  placeholder="Anonymous improvements..."
                  className="w-full min-h-[100px] bg-slate-50 border border-slate-100 rounded-2xl p-4 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all text-xs resize-none mb-6"
               />
               <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-100 disabled:text-slate-400 text-white font-bold py-4 rounded-2xl shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
               >
                 {isSubmitting ? (
                   <span className="flex items-center gap-2 animate-pulse">Syncing...</span>
                 ) : (
                   <>
                     Sync Signals <Send size={18} />
                   </>
                 )}
               </button>
            </div>
          </div>
        </form>
      </div>
    );
  };

  const renderProfile = () => {
    return (
      <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
        <TechStackBadge stack={['React', 'Lucide', 'Tailwind Grid']} />
        <header className="mb-12">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Talent Node Details</h1>
          <p className="text-slate-500">Comprehensive profile overview within the Momentum ecosystem.</p>
        </header>

        <div className="grid md:grid-cols-2 gap-8">
           <div className="bg-white border border-slate-200 rounded-[32px] p-10 shadow-sm flex flex-col items-center">
              <div className="w-24 h-24 bg-indigo-100 text-indigo-600 rounded-3xl flex items-center justify-center mb-6 shadow-inner">
                <UserCircle size={64} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">{profile.name}</h2>
              <p className="text-indigo-600 font-bold uppercase tracking-widest text-xs mt-1">{profile.role}</p>
              
              <div className="mt-8 pt-8 border-t border-slate-100 w-full space-y-6">
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-colors">
                    <IdCard size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Employee ID</p>
                    <p className="text-sm font-bold text-slate-900">{profile.id}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-colors">
                    <Briefcase size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Department</p>
                    <p className="text-sm font-bold text-slate-900">{profile.department}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-colors">
                    <Award size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Seniority</p>
                    <p className="text-sm font-bold text-slate-900">{profile.seniority}</p>
                  </div>
                </div>
              </div>
           </div>

           <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
                 <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                   <Terminal size={18} className="text-indigo-500" /> System Pulse
                 </h3>
                 <div className="space-y-4">
                    <div className="p-4 bg-slate-50 rounded-2xl flex justify-between items-center">
                       <span className="text-sm font-semibold text-slate-600">Review Participation</span>
                       <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-black rounded-lg">
                         {profile.prReviews > 3 ? 'HIGH' : 'STABLE'}
                       </span>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl flex justify-between items-center">
                       <span className="text-sm font-semibold text-slate-600">Fulfillment Score</span>
                       <span className="text-slate-900 font-bold">{(profile.sentimentScore * 10).toFixed(1)} / 10</span>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl flex justify-between items-center">
                       <span className="text-sm font-semibold text-slate-600">Node Availability</span>
                       <span className="text-slate-500 text-xs font-bold">Today, Active</span>
                    </div>
                 </div>
              </div>
              
              <div className="bg-indigo-600 rounded-[32px] p-8 text-white shadow-xl shadow-indigo-600/10 relative overflow-hidden group">
                 <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-125 transition-transform duration-700">
                    <Fingerprint size={120} />
                 </div>
                 <h3 className="font-bold mb-2 flex items-center gap-2">
                    <ShieldCheck size={18} /> Privacy Logic
                 </h3>
                 <p className="text-indigo-100 text-xs leading-relaxed relative z-10">
                   Your employee profile is strictly tied to Node ID <span className="font-mono bg-indigo-500 px-1 rounded">{profile.id.split('-').pop()}</span>. All personal attributes are dynamically masked for non-authorized system viewers to prevent management bias.
                 </p>
              </div>
           </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Employee Sidebar */}
      <aside className="w-64 bg-slate-900 h-screen fixed left-0 top-0 text-white flex flex-col z-50 shadow-2xl">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <span className="font-bold text-lg">M</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight">Momentum</h1>
          </div>

          <nav className="space-y-2">
            <button
              onClick={() => setActiveView('Survey')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all group ${
                activeView === 'Survey' 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'text-slate-400 hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-3">
                <ClipboardCheck size={20} />
                <span className="font-medium text-sm">Signal Sync</span>
              </div>
              <ChevronRight size={14} className={`opacity-0 group-hover:opacity-100 transition-opacity ${activeView === 'Survey' ? 'opacity-100' : ''}`} />
            </button>
            <button
              onClick={() => setActiveView('Profile')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all group ${
                activeView === 'Profile' 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'text-slate-400 hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-3">
                <UserCircle size={20} />
                <span className="font-medium text-sm">Profile Data</span>
              </div>
              <ChevronRight size={14} className={`opacity-0 group-hover:opacity-100 transition-opacity ${activeView === 'Profile' ? 'opacity-100' : ''}`} />
            </button>
          </nav>
        </div>

        <div className="mt-auto p-8">
           <div className="p-4 bg-slate-800/40 rounded-2xl border border-slate-700/50 mb-6">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black mb-1">Authenticated Node</p>
              <p className="text-sm font-bold text-white truncate">{profile.name}</p>
              <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">{profile.role}</p>
           </div>
           <button 
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-400 transition-colors font-medium text-sm group"
            >
              <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
              <span>Log Out</span>
            </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-12 overflow-y-auto bg-slate-50">
        {activeView === 'Survey' ? renderSurvey() : renderProfile()}
      </main>
    </div>
  );
};

export default EmployeeDashboard;