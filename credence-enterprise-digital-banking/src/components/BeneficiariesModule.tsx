import React, { useState } from 'react';
import {
  Users,
  Plus,
  Globe,
  Building2,
  Trash2,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { Beneficiary } from '../types';

interface BeneficiariesModuleProps {
  beneficiaries: Beneficiary[];
  onAddBeneficiary: (b: Omit<Beneficiary, 'id' | 'userId'>) => void;
  onSelectBeneficiaryForTransfer: (b: Beneficiary) => void;
}

export const BeneficiariesModule: React.FC<BeneficiariesModuleProps> = ({
  beneficiaries,
  onAddBeneficiary,
  onSelectBeneficiaryForTransfer,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [bankName, setBankName] = useState('');
  const [swiftCode, setSwiftCode] = useState('');
  const [country, setCountry] = useState('Switzerland');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddBeneficiary({
      name,
      accountNumber,
      bankName,
      swiftCode,
      country,
      transferType: 'international',
    });
    setShowModal(false);
    setName('');
    setAccountNumber('');
    setBankName('');
    setSwiftCode('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white tracking-tight">Saved Beneficiaries Directory</h1>
          <p className="text-xs text-slate-400">Manage internal and international wire payees</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-sky-500/20 transition flex items-center space-x-2 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Beneficiary</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {beneficiaries.map(ben => (
          <div key={ben.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20 flex items-center justify-center font-bold">
                  {ben.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">{ben.name}</h3>
                  <p className="text-xs text-slate-400">{ben.country}</p>
                </div>
              </div>
            </div>

            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-1 text-xs font-mono">
              <p className="text-slate-400 text-[10px]">Bank: <span className="text-slate-200">{ben.bankName}</span></p>
              <p className="text-slate-400 text-[10px]">Account/IBAN: <span className="text-sky-400 font-bold">{ben.accountNumber}</span></p>
              <p className="text-slate-400 text-[10px]">SWIFT Code: <span className="text-slate-200">{ben.swiftCode}</span></p>
            </div>

            <button
              onClick={() => onSelectBeneficiaryForTransfer(ben)}
              className="w-full bg-slate-800 hover:bg-slate-700 text-sky-400 font-semibold text-xs py-2 rounded-xl border border-slate-700 transition flex items-center justify-center space-x-2"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send Money to Payee</span>
            </button>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl text-slate-200">
            <h3 className="font-bold text-white text-base mb-4">Add Saved Beneficiary</h3>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Beneficiary / Company Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Account Number / IBAN</label>
                <input
                  type="text"
                  required
                  value={accountNumber}
                  onChange={e => setAccountNumber(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Receiving Bank Name</label>
                <input
                  type="text"
                  required
                  value={bankName}
                  onChange={e => setBankName(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">SWIFT / BIC Code</label>
                <input
                  type="text"
                  required
                  value={swiftCode}
                  onChange={e => setSwiftCode(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white font-mono uppercase"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Country</label>
                <input
                  type="text"
                  value={country}
                  onChange={e => setCountry(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white font-semibold rounded-xl"
                >
                  Save Payee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
