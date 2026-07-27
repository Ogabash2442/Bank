import React, { useState } from 'react';
import {
  PiggyBank,
  TrendingUp,
  Plus,
  CheckCircle2,
  Lock,
  Clock,
  Sparkles,
  Award,
} from 'lucide-react';
import { DPSPlan, FDRPlan } from '../types';

interface InvestmentsModuleProps {
  dpsPlans: DPSPlan[];
  fdrPlans: FDRPlan[];
  onSubscribeDPS: (title: string, monthly: number, years: number) => void;
  onSubscribeFDR: (title: string, deposit: number, months: number) => void;
}

export const InvestmentsModule: React.FC<InvestmentsModuleProps> = ({
  dpsPlans,
  fdrPlans,
  onSubscribeDPS,
  onSubscribeFDR,
}) => {
  const [activeTab, setActiveTab] = useState<'dps' | 'fdr'>('dps');
  const [showModal, setShowModal] = useState(false);

  // Form states
  const [dpsTitle, setDpsTitle] = useState('Executive Retirement Scheme');
  const [dpsMonthly, setDpsMonthly] = useState(1000);
  const [dpsYears, setDpsYears] = useState(5);

  const [fdrTitle, setFdrTitle] = useState('High-Yield Fixed Growth Certificate');
  const [fdrDeposit, setFdrDeposit] = useState(50000);
  const [fdrMonths, setFdrMonths] = useState(12);

  const handleSubscribeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'dps') {
      onSubscribeDPS(dpsTitle, dpsMonthly, dpsYears);
    } else {
      onSubscribeFDR(fdrTitle, fdrDeposit, fdrMonths);
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white tracking-tight">DPS & FDR Investment Yield Suite</h1>
          <p className="text-xs text-slate-400">Deposit Pension Schemes and High-Yield Fixed Deposit Certificates</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-emerald-500/20 transition flex items-center space-x-2 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Subscribe New Scheme</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 bg-slate-900 p-1 rounded-xl border border-slate-800 w-fit">
        <button
          onClick={() => setActiveTab('dps')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
            activeTab === 'dps'
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Deposit Pension Schemes (DPS)
        </button>
        <button
          onClick={() => setActiveTab('fdr')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
            activeTab === 'fdr'
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Fixed Deposit Receipts (FDR)
        </button>
      </div>

      {/* Content */}
      {activeTab === 'dps' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dpsPlans.map(plan => (
            <div key={plan.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-white text-sm">{plan.planTitle}</h3>
                  <p className="text-xs text-slate-400">{plan.termYears} Year Subscription</p>
                </div>
                <span className="bg-emerald-500/10 text-emerald-400 text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-500/20">
                  {plan.yieldPercent}% APY Yield
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs font-mono">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase">Monthly Contribution</p>
                  <p className="font-bold text-white">${plan.monthlyDeposit.toLocaleString()}/mo</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase">Est. Maturity Payout</p>
                  <p className="font-bold text-emerald-400">${plan.expectedMaturityAmount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase">Start Date</p>
                  <p className="text-slate-300">{plan.startDate}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase">Maturity Date</p>
                  <p className="text-slate-300">{plan.maturityDate}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fdrPlans.map(plan => (
            <div key={plan.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-white text-sm">{plan.planTitle}</h3>
                  <p className="text-xs text-slate-400">{plan.durationMonths} Months Lock-In Certificate</p>
                </div>
                <span className="bg-emerald-500/10 text-emerald-400 text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-500/20">
                  {plan.interestRate}% Interest
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs font-mono">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase">Principal Locked</p>
                  <p className="font-bold text-white">${plan.depositAmount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase">Guaranteed Maturity</p>
                  <p className="font-bold text-emerald-400">${plan.maturedAmount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase">Issued Date</p>
                  <p className="text-slate-300">{plan.startDate}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase">Maturity Date</p>
                  <p className="text-slate-300">{plan.maturityDate}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Subscription Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl relative text-slate-200">
            <h3 className="font-bold text-white text-base mb-4">
              Subscribe to {activeTab === 'dps' ? 'Pension Scheme (DPS)' : 'Fixed Deposit (FDR)'}
            </h3>

            <form onSubmit={handleSubscribeSubmit} className="space-y-4 text-xs">
              {activeTab === 'dps' ? (
                <>
                  <div>
                    <label className="block text-slate-400 mb-1">Scheme Title</label>
                    <input
                      type="text"
                      value={dpsTitle}
                      onChange={e => setDpsTitle(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Monthly Deposit ($ USD)</label>
                    <input
                      type="number"
                      value={dpsMonthly}
                      onChange={e => setDpsMonthly(parseFloat(e.target.value) || 500)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Term Duration (Years)</label>
                    <input
                      type="number"
                      value={dpsYears}
                      onChange={e => setDpsYears(parseInt(e.target.value) || 3)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white font-mono"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-slate-400 mb-1">Certificate Title</label>
                    <input
                      type="text"
                      value={fdrTitle}
                      onChange={e => setFdrTitle(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Principal Deposit ($ USD)</label>
                    <input
                      type="number"
                      value={fdrDeposit}
                      onChange={e => setFdrDeposit(parseFloat(e.target.value) || 10000)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Lock-In Period (Months)</label>
                    <input
                      type="number"
                      value={fdrMonths}
                      onChange={e => setFdrMonths(parseInt(e.target.value) || 12)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white font-mono"
                    />
                  </div>
                </>
              )}

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold rounded-xl"
                >
                  Activate Plan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
