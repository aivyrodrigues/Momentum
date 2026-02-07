
import React from 'react';
import { Shield, EyeOff, Lock, Database, Eye } from 'lucide-react';
import TechStackBadge from '../components/TechStackBadge';

interface PrivacyVaultProps {
  isMasked: boolean;
  setIsMasked: (masked: boolean) => void;
}

const PrivacyVault: React.FC<PrivacyVaultProps> = ({ isMasked, setIsMasked }) => {
  return (
    <div className="animate-in fade-in duration-500 relative">
      <TechStackBadge stack={['React Context Pattern', 'Tailwind Filters', 'Conditional Rendering']} />
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Privacy Vault</h1>
        <p className="text-slate-500">Manage encryption keys and PII obfuscation settings for GDPR/CCPA compliance.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-slate-900 rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Shield size={160} />
          </div>
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Lock className="text-indigo-400" /> System Encryption
            </h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              All Personally Identifiable Information (PII) is encrypted at rest and in transit using AES-256. 
              The Momentum dashboard displays blurred placeholders for manager views by default to maintain zero-trust principles.
            </p>
            <div className="space-y-4">
              <div 
                className="flex items-center justify-between p-4 bg-slate-800 rounded-2xl border border-slate-700 cursor-pointer hover:bg-slate-700/50 transition-colors"
                onClick={() => setIsMasked(!isMasked)}
              >
                <div className="flex items-center gap-3">
                  {isMasked ? <EyeOff size={20} className="text-slate-400" /> : <Eye size={20} className="text-indigo-400" />}
                  <span className="font-medium">PII Masking</span>
                </div>
                <div className={`w-12 h-6 rounded-full flex items-center px-1 transition-colors duration-300 ${isMasked ? 'bg-indigo-600 justify-end' : 'bg-slate-600 justify-start'}`}>
                  <div className="w-4 h-4 bg-white rounded-full shadow-sm"></div>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-800 rounded-2xl border border-slate-700 opacity-60">
                <div className="flex items-center gap-3">
                  <Database size={20} className="text-slate-400" />
                  <span className="font-medium">Raw Data Access</span>
                </div>
                <div className="w-12 h-6 bg-slate-600 rounded-full flex items-center justify-start px-1 cursor-not-allowed">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
            
            <p className="mt-8 text-xs text-slate-500 italic font-medium uppercase tracking-widest">
              Unmasking data will trigger a high-severity compliance event in the audit log.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-8 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4">Compliance Logs</h3>
            <div className="space-y-4">
              {!isMasked && (
                <div className="flex items-center justify-between text-sm py-3 border-b border-red-50 bg-red-50/30 px-2 rounded-lg">
                  <div>
                    <div className="font-bold text-red-600">PII De-masking Event</div>
                    <div className="text-slate-400 text-xs">Just now • Jordan Vance (Momentum Admin)</div>
                  </div>
                  <span className="text-red-500 font-bold px-2 py-0.5 border border-red-200 rounded text-[10px]">ALERT</span>
                </div>
              )}
              {[1, 2].map(i => (
                <div key={i} className="flex items-center justify-between text-sm py-3 border-b border-slate-50 last:border-0">
                  <div>
                    <div className="font-semibold text-slate-700">Security Audit Executed</div>
                    <div className="text-slate-400 text-xs">{i === 1 ? 'Today, 10:42 AM' : 'Yesterday, 4:15 PM'} • Machine Agent</div>
                  </div>
                  <span className="text-emerald-500 font-bold">Passed</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="p-8 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4">Privacy Logic</h3>
            <ul className="text-sm text-slate-600 space-y-3 list-disc pl-5">
              <li>Automatic blurring of Name and Email fields controlled via global state.</li>
              <li>Sentiment analysis performed locally or on sanitized data.</li>
              <li>Differential privacy noise added to high-level retention scores.</li>
              <li>All unmasking events are logged to the immutable compliance chain.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyVault;