
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ExecutiveMetrics from './components/ExecutiveMetrics';
import AIReasoningBox from './components/AIReasoningBox';
import WorkerTable from './components/WorkerTable';
import Heatmap from './pages/Heatmap';
import PrivacyVault from './pages/PrivacyVault';
import LoginPage from './components/LoginPage';
import EmployeeDashboard from './components/EmployeeDashboard';
import { MOCK_WORKERS } from './constants';
import { ViewType, WorkerSignal, UserRole } from './types';
import { Bell, Search, Loader2, ShieldAlert } from 'lucide-react';
import { fetchLiveSignals, supabase, mapWorkerSignal } from './services/supabase';

const App: React.FC = () => {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [activeView, setActiveView] = useState<ViewType>('Overview');
  const [workers, setWorkers] = useState<WorkerSignal[]>(MOCK_WORKERS);
  const [loading, setLoading] = useState(true);
  const [isPiiMasked, setIsPiiMasked] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const liveData = await fetchLiveSignals();
        if (liveData && liveData.length > 0) {
          setWorkers(liveData);
        }
      } catch (err) {
        console.warn("Using fallback mock data due to connection error.");
      } finally {
        setLoading(false);
      }
    };
    loadData();

    const channel = supabase
      .channel('schema-db-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'worker_signals',
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setWorkers(prev => [...prev, mapWorkerSignal(payload.new)]);
          } else if (payload.eventType === 'UPDATE') {
            setWorkers(prev => prev.map(w => 
              (w.id === payload.new.id || w.id === payload.new.emp_id) ? mapWorkerSignal(payload.new) : w
            ));
          } else if (payload.eventType === 'DELETE') {
            setWorkers(prev => prev.filter(w => 
              (w.id !== payload.old.id && w.id !== payload.old.emp_id)
            ));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleLogout = () => {
    setUserRole(null);
    setActiveView('Overview');
  };

  // Find a specific worker to represent the "Employee" role session
  const currentEmployee = workers.find(w => w.name.includes("Javier")) || workers[1];

  const renderAdminContent = () => {
    switch (activeView) {
      case 'Overview':
        return (
          <>
            <div className="mb-10 flex justify-between items-end">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Executive Overview</h1>
                <p className="text-slate-500 font-medium">Predictive signals for team health and operational efficiency.</p>
              </div>
              {!isPiiMasked && (
                <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 rounded-xl text-amber-700 text-xs font-bold animate-pulse">
                  <ShieldAlert size={16} />
                  PII UNMASKED - AUTHORIZED ACCESS ONLY
                </div>
              )}
            </div>
            
            <ExecutiveMetrics workers={workers} />
            <AIReasoningBox workers={workers} />
            <WorkerTable workers={workers} isMasked={isPiiMasked} />
          </>
        );
      case 'Team Heatmap':
        return <Heatmap workers={workers} />;
      case 'Privacy Vault':
        return <PrivacyVault isMasked={isPiiMasked} setIsMasked={setIsPiiMasked} />;
      default:
        return null;
    }
  };

  if (!userRole) {
    return <LoginPage onLogin={(role) => setUserRole(role)} />;
  }

  if (userRole === 'employee') {
    return <EmployeeDashboard profile={currentEmployee} onLogout={handleLogout} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50 selection:bg-indigo-100">
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView} 
        onLogout={handleLogout} 
      />
      
      <main className="flex-1 ml-64 p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-12">
          <div className="relative w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search talent nodes..." 
              className="w-full bg-white border border-slate-200 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
            />
          </div>
          
          <div className="flex items-center gap-6">
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full border-2 border-slate-50"></span>
            </button>
            <div className="h-8 w-px bg-slate-200"></div>
            <div className="flex items-center gap-3 cursor-pointer group" onClick={handleLogout}>
              <div className="text-right">
                <p className="text-sm font-bold text-slate-900">Jordan Vance</p>
                <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">Momentum Admin</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold group-hover:bg-red-100 group-hover:text-red-600 transition-colors">
                JV
              </div>
            </div>
          </div>
        </header>

        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 text-slate-400">
            <Loader2 className="animate-spin mb-4" size={40} />
            <p className="font-medium">Connecting to Momentum Intelligence Engine...</p>
          </div>
        ) : renderAdminContent()}
      </main>
    </div>
  );
};

export default App;