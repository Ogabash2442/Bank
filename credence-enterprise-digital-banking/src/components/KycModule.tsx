import React, { useState } from 'react';
import {
  ShieldCheck,
  FileCheck,
  Upload,
  CheckCircle2,
  Clock,
  AlertCircle,
  Lock,
} from 'lucide-react';
import { UserProfile } from '../types';

interface KycModuleProps {
  user: UserProfile;
  onSubmitKyc: (idType: 'passport' | 'national_id' | 'drivers_license', idNum: string) => void;
}

export const KycModule: React.FC<KycModuleProps> = ({ user, onSubmitKyc }) => {
  const [idType, setIdType] = useState<'passport' | 'national_id' | 'drivers_license'>('passport');
  const [idNumber, setIdNumber] = useState('US-PASS-998124');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitKyc(idType, idNumber);
    setSubmitted(true);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl font-extrabold text-white tracking-tight">KYC & Compliance Verification</h1>
        <p className="text-xs text-slate-400">Institutional Identity verification, AML checks, and compliance documentation</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
        <div className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-xl">
          <div className="flex items-center space-x-3">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <div>
              <p className="font-bold text-white text-sm">Account KYC Clearance Status</p>
              <p className="text-xs text-slate-400">Government Identity Verification Ledger</p>
            </div>
          </div>

          <span className="bg-emerald-500/10 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/20 flex items-center">
            <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
            VERIFIED & CLEAR
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Identity Document Type</label>
            <select
              value={idType}
              onChange={e => setIdType(e.target.value as any)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
            >
              <option value="passport">International Passport</option>
              <option value="national_id">National Identification Card</option>
              <option value="drivers_license">Driver's License</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Document Registration Number</label>
            <input
              type="text"
              required
              value={idNumber}
              onChange={e => setIdNumber(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white font-mono"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 border border-dashed border-slate-700 rounded-xl text-center bg-slate-950/50">
              <Upload className="w-6 h-6 text-sky-400 mx-auto mb-2" />
              <p className="font-semibold text-slate-300">Front Copy Uploaded</p>
              <p className="text-[10px] text-slate-500">passport_scan_front.pdf (Verified)</p>
            </div>

            <div className="p-4 border border-dashed border-slate-700 rounded-xl text-center bg-slate-950/50">
              <Upload className="w-6 h-6 text-sky-400 mx-auto mb-2" />
              <p className="font-semibold text-slate-300">Proof of Residence Uploaded</p>
              <p className="text-[10px] text-slate-500">utility_bill_ny.pdf (Verified)</p>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-sky-500 hover:bg-sky-400 text-white font-semibold py-2.5 rounded-xl transition"
          >
            {submitted ? 'Re-Submit Verification Audit' : 'Update Verification Records'}
          </button>
        </form>
      </div>
    </div>
  );
};
