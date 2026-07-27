import React, { useState } from 'react';
import {
  FileText,
  Printer,
  Download,
  Calendar,
  Building2,
  CheckCircle2,
  Search,
} from 'lucide-react';
import { UserProfile, Transaction } from '../types';

interface StatementsModuleProps {
  user: UserProfile;
  transactions: Transaction[];
  onOpenReceipt: (tx: Transaction) => void;
}

export const StatementsModule: React.FC<StatementsModuleProps> = ({
  user,
  transactions,
  onOpenReceipt,
}) => {
  const [filterPeriod, setFilterPeriod] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const primaryAcc = user.accounts.find(a => a.isPrimary) || user.accounts[0];

  const filteredTxs = transactions.filter(t => {
    const matchSearch =
      t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.referenceId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (t.recipientName && t.recipientName.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchSearch;
  });

  const totalDeposits = filteredTxs
    .filter(t => t.type === 'deposit')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalWithdrawals = filteredTxs
    .filter(t => t.type !== 'deposit')
    .reduce((sum, t) => sum + t.amount, 0);

  const handlePrintStatement = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white tracking-tight">Bank Statements & Transaction Ledger</h1>
          <p className="text-xs text-slate-400">Generate, view, and print official certified bank statements</p>
        </div>
        <button
          onClick={handlePrintStatement}
          className="bg-slate-800 hover:bg-slate-700 text-sky-400 font-semibold text-xs px-4 py-2.5 rounded-xl border border-slate-700 shadow-md transition flex items-center space-x-2 self-start"
        >
          <Printer className="w-4 h-4" />
          <span>Print Official Statement</span>
        </button>
      </div>

      {/* Summary Box */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Total Inbound Credits</p>
          <p className="text-xl font-extrabold text-emerald-400 font-mono mt-1">
            +${totalDeposits.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Total Outbound Wires & Debits</p>
          <p className="text-xl font-extrabold text-sky-400 font-mono mt-1">
            -${totalWithdrawals.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Current Account Balance</p>
          <p className="text-xl font-extrabold text-white font-mono mt-1">
            ${primaryAcc.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* Statement Sheet View */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
        {/* Header Header Info */}
        <div className="pb-6 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">CREDENCE ENTERPRISE BANK</h2>
              <p className="text-xs text-slate-400">Institutional Banking & Asset Management</p>
            </div>
          </div>

          <div className="text-xs text-right font-mono text-slate-300">
            <p><span className="text-slate-400">Account Holder:</span> {user.fullName}</p>
            <p><span className="text-slate-400">Account No:</span> {primaryAcc.accountNumber}</p>
            <p><span className="text-slate-400">IBAN:</span> {primaryAcc.iban}</p>
          </div>
        </div>

        {/* Search & Period Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by transaction reference, payee, or keyword..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
            />
          </div>
        </div>

        {/* Ledger Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                <th className="pb-3 font-semibold">Date & Ref</th>
                <th className="pb-3 font-semibold">Description</th>
                <th className="pb-3 font-semibold">Type</th>
                <th className="pb-3 font-semibold">Amount</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 font-semibold text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300 font-mono">
              {filteredTxs.map(tx => (
                <tr key={tx.id} className="hover:bg-slate-800/40 transition">
                  <td className="py-3">
                    <p className="font-semibold text-white">{tx.date}</p>
                    <p className="text-[10px] text-slate-400">{tx.referenceId}</p>
                  </td>
                  <td className="py-3 font-sans">
                    <p className="font-semibold text-white">{tx.description}</p>
                    {tx.recipientName && <p className="text-[10px] text-slate-400">To: {tx.recipientName}</p>}
                  </td>
                  <td className="py-3 uppercase text-[10px]">{tx.type}</td>
                  <td className={`py-3 font-bold ${tx.type === 'deposit' ? 'text-emerald-400' : 'text-slate-100'}`}>
                    {tx.type === 'deposit' ? '+' : '-'}${tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-3 font-sans capitalize text-[11px]">
                    <span className="text-emerald-400 font-semibold">{tx.status}</span>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => onOpenReceipt(tx)}
                      className="text-slate-400 hover:text-sky-400 p-1.5 rounded-lg hover:bg-slate-800 transition"
                      title="Receipt"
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
