import React from 'react';
import {
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  ShieldCheck,
  TrendingUp,
  CreditCard,
  Landmark,
  PiggyBank,
  Bitcoin,
  Printer,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Copy,
  Check,
} from 'lucide-react';
import { UserProfile, Transaction } from '../types';

interface DashboardOverviewProps {
  user: UserProfile;
  transactions: Transaction[];
  onOpenTransfer: () => void;
  onOpenReceipt: (tx: Transaction) => void;
  onNavigateTab: (tab: string) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  user,
  transactions,
  onOpenTransfer,
  onOpenReceipt,
  onNavigateTab,
}) => {
  const [copiedIban, setCopiedIban] = React.useState(false);

  const checkingAcc = user.accounts.find(a => a.type === 'checking') || user.accounts[0];
  const savingsAcc = user.accounts.find(a => a.type === 'savings');
  const cryptoAcc = user.accounts.find(a => a.type === 'crypto');

  const totalPortfolio = user.accounts.reduce((sum, acc) => sum + acc.balance, 0);

  const handleCopyIban = (iban: string) => {
    navigator.clipboard.writeText(iban);
    setCopiedIban(true);
    setTimeout(() => setCopiedIban(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 border border-slate-800 shadow-xl">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Institutional Banking Dashboard</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Welcome back, {user.fullName}
            </h1>
            <p className="text-slate-400 text-xs mt-1">
              Account No: <span className="font-mono text-slate-200">{checkingAcc.accountNumber}</span> | IBAN: <span className="font-mono text-slate-200">{checkingAcc.iban}</span>
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => handleCopyIban(checkingAcc.iban)}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium px-3 py-2 rounded-lg border border-slate-700 transition flex items-center space-x-1.5"
            >
              {copiedIban ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedIban ? 'IBAN Copied!' : 'Copy IBAN'}</span>
            </button>
            <button
              onClick={onOpenTransfer}
              className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-lg shadow-sky-500/20 transition flex items-center space-x-2"
            >
              <ArrowUpRight className="w-4 h-4" />
              <span>Initiate Wire Transfer</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Assets */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium">Net Liquidity Assets</span>
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-white tracking-tight">
            ${totalPortfolio.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className="mt-2 flex items-center text-xs text-emerald-400 font-medium">
            <TrendingUp className="w-3.5 h-3.5 mr-1" />
            <span>+4.2% yield this month</span>
          </div>
        </div>

        {/* Primary Checking */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium">Checking Account</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
              <Landmark className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-white tracking-tight">
            ${checkingAcc.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <p className="mt-2 text-[11px] text-slate-400 font-mono">Acc: {checkingAcc.accountNumber}</p>
        </div>

        {/* High-Yield Savings */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium">Savings Vault</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <PiggyBank className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-white tracking-tight">
            ${(savingsAcc?.balance || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <p className="mt-2 text-[11px] text-emerald-400 font-medium">Annual Rate: 5.25% APY</p>
        </div>

        {/* Crypto Portfolio */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium">Crypto Assets</span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <Bitcoin className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-white tracking-tight">
            ${(cryptoAcc?.balance || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <p className="mt-2 text-[11px] text-amber-400 font-medium">BTC • ETH • USDT Portfolio</p>
        </div>
      </div>

      {/* Quick Action Hub & Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* SVG Financial Activity Visualizer */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-white">Cash Flow & Transfer Volume Trends</h2>
              <p className="text-xs text-slate-400">6-Month Inbound vs Outbound Capital Ledger</p>
            </div>
            <div className="flex items-center space-x-3 text-xs">
              <span className="flex items-center text-emerald-400 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mr-1.5" /> Inflow
              </span>
              <span className="flex items-center text-sky-400 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500 mr-1.5" /> Wire Outflow
              </span>
            </div>
          </div>

          {/* SVG Chart */}
          <div className="h-56 w-full pt-4">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 500 180">
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="0" y1="30" x2="500" y2="30" stroke="#334155" strokeDasharray="4 4" strokeWidth="0.8" />
              <line x1="0" y1="80" x2="500" y2="80" stroke="#334155" strokeDasharray="4 4" strokeWidth="0.8" />
              <line x1="0" y1="130" x2="500" y2="130" stroke="#334155" strokeDasharray="4 4" strokeWidth="0.8" />

              {/* Area Fill */}
              <path
                d="M0,130 Q80,40 160,90 T320,50 T500,80 L500,160 L0,160 Z"
                fill="url(#chartGradient)"
              />

              {/* Inflow Line */}
              <path
                d="M0,110 Q80,30 160,70 T320,30 T500,60"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
              />

              {/* Outflow Line */}
              <path
                d="M0,130 Q80,40 160,90 T320,50 T500,80"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.5"
              />

              {/* Data points */}
              <circle cx="160" cy="90" r="4" fill="#38bdf8" stroke="#0f172a" strokeWidth="2" />
              <circle cx="320" cy="50" r="4" fill="#38bdf8" stroke="#0f172a" strokeWidth="2" />
              <circle cx="160" cy="70" r="4" fill="#10b981" stroke="#0f172a" strokeWidth="2" />
              <circle cx="320" cy="30" r="4" fill="#10b981" stroke="#0f172a" strokeWidth="2" />
            </svg>
            <div className="flex justify-between text-[11px] text-slate-400 mt-2 px-1 font-mono">
              <span>FEB</span>
              <span>MAR</span>
              <span>APR</span>
              <span>MAY</span>
              <span>JUN</span>
              <span>JUL</span>
            </div>
          </div>
        </div>

        {/* Quick Action Shortcuts */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-white mb-1">Financial Services Suite</h2>
            <p className="text-xs text-slate-400 mb-4">Direct access to banking features</p>

            <div className="space-y-2.5">
              <button
                onClick={() => onNavigateTab('cards')}
                className="w-full bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 p-3 rounded-xl flex items-center justify-between text-xs font-medium text-slate-200 transition group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center">
                    <CreditCard className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-white">Virtual & Physical Cards</p>
                    <p className="text-[11px] text-slate-400">Instant issuance & controls</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-400 transition transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => onNavigateTab('loans')}
                className="w-full bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 p-3 rounded-xl flex items-center justify-between text-xs font-medium text-slate-200 transition group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                    <Landmark className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-white">Loans & Mortgages</p>
                    <p className="text-[11px] text-slate-400">Institutional credit lines</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-400 transition transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => onNavigateTab('investments')}
                className="w-full bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 p-3 rounded-xl flex items-center justify-between text-xs font-medium text-slate-200 transition group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                    <PiggyBank className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-white">DPS & FDR Yield Plans</p>
                    <p className="text-[11px] text-slate-400">High yield fixed deposits</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 transition transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span className="flex items-center">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 mr-1" /> FDIC Insured Up to $250,000
            </span>
          </div>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold text-white">Recent Transaction Ledger</h2>
            <p className="text-xs text-slate-400">Audited Bank Ledger & Verification Status</p>
          </div>
          <button
            onClick={() => onNavigateTab('statements')}
            className="text-xs text-sky-400 hover:text-sky-300 font-semibold flex items-center space-x-1"
          >
            <span>View Full Statement</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-semibold">Reference ID</th>
                <th className="pb-3 font-semibold">Description</th>
                <th className="pb-3 font-semibold">Type</th>
                <th className="pb-3 font-semibold">Amount</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 font-semibold text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {transactions.map(tx => (
                <tr key={tx.id} className="hover:bg-slate-800/40 transition">
                  <td className="py-3 font-mono text-[11px] text-slate-400">{tx.referenceId}</td>
                  <td className="py-3">
                    <p className="font-medium text-white">{tx.description}</p>
                    <p className="text-[10px] text-slate-400">{tx.date}</p>
                  </td>
                  <td className="py-3 capitalize">
                    <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px] font-mono border border-slate-700">
                      {tx.type.replace('_', ' ')}
                    </span>
                  </td>
                  <td className={`py-3 font-bold font-mono ${tx.type === 'deposit' ? 'text-emerald-400' : 'text-slate-100'}`}>
                    {tx.type === 'deposit' ? '+' : '-'}${tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-3">
                    {tx.status === 'success' && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3 mr-1" /> Success
                      </span>
                    )}
                    {tx.status === 'under_review' && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                        <Clock className="w-3 h-3 mr-1" /> Under Review
                      </span>
                    )}
                    {tx.status === 'on_hold' && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-red-500/10 text-red-400 border border-red-500/20">
                        <AlertTriangle className="w-3 h-3 mr-1" /> On Hold (COT)
                      </span>
                    )}
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => onOpenReceipt(tx)}
                      className="text-slate-400 hover:text-sky-400 p-1.5 rounded-lg hover:bg-slate-800 transition"
                      title="Download Official Bank Receipt"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
