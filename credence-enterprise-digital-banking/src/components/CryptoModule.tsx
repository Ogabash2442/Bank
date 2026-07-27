import React, { useState } from 'react';
import {
  Bitcoin,
  TrendingUp,
  TrendingDown,
  QrCode,
  ArrowRightLeft,
  Copy,
  Check,
  Wallet,
} from 'lucide-react';
import { CryptoHolding } from '../types';

interface CryptoModuleProps {
  holdings: CryptoHolding[];
  onTradeCrypto: (symbol: string, type: 'buy' | 'sell', amountUsd: number) => void;
}

export const CryptoModule: React.FC<CryptoModuleProps> = ({ holdings, onTradeCrypto }) => {
  const [selectedAsset, setSelectedAsset] = useState<CryptoHolding>(holdings[0]);
  const [showQrModal, setShowQrModal] = useState(false);
  const [tradeAmount, setTradeAmount] = useState('1000');
  const [copiedWallet, setCopiedWallet] = useState(false);

  const totalCryptoValue = holdings.reduce((sum, h) => sum + h.usdValue, 0);

  const handleTradeSubmit = (type: 'buy' | 'sell') => {
    const num = parseFloat(tradeAmount);
    if (!isNaN(num) && num > 0) {
      onTradeCrypto(selectedAsset.symbol, type, num);
    }
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(selectedAsset.walletAddress);
    setCopiedWallet(true);
    setTimeout(() => setCopiedWallet(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Title & Portfolio Total */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white tracking-tight">Crypto Suite & Digital Vault</h1>
          <p className="text-xs text-slate-400">Institutional cryptocurrency trading, custodian wallets, and liquidity</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl text-right">
          <p className="text-[10px] text-slate-400 uppercase tracking-wider">Crypto Portfolio Value</p>
          <p className="text-lg font-extrabold text-amber-400 font-mono">
            ${totalCryptoValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Assets List */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Digital Assets</h3>
          {holdings.map(item => (
            <div
              key={item.id}
              onClick={() => setSelectedAsset(item)}
              className={`p-4 rounded-2xl border cursor-pointer transition ${
                item.symbol === selectedAsset.symbol
                  ? 'bg-slate-800/90 border-amber-500 shadow-lg shadow-amber-500/10'
                  : 'bg-slate-900 border-slate-800 hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                    {item.symbol}
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm">{item.name}</p>
                    <p className="text-xs text-slate-400 font-mono">
                      {item.amount.toFixed(4)} {item.symbol}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-bold text-white text-sm font-mono">${item.currentPrice.toLocaleString()}</p>
                  <span
                    className={`text-[10px] font-semibold flex items-center justify-end ${
                      item.change24h >= 0 ? 'text-emerald-400' : 'text-red-400'
                    }`}
                  >
                    {item.change24h >= 0 ? <TrendingUp className="w-3 h-3 mr-0.5" /> : <TrendingDown className="w-3 h-3 mr-0.5" />}
                    {item.change24h >= 0 ? '+' : ''}{item.change24h}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Center/Right: Selected Asset Trading & Wallet Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">{selectedAsset.name} ({selectedAsset.symbol})</h3>
                <p className="text-xs text-slate-400">Institutional Exchange & Custody Wallet</p>
              </div>
              <button
                onClick={() => setShowQrModal(true)}
                className="bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-700 transition flex items-center space-x-1.5"
              >
                <QrCode className="w-4 h-4" />
                <span>Deposit QR & Address</span>
              </button>
            </div>

            {/* Quick Trading Box */}
            <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-4">
              <label className="block text-xs font-semibold text-slate-300">Instant Trade Amount ($ USD)</label>
              <input
                type="number"
                value={tradeAmount}
                onChange={e => setTradeAmount(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm font-mono font-bold text-white"
              />

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleTradeSubmit('buy')}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs py-2.5 rounded-xl transition"
                >
                  Buy {selectedAsset.symbol}
                </button>
                <button
                  onClick={() => handleTradeSubmit('sell')}
                  className="w-full bg-red-600 hover:bg-red-500 text-white font-semibold text-xs py-2.5 rounded-xl transition"
                >
                  Sell {selectedAsset.symbol}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* QR Code Deposit Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-sm p-6 shadow-2xl text-center text-slate-200">
            <h3 className="font-bold text-white text-base mb-1">
              {selectedAsset.name} Deposit Address
            </h3>
            <p className="text-xs text-slate-400 mb-4">Send only {selectedAsset.symbol} to this address</p>

            {/* Mock QR Code Graphic */}
            <div className="w-44 h-44 bg-white p-3 rounded-2xl mx-auto shadow-inner flex items-center justify-center mb-4">
              <div className="w-full h-full bg-slate-950 p-2 rounded-xl flex items-center justify-center text-amber-400 font-mono text-[10px] break-all border border-slate-800">
                [QR CODE PLACEHOLDER]
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono text-[10px] break-all text-amber-400 mb-4">
              {selectedAsset.walletAddress}
            </div>

            <div className="flex space-x-2">
              <button
                onClick={copyAddress}
                className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold py-2 rounded-xl border border-slate-700 transition flex items-center justify-center space-x-1"
              >
                {copiedWallet ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedWallet ? 'Copied' : 'Copy Address'}</span>
              </button>
              <button
                onClick={() => setShowQrModal(false)}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
