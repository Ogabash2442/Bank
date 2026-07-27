import React, { useState } from 'react';
import { Share2, Copy, Check, Users, DollarSign, Award } from 'lucide-react';
import { UserProfile } from '../types';

interface ReferralModuleProps {
  user: UserProfile;
}

export const ReferralModule: React.FC<ReferralModuleProps> = ({ user }) => {
  const [copied, setCopied] = useState(false);
  const refLink = `https://credencebank.com/join?ref=${user.referralCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(refLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl font-extrabold text-white tracking-tight">Referral & Commission Network</h1>
        <p className="text-xs text-slate-400">Invite institutional clients and earn revenue share commissions</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <p className="text-xs text-slate-400 uppercase font-semibold">Total Commission Earned</p>
          <p className="text-2xl font-extrabold text-emerald-400 font-mono mt-1">
            ${user.referralEarnings.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <p className="text-xs text-slate-400 uppercase font-semibold">Active Referrals</p>
          <p className="text-2xl font-extrabold text-white font-mono mt-1">12 Accounts</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <p className="text-xs text-slate-400 uppercase font-semibold">Commission Tier</p>
          <p className="text-2xl font-extrabold text-sky-400 font-mono mt-1">VIP Partner (1.5%)</p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Your Unique Referral Link</h3>

        <div className="flex items-center space-x-2">
          <input
            type="text"
            readOnly
            value={refLink}
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-sky-400 font-mono"
          />
          <button
            onClick={handleCopy}
            className="bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition flex items-center space-x-1.5"
          >
            {copied ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied Link' : 'Copy Link'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
