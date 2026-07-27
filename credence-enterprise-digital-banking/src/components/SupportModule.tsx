import React, { useState } from 'react';
import {
  LifeBuoy,
  Plus,
  MessageSquare,
  Clock,
  Send,
  User,
  ShieldCheck,
} from 'lucide-react';
import { SupportTicket } from '../types';

interface SupportModuleProps {
  tickets: SupportTicket[];
  onCreateTicket: (subject: string, category: string, priority: 'low' | 'medium' | 'high' | 'urgent', message: string) => void;
  onReplyTicket: (ticketId: string, message: string) => void;
}

export const SupportModule: React.FC<SupportModuleProps> = ({
  tickets,
  onCreateTicket,
  onReplyTicket,
}) => {
  const [selectedTicketId, setSelectedTicketId] = useState(tickets[0]?.id || '');
  const [showModal, setShowModal] = useState(false);

  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Wire Transfers');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high' | 'urgent'>('medium');
  const [initialMsg, setInitialMsg] = useState('');
  const [replyText, setReplyText] = useState('');

  const activeTicket = tickets.find(t => t.id === selectedTicketId) || tickets[0];

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateTicket(subject, category, priority, initialMsg);
    setShowModal(false);
    setSubject('');
    setInitialMsg('');
  };

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTicket && replyText.trim()) {
      onReplyTicket(activeTicket.id, replyText);
      setReplyText('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white tracking-tight">Institutional Support Desk</h1>
          <p className="text-xs text-slate-400">24/7 Priority Banking Support & Compliance Inquiries</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-sky-500/20 transition flex items-center space-x-2 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Open New Ticket</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Ticket List */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Your Support Tickets</h3>
          {tickets.map(t => (
            <div
              key={t.id}
              onClick={() => setSelectedTicketId(t.id)}
              className={`p-4 rounded-2xl border cursor-pointer transition ${
                t.id === activeTicket?.id
                  ? 'bg-slate-800/90 border-sky-500 shadow-lg shadow-sky-500/10'
                  : 'bg-slate-900 border-slate-800 hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-sky-400 font-mono font-bold">{t.category}</span>
                <span className="text-[10px] text-slate-400">{t.createdAt}</span>
              </div>
              <p className="text-xs font-bold text-white line-clamp-1">{t.subject}</p>
              <span className="mt-2 inline-block text-[10px] px-2 py-0.5 rounded font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {t.status.toUpperCase()}
              </span>
            </div>
          ))}
        </div>

        {/* Conversation Thread */}
        {activeTicket && (
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between min-h-[420px]">
            <div>
              <div className="pb-4 border-b border-slate-800 mb-4 flex justify-between items-center">
                <div>
                  <h2 className="text-base font-bold text-white">{activeTicket.subject}</h2>
                  <p className="text-xs text-slate-400">Category: {activeTicket.category} | Created: {activeTicket.createdAt}</p>
                </div>
                <span className="text-xs font-semibold text-emerald-400 uppercase bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  {activeTicket.status}
                </span>
              </div>

              {/* Message Thread */}
              <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
                {activeTicket.messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-2xl border text-xs ${
                      m.sender === 'user'
                        ? 'bg-slate-800 border-slate-700 text-slate-200 ml-6'
                        : 'bg-sky-950/40 border-sky-800/50 text-sky-100 mr-6'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1 text-[10px] text-slate-400">
                      <span className="font-bold text-white">{m.senderName}</span>
                      <span>{m.timestamp}</span>
                    </div>
                    <p className="text-xs">{m.message}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Reply Input */}
            <form onSubmit={handleReplySubmit} className="mt-4 pt-4 border-t border-slate-800 flex space-x-2">
              <input
                type="text"
                placeholder="Type your reply message..."
                value={replyText}
                onChange={e => setReplyText(e.target.value)}
                className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              />
              <button
                type="submit"
                className="bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs px-4 py-2 rounded-xl flex items-center space-x-1"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send</span>
              </button>
            </form>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl text-slate-200">
            <h3 className="font-bold text-white text-base mb-4">Open Support Ticket</h3>

            <form onSubmit={handleCreateSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={e => setSubject(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Category</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white"
                >
                  <option value="Wire Transfers">Wire Transfers & COT Verification</option>
                  <option value="Virtual Cards">Virtual & Physical Cards</option>
                  <option value="Loans & Credit">Loans & Credit Facilities</option>
                  <option value="General Compliance">General Compliance & KYC</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Message Description</label>
                <textarea
                  rows={3}
                  required
                  value={initialMsg}
                  onChange={e => setInitialMsg(e.target.value)}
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
                  Submit Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
