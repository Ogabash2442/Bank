import React from 'react';
import { X, Printer, Building2, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Transaction, UserProfile } from '../types';

interface ReceiptModalProps {
  transaction: Transaction;
  user: UserProfile;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({
  transaction,
  user,
  onClose,
}) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl relative text-slate-200 overflow-hidden my-8">
        {/* Top Header Controls */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <span className="text-xs font-semibold text-sky-400">Official Banking Receipt</span>
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs px-3 py-1.5 rounded-lg flex items-center space-x-1"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-white rounded-lg">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Receipt Paper */}
        <div className="p-8 bg-white text-slate-900 font-sans space-y-6" id="printable-receipt">
          {/* Header */}
          <div className="flex items-center justify-between border-b pb-4 border-slate-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-sky-400 flex items-center justify-center font-bold">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-black text-base tracking-tight text-slate-900">CREDENCE BANK</h2>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">Institutional Settlement Advice</p>
              </div>
            </div>
            <div className="text-right">
              <span className="inline-block px-2.5 py-1 bg-emerald-100 text-emerald-800 text-[10px] font-extrabold uppercase rounded border border-emerald-200">
                {transaction.status.toUpperCase()}
              </span>
              <p className="text-[10px] font-mono text-slate-500 mt-1">{transaction.date}</p>
            </div>
          </div>

          {/* Transaction Summary */}
          <div className="text-center bg-slate-50 p-4 rounded-xl border border-slate-200">
            <p className="text-xs uppercase tracking-wider text-slate-500 font-bold">Transaction Amount</p>
            <p className="text-3xl font-black font-mono text-slate-900 mt-1">
              ${transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD
            </p>
            <p className="text-xs font-mono text-slate-600 mt-1">Ref ID: {transaction.referenceId}</p>
          </div>

          {/* Details Table */}
          <div className="space-y-2 text-xs font-mono border-t border-b border-slate-200 py-4">
            <div className="flex justify-between">
              <span className="text-slate-500">Debited Account:</span>
              <span className="font-bold">{transaction.accountNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Sender Name:</span>
              <span className="font-bold">{transaction.userName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Beneficiary Name:</span>
              <span className="font-bold">{transaction.recipientName || 'N/A'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Beneficiary Account:</span>
              <span className="font-bold">{transaction.recipientAccount || 'N/A'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Receiving Bank:</span>
              <span className="font-bold">{transaction.recipientBank || 'N/A'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">SWIFT / BIC Code:</span>
              <span className="font-bold">{transaction.swiftCode || 'N/A'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">COT Code Validated:</span>
              <span className="font-bold text-emerald-700">{transaction.cotCodeUsed || 'COT-CLEARED'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">TAX Code Validated:</span>
              <span className="font-bold text-emerald-700">{transaction.taxCodeUsed || 'TAX-CLEARED'}</span>
            </div>
          </div>

          {/* Footer Seals */}
          <div className="pt-2 flex items-center justify-between text-[10px] text-slate-500">
            <div className="flex items-center space-x-1 text-emerald-700 font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>SWIFT / FEDWIRE CERTIFIED</span>
            </div>
            <div>
              <p className="font-serif italic font-bold text-slate-700">Authorized Officer Signature</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
