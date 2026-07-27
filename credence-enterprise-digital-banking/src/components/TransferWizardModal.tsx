import React, { useState } from 'react';
import {
  X,
  ArrowRight,
  ShieldAlert,
  Key,
  Lock,
  CheckCircle2,
  AlertCircle,
  Building2,
  Globe,
  Zap,
  Sparkles,
  Loader2,
  ArrowRightLeft,
  DollarSign,
  FileText,
} from 'lucide-react';
import { UserProfile, BillingCodes, Transaction } from '../types';

interface TransferWizardModalProps {
  user: UserProfile;
  billingCodes: BillingCodes;
  onClose: () => void;
  onSuccess: (tx: Transaction) => void;
}

export const TransferWizardModal: React.FC<TransferWizardModalProps> = ({
  user,
  billingCodes,
  onClose,
  onSuccess,
}) => {
  const [wireType, setWireType] = useState<'international' | 'wire' | 'telex' | 'domestic' | 'self'>('international');
  const [fromAccount, setFromAccount] = useState(user.accounts[0]?.accountNumber || '');
  const [recipientName, setRecipientName] = useState('');
  const [recipientAccount, setRecipientAccount] = useState('');
  const [recipientBank, setRecipientBank] = useState('');
  const [swiftCode, setSwiftCode] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  // Step flow: 'form' -> 'handshake' -> 'codes_verify' -> 'processing' -> 'done'
  const [step, setStep] = useState<'form' | 'handshake' | 'codes_verify' | 'processing' | 'done'>('form');
  const [handshakeMessage, setHandshakeMessage] = useState('Connecting to SWIFT Clearing Engine...');

  // Billing code inputs
  const [inputCot, setInputCot] = useState('');
  const [inputTax, setInputTax] = useState('');
  const [inputImf, setInputImf] = useState('');
  const [inputPin, setInputPin] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const selectedAcc = user.accounts.find(a => a.accountNumber === fromAccount) || user.accounts[0];

  const handleStartTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) {
      setErrorMessage('Please enter a valid transfer amount.');
      return;
    }
    if (parseFloat(amount) > selectedAcc.balance) {
      setErrorMessage('Transfer amount exceeds available account balance.');
      return;
    }
    if (wireType !== 'self' && (!recipientName || !recipientAccount)) {
      setErrorMessage('Please provide recipient details.');
      return;
    }

    setErrorMessage('');
    setStep('handshake');
    setHandshakeMessage(`Initializing ${wireType.toUpperCase()} Gateway Protocol...`);

    setTimeout(() => {
      setHandshakeMessage('Negotiating Interbank Clearing Liquidity & Security Handshake...');
      setTimeout(() => {
        // Check if billing codes required
        if (wireType === 'self' || billingCodes.bypassAll || (!billingCodes.isCotRequired && !billingCodes.isTaxRequired && !billingCodes.isImfRequired && !billingCodes.isPinRequired)) {
          executeFinalTransfer();
        } else {
          setStep('codes_verify');
        }
      }, 1200);
    }, 1000);
  };

  const handleVerifyCodesAndSubmit = async () => {
    setErrorMessage('');
    setIsVerifying(true);

    try {
      const res = await fetch('/api/billing-codes/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cotCode: inputCot,
          taxCode: inputTax,
          imfCode: inputImf,
          securityPin: inputPin,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMessage(data.message || 'Verification failed. Incorrect billing authorization code.');
        setIsVerifying(false);
        return;
      }

      // Codes verified! Proceed to final transfer execution
      setStep('processing');
      setTimeout(() => {
        executeFinalTransfer();
      }, 1500);
    } catch (err) {
      setErrorMessage('Server connection error. Please try again.');
      setIsVerifying(false);
    }
  };

  const executeFinalTransfer = async () => {
    try {
      const res = await fetch('/api/transfers/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount,
          wireType,
          recipientName,
          recipientAccount,
          recipientBank,
          swiftCode,
          description,
          cotCode: inputCot,
          taxCode: inputTax,
          imfCode: inputImf,
          pin: inputPin,
          fromAccount: selectedAcc.accountNumber,
        }),
      });

      const data = await res.json();
      setIsVerifying(false);

      if (data.success && data.transaction) {
        onSuccess(data.transaction);
      } else {
        setErrorMessage(data.error || 'Transfer failed.');
        setStep('form');
      }
    } catch (err) {
      setErrorMessage('Transfer execution failed.');
      setIsVerifying(false);
      setStep('form');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden relative text-slate-200 my-8">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center">
              <ArrowRightLeft className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Multi-Currency Transfer Gateway</h3>
              <p className="text-xs text-slate-400">Institutional Interbank & Wire Protocol</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {errorMessage && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* STEP 1: FORM INPUT */}
          {step === 'form' && (
            <form onSubmit={handleStartTransfer} className="space-y-5">
              {/* Wire Type Selection Tabs */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Select Transfer Channel
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {[
                    { id: 'international', label: 'SWIFT Wire', icon: Globe },
                    { id: 'telex', label: 'Telex Wire', icon: Zap },
                    { id: 'wire', label: 'FedWire', icon: Building2 },
                    { id: 'domestic', label: 'Domestic', icon: ArrowRightLeft },
                    { id: 'self', label: 'Self Transfer', icon: Sparkles },
                  ].map(t => {
                    const Icon = t.icon;
                    const active = wireType === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setWireType(t.id as any)}
                        className={`p-2.5 rounded-xl border text-xs font-semibold flex flex-col items-center justify-center space-y-1 transition ${
                          active
                            ? 'bg-sky-500/10 border-sky-500 text-sky-400 shadow-md'
                            : 'bg-slate-800/60 border-slate-700/80 text-slate-400 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{t.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Source Account & Amount */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Debiting Account</label>
                  <select
                    value={fromAccount}
                    onChange={e => setFromAccount(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-sky-500/50"
                  >
                    {user.accounts.map(acc => (
                      <option key={acc.id} value={acc.accountNumber}>
                        {acc.type.toUpperCase()} - ${acc.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })} ({acc.accountNumber})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Transfer Amount ($ USD)</label>
                  <div className="relative">
                    <DollarSign className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                    <input
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={amount}
                      onChange={e => setAmount(e.target.value)}
                      required
                      className="w-full pl-9 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white font-mono font-bold placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
                    />
                  </div>
                </div>
              </div>

              {/* Recipient Details */}
              {wireType !== 'self' ? (
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Beneficiary Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Credit Suisse / John Doe"
                        value={recipientName}
                        onChange={e => setRecipientName(e.target.value)}
                        required
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-sky-500/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Account Number / IBAN</label>
                      <input
                        type="text"
                        placeholder="e.g. CH9300240240123456789"
                        value={recipientAccount}
                        onChange={e => setRecipientAccount(e.target.value)}
                        required
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none focus:ring-2 focus:ring-sky-500/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Receiving Bank Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Barclays / UBS Private Bank"
                        value={recipientBank}
                        onChange={e => setRecipientBank(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-sky-500/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">SWIFT / BIC Code</label>
                      <input
                        type="text"
                        placeholder="e.g. CRESCHZZ80A"
                        value={swiftCode}
                        onChange={e => setSwiftCode(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono uppercase focus:outline-none focus:ring-2 focus:ring-sky-500/50"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-3 bg-slate-800/60 border border-slate-700 rounded-xl text-xs text-slate-300">
                  <p className="font-semibold text-sky-400 mb-1">Self Account Internal Transfer</p>
                  <p className="text-[11px] text-slate-400">
                    Instant transfer between your Checking, Savings, and Crypto wallets with zero fees.
                  </p>
                </div>
              )}

              {/* Description */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Transaction Description</label>
                <input
                  type="text"
                  placeholder="e.g. Real Estate Acquisition / Invoice Payment"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-sky-500/50"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">
                  Network Fee: <span className="text-emerald-400 font-semibold">{wireType === 'self' ? '$0.00' : '$25.00'}</span>
                </span>

                <button
                  type="submit"
                  className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold text-xs px-6 py-2.5 rounded-xl shadow-lg shadow-sky-500/20 transition flex items-center space-x-2"
                >
                  <span>Proceed to Authorization</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: NETWORK HANDSHAKE ANIMATION */}
          {step === 'handshake' && (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center mx-auto animate-bounce">
                <Loader2 className="w-8 h-8 animate-spin text-sky-400" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white mb-1">Bank Network Security Handshake</h4>
                <p className="text-xs text-sky-400 font-mono animate-pulse">{handshakeMessage}</p>
              </div>
            </div>
          )}

          {/* STEP 3: EMBEDDED BILLING CODES INTERCEPTOR (COT, TAX, IMF, PIN) */}
          {step === 'codes_verify' && (
            <div className="space-y-5">
              <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-amber-300 text-xs flex items-start space-x-3">
                <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-amber-400">Authorization & Clearance Required</p>
                  <p className="text-[11px] text-amber-200/80 mt-0.5">
                    Your transfer of <span className="font-bold text-white">${parseFloat(amount).toLocaleString()}</span> is intercepted by interbank security clearing rules. Enter mandatory clearance codes to release funds.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {billingCodes.isCotRequired && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center justify-between">
                      <span>COT (Cost of Transfer) Code</span>
                      <span className="text-[10px] text-sky-400">Required</span>
                    </label>
                    <div className="relative">
                      <Key className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                      <input
                        type="text"
                        placeholder="e.g. COT-88492"
                        value={inputCot}
                        onChange={e => setInputCot(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
                      />
                    </div>
                  </div>
                )}

                {billingCodes.isTaxRequired && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center justify-between">
                      <span>TAX Clearance Code</span>
                      <span className="text-[10px] text-sky-400">Required</span>
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                      <input
                        type="text"
                        placeholder="e.g. TAX-33104"
                        value={inputTax}
                        onChange={e => setInputTax(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
                      />
                    </div>
                  </div>
                )}

                {billingCodes.isImfRequired && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center justify-between">
                      <span>IMF Clearance Code</span>
                      <span className="text-[10px] text-sky-400">Required</span>
                    </label>
                    <div className="relative">
                      <Globe className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                      <input
                        type="text"
                        placeholder="e.g. IMF-90215"
                        value={inputImf}
                        onChange={e => setInputImf(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
                      />
                    </div>
                  </div>
                )}

                {billingCodes.isPinRequired && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center justify-between">
                      <span>6-Digit Security PIN</span>
                      <span className="text-[10px] text-sky-400">Required</span>
                    </label>
                    <div className="relative">
                      <Key className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                      <input
                        type="password"
                        maxLength={6}
                        placeholder="••••••"
                        value={inputPin}
                        onChange={e => setInputPin(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <p className="text-[11px] text-slate-400">
                  Need clearance codes? Contact bank compliance desk.
                </p>

                <button
                  type="button"
                  onClick={handleVerifyCodesAndSubmit}
                  disabled={isVerifying}
                  className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold text-xs px-6 py-2.5 rounded-xl shadow-lg shadow-emerald-500/20 transition flex items-center space-x-2"
                >
                  {isVerifying ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Validating Clearance...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Verify & Release Transfer</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: PROCESSING FINAL DISPATCH */}
          {step === 'processing' && (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto animate-pulse">
                <CheckCircle2 className="w-8 h-8 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white mb-1">Clearance Validated!</h4>
                <p className="text-xs text-emerald-400 font-mono">Dispatched to Interbank Settlement Engine...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
