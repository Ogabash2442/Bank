import React, { useState } from 'react';
import {
  Landmark,
  Calculator,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  DollarSign,
  Percent,
  Plus,
} from 'lucide-react';
import { LoanApplication } from '../types';

interface LoansModuleProps {
  loans: LoanApplication[];
  onApplyLoan: (planName: string, amount: number, durationMonths: number, purpose: string) => void;
}

export const LoansModule: React.FC<LoansModuleProps> = ({ loans, onApplyLoan }) => {
  const [calcAmount, setCalcAmount] = useState(250000);
  const [calcMonths, setCalcMonths] = useState(60);
  const [calcRate] = useState(4.8);

  const [showApplyModal, setShowApplyModal] = useState(false);
  const [planName, setPlanName] = useState('Commercial Real Estate Mortgage');
  const [applyAmount, setApplyAmount] = useState(150000);
  const [applyMonths, setApplyMonths] = useState(36);
  const [purpose, setPurpose] = useState('');

  // Loan calculation formula
  const monthlyRate = calcRate / 100 / 12;
  const monthlyInstallment =
    (calcAmount * monthlyRate * Math.pow(1 + monthlyRate, calcMonths)) /
    (Math.pow(1 + monthlyRate, calcMonths) - 1);
  const totalRepayment = monthlyInstallment * calcMonths;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onApplyLoan(planName, applyAmount, applyMonths, purpose);
    setShowApplyModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white tracking-tight">Loans & Mortgages Suite</h1>
          <p className="text-xs text-slate-400">Institutional financing, commercial mortgages, and debt restructuring</p>
        </div>
        <button
          onClick={() => setShowApplyModal(true)}
          className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-sky-500/20 transition flex items-center space-x-2 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Apply for Financing</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Interactive Loan Calculator */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-5">
          <div className="flex items-center space-x-2 text-sky-400 font-semibold text-xs uppercase tracking-wider">
            <Calculator className="w-4 h-4" />
            <span>Mortgage & Financing Calculator</span>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Requested Amount</span>
                <span className="font-mono text-white font-bold">${calcAmount.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="10000"
                max="2000000"
                step="5000"
                value={calcAmount}
                onChange={e => setCalcAmount(parseFloat(e.target.value))}
                className="w-full accent-sky-500 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Loan Term (Months)</span>
                <span className="font-mono text-white font-bold">{calcMonths} Months ({Math.round(calcMonths/12)} yrs)</span>
              </div>
              <input
                type="range"
                min="12"
                max="360"
                step="12"
                value={calcMonths}
                onChange={e => setCalcMonths(parseInt(e.target.value))}
                className="w-full accent-sky-500 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2 font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Annual Interest Rate:</span>
                <span className="text-emerald-400 font-bold">{calcRate}% APY</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Est. Monthly Payment:</span>
                <span className="text-sky-400 font-bold text-sm">
                  ${Math.round(monthlyInstallment).toLocaleString()}/mo
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Total Repayment Amount:</span>
                <span className="text-white font-bold">
                  ${Math.round(totalRepayment).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Active Loans List */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active & Pending Facilities</h2>

          <div className="space-y-3">
            {loans.map(loan => (
              <div key={loan.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-bold text-white text-sm">{loan.planName}</h3>
                    <p className="text-xs text-slate-400">Applied Date: {loan.appliedDate}</p>
                  </div>
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold self-start ${
                      loan.status === 'approved' || loan.status === 'disbursed'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}
                  >
                    {loan.status === 'approved' ? (
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                    ) : (
                      <Clock className="w-3.5 h-3.5 mr-1" />
                    )}
                    {loan.status.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs font-mono">
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase">Facility Principal</p>
                    <p className="font-bold text-white">${loan.amount.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase">Interest Rate</p>
                    <p className="font-bold text-emerald-400">{loan.interestRate}%</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase">Monthly Installment</p>
                    <p className="font-bold text-sky-400">${loan.monthlyInstallment.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase">Term Duration</p>
                    <p className="font-bold text-slate-200">{loan.durationMonths} Mos</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Loan Apply Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl relative text-slate-200">
            <h3 className="font-bold text-white text-base mb-4">Request Commercial Credit Line</h3>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Financing Facility Type</label>
                <select
                  value={planName}
                  onChange={e => setPlanName(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                >
                  <option value="Commercial Real Estate Mortgage">Commercial Real Estate Mortgage</option>
                  <option value="Institutional Liquidity Credit Line">Institutional Liquidity Credit Line</option>
                  <option value="SME Expansion Loan">SME Expansion Loan</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Requested Capital ($ USD)</label>
                <input
                  type="number"
                  value={applyAmount}
                  onChange={e => setApplyAmount(parseFloat(e.target.value) || 50000)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Repayment Term (Months)</label>
                <input
                  type="number"
                  value={applyMonths}
                  onChange={e => setApplyMonths(parseInt(e.target.value) || 24)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Purpose of Loan / Collateral Details</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Asset expansion, Deed of trust..."
                  value={purpose}
                  onChange={e => setPurpose(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowApplyModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white font-semibold rounded-xl"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
