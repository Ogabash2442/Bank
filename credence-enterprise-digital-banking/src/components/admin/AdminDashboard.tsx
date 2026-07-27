import React, { useState } from 'react';
import {
  ShieldCheck,
  Building2,
  UsersRound,
  ArrowRightLeft,
  Trash2,
  CheckCircle2,
  Activity,
  Server,
  Zap,
} from 'lucide-react';
import { SiteSettings } from '../../types';

interface AdminDashboardProps {
  settings: SiteSettings;
  onClearCache: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ settings, onClearCache }) => {
  const [cacheCleared, setCacheCleared] = useState(false);

  const handleClear = () => {
    onClearCache();
    setCacheCleared(true);
    setTimeout(() => setCacheCleared(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white tracking-tight">Institutional Governance & System Control Panel</h1>
          <p className="text-xs text-slate-400">Master Administration, Liquidity Vault Metrics, & System Monitoring</p>
        </div>

        <button
          onClick={handleClear}
          className="bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg transition flex items-center space-x-2 self-start"
        >
          <Zap className="w-4 h-4" />
          <span>{cacheCleared ? 'System Cache Purged!' : 'Clear System Cache'}</span>
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Master Treasury Vault Assets</p>
          <p className="text-2xl font-extrabold text-amber-400 font-mono mt-1">$4,820,000.00</p>
          <p className="text-[11px] text-slate-400 mt-2">Federal Reserve Tier 1 Capital</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Registered Institutional Accounts</p>
          <p className="text-2xl font-extrabold text-white font-mono mt-1">24 Accounts</p>
          <p className="text-[11px] text-emerald-400 mt-2">100% KYC Verified</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Pending Wire Clearances</p>
          <p className="text-2xl font-extrabold text-sky-400 font-mono mt-1">1 Transfer</p>
          <p className="text-[11px] text-amber-400 mt-2">COT / TAX Intercept Active</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <p className="text-[10px] text-slate-400 uppercase font-semibold">System Server Health</p>
          <p className="text-2xl font-extrabold text-emerald-400 font-mono mt-1">100% Operational</p>
          <p className="text-[11px] text-slate-400 mt-2">Node.js Express + SWIFT Router</p>
        </div>
      </div>

      {/* System Status Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">System Governance Status</h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-slate-400 text-[10px]">COT Clearance Interceptor:</span>
            <p className="font-bold text-emerald-400 mt-0.5">{settings.enableCotCode ? 'ENABLED' : 'DISABLED'}</p>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-slate-400 text-[10px]">TAX Clearance Interceptor:</span>
            <p className="font-bold text-emerald-400 mt-0.5">{settings.enableTaxCode ? 'ENABLED' : 'DISABLED'}</p>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-slate-400 text-[10px]">IMF Clearance Interceptor:</span>
            <p className="font-bold text-emerald-400 mt-0.5">{settings.enableImfCode ? 'ENABLED' : 'DISABLED'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
