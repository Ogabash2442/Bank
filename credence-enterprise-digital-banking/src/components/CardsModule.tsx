import React, { useState } from 'react';
import {
  CreditCard as CreditCardIcon,
  ShieldAlert,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Plus,
  PlusCircle,
  Sliders,
  CheckCircle2,
  Sparkles,
  Zap,
} from 'lucide-react';
import { VirtualCard } from '../types';

interface CardsModuleProps {
  cards: VirtualCard[];
  onToggleFreeze: (cardId: string) => void;
  onIssueCard: (variant: 'virtual' | 'physical', cardType: 'visa' | 'mastercard', limit: number) => void;
}

export const CardsModule: React.FC<CardsModuleProps> = ({
  cards,
  onToggleFreeze,
  onIssueCard,
}) => {
  const [showCvv, setShowCvv] = useState<Record<string, boolean>>({});
  const [selectedCardId, setSelectedCardId] = useState(cards[0]?.id || '');
  const [showIssueModal, setShowIssueModal] = useState(false);

  const [issueVariant, setIssueVariant] = useState<'virtual' | 'physical'>('virtual');
  const [issueType, setIssueType] = useState<'visa' | 'mastercard'>('visa');
  const [issueLimit, setIssueLimit] = useState(10000);

  const activeCard = cards.find(c => c.id === selectedCardId) || cards[0];

  const toggleCvvReveal = (id: string) => {
    setShowCvv(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCreateNewCard = (e: React.FormEvent) => {
    e.preventDefault();
    onIssueCard(issueVariant, issueType, issueLimit);
    setShowIssueModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Module Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white tracking-tight">Virtual & Physical Card Suite</h1>
          <p className="text-xs text-slate-400">Manage instant virtual cards, physical issuance, and security freezes</p>
        </div>
        <button
          onClick={() => setShowIssueModal(true)}
          className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-sky-500/20 transition flex items-center space-x-2 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Issue New Card</span>
        </button>
      </div>

      {/* Cards Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Card Selection List */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Your Active Cards</h3>
          {cards.map(card => (
            <div
              key={card.id}
              onClick={() => setSelectedCardId(card.id)}
              className={`p-4 rounded-2xl border cursor-pointer transition ${
                card.id === activeCard?.id
                  ? 'bg-slate-800/90 border-sky-500 shadow-lg shadow-sky-500/10'
                  : 'bg-slate-900 border-slate-800 hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  {card.variant} {card.cardType}
                </span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded font-semibold ${
                    card.status === 'active'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}
                >
                  {card.status.toUpperCase()}
                </span>
              </div>
              <p className="text-sm font-mono text-white font-bold">{card.cardNumber}</p>
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                <span>Limit: ${card.spendingLimit.toLocaleString()}</span>
                <span>Spent: ${card.currentSpent.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Center/Right: Interactive 3D Card Display & Controls */}
        {activeCard && (
          <div className="lg:col-span-2 space-y-6">
            {/* Visual Credit Card */}
            <div className={`relative h-56 sm:h-64 rounded-2xl bg-gradient-to-tr ${activeCard.designColor} p-6 text-white shadow-2xl overflow-hidden border border-white/10 flex flex-col justify-between`}>
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between relative z-10">
                <div>
                  <span className="text-xs font-bold tracking-widest text-sky-300 uppercase">
                    CREDENCE {activeCard.variant.toUpperCase()}
                  </span>
                  <p className="text-[10px] text-slate-300">Enterprise Corporate Platinum</p>
                </div>
                <span className="font-extrabold text-lg italic tracking-wider uppercase">
                  {activeCard.cardType}
                </span>
              </div>

              {/* EMV Chip & Contactless Symbol */}
              <div className="flex items-center space-x-3 relative z-10">
                <div className="w-11 h-8 bg-gradient-to-br from-amber-200 to-amber-400 rounded-md shadow-inner border border-amber-300/50" />
                <Zap className="w-5 h-5 text-sky-200/80" />
              </div>

              {/* Card Number */}
              <div className="relative z-10">
                <p className="text-lg sm:text-xl font-mono tracking-widest font-bold drop-shadow-md">
                  {activeCard.cardNumber}
                </p>
              </div>

              {/* Footer info */}
              <div className="flex items-center justify-between text-xs relative z-10 font-mono">
                <div>
                  <p className="text-[9px] text-slate-300 uppercase tracking-wider">Card Holder</p>
                  <p className="font-semibold text-slate-100">{activeCard.cardHolderName}</p>
                </div>
                <div>
                  <p className="text-[9px] text-slate-300 uppercase tracking-wider">Expires</p>
                  <p className="font-semibold text-slate-100">{activeCard.expiryDate}</p>
                </div>
                <div>
                  <p className="text-[9px] text-slate-300 uppercase tracking-wider">CVV</p>
                  <p className="font-semibold text-slate-100">
                    {showCvv[activeCard.id] ? activeCard.cvv : '•••'}
                  </p>
                </div>
              </div>
            </div>

            {/* Card Controls Panel */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-4">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Card Security Controls</h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  onClick={() => onToggleFreeze(activeCard.id)}
                  className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-center space-x-2 transition ${
                    activeCard.status === 'frozen'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      : 'bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20'
                  }`}
                >
                  {activeCard.status === 'frozen' ? (
                    <>
                      <Unlock className="w-4 h-4" />
                      <span>Unfreeze Card</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Freeze Card</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => toggleCvvReveal(activeCard.id)}
                  className="p-3 bg-slate-800 border border-slate-700 rounded-xl text-xs font-semibold text-slate-200 hover:bg-slate-700 transition flex items-center justify-center space-x-2"
                >
                  {showCvv[activeCard.id] ? <EyeOff className="w-4 h-4 text-sky-400" /> : <Eye className="w-4 h-4 text-sky-400" />}
                  <span>{showCvv[activeCard.id] ? 'Hide CVV' : 'Reveal CVV'}</span>
                </button>

                <div className="p-3 bg-slate-800/60 border border-slate-700 rounded-xl text-xs text-slate-300 flex items-center justify-between">
                  <span>Contactless Pay</span>
                  <span className="text-emerald-400 font-bold">Enabled</span>
                </div>
              </div>

              {/* Progress limit bar */}
              <div className="pt-2">
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Monthly Spending Limit</span>
                  <span>
                    ${activeCard.currentSpent.toLocaleString()} / ${activeCard.spendingLimit.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-sky-500 to-indigo-500 h-2 rounded-full"
                    style={{ width: `${Math.min(100, (activeCard.currentSpent / activeCard.spendingLimit) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Issue Modal */}
      {showIssueModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl relative text-slate-200">
            <h3 className="font-bold text-white text-base mb-4">Issue New Corporate Card</h3>

            <form onSubmit={handleCreateNewCard} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Card Variant</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setIssueVariant('virtual')}
                    className={`p-2 rounded-xl border font-semibold ${
                      issueVariant === 'virtual' ? 'bg-sky-500/10 border-sky-500 text-sky-400' : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                  >
                    Virtual Instant
                  </button>
                  <button
                    type="button"
                    onClick={() => setIssueVariant('physical')}
                    className={`p-2 rounded-xl border font-semibold ${
                      issueVariant === 'physical' ? 'bg-sky-500/10 border-sky-500 text-sky-400' : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                  >
                    Physical Delivery
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Network Type</label>
                <select
                  value={issueType}
                  onChange={e => setIssueType(e.target.value as any)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                >
                  <option value="visa">Visa Corporate Infinite</option>
                  <option value="mastercard">Mastercard World Elite</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Monthly Spending Limit ($ USD)</label>
                <input
                  type="number"
                  value={issueLimit}
                  onChange={e => setIssueLimit(parseInt(e.target.value) || 5000)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white font-mono"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowIssueModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white font-semibold rounded-xl"
                >
                  Issue Card Now
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
