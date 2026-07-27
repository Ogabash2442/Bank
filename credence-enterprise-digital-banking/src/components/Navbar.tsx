import React, { useState } from 'react';
import {
  Building2,
  Bell,
  Search,
  ShieldCheck,
  User,
  Settings,
  LogOut,
  ChevronDown,
  Globe,
  Sparkles,
  Database,
  ArrowRightLeft,
  Moon,
  Sun,
  Lock,
} from 'lucide-react';
import { UserProfile, SystemNotification, UserRole } from '../types';

interface NavbarProps {
  user: UserProfile;
  notifications: SystemNotification[];
  activeRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  onOpenTransfer: () => void;
  onOpenSqlModal: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  notifications,
  activeRole,
  onRoleChange,
  onOpenTransfer,
  onOpenSqlModal,
  darkMode,
  onToggleDarkMode,
}) => {
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const primaryAcc = user.accounts.find(a => a.isPrimary) || user.accounts[0];

  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800 text-slate-100 shadow-md">
      {/* Top Currency Ticker */}
      <div className="bg-slate-950 px-4 py-1 text-xs border-b border-slate-800/80 flex items-center justify-between text-slate-400 overflow-x-auto whitespace-nowrap">
        <div className="flex items-center space-x-6">
          <span className="flex items-center text-emerald-400 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-2"></span>
            SWIFT / FEDWIRE: ONLINE
          </span>
          <span>USD/EUR 0.9241 <span className="text-emerald-400">+0.12%</span></span>
          <span>USD/GBP 0.7812 <span className="text-emerald-400">+0.05%</span></span>
          <span>BTC/USD $69,420 <span className="text-emerald-400">+3.4%</span></span>
          <span>ETH/USD $3,510 <span className="text-red-400">-0.2%</span></span>
          <span>COT CLEARING RATE: 100% SUCCESS</span>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={onOpenSqlModal}
            className="flex items-center space-x-1.5 text-xs text-sky-400 hover:text-sky-300 font-medium transition"
          >
            <Database className="w-3.5 h-3.5" />
            <span>Export database.sql & Schema</span>
          </button>
          <span className="text-slate-600">|</span>
          <span className="flex items-center text-slate-400">
            <Globe className="w-3.5 h-3.5 mr-1" /> EN - USD ($)
          </span>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 via-indigo-600 to-blue-500 p-0.5 shadow-lg shadow-sky-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
              <Building2 className="w-5 h-5 text-sky-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-lg tracking-tight text-white font-sans">
                CREDENCE<span className="text-sky-400">BANK</span>
              </span>
              <span className="bg-sky-500/10 text-sky-400 text-[10px] font-semibold px-2 py-0.5 rounded border border-sky-500/20 uppercase tracking-widest">
                Enterprise
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Institutional Digital Banking Engine</p>
          </div>
        </div>

        {/* Global Quick Action & Search */}
        <div className="hidden md:flex items-center space-x-4 flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search account, transfer ID, IBAN, beneficiary..."
              className="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-800/80 border border-slate-700/80 rounded-lg text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
            />
          </div>
        </div>

        {/* Right Nav Actions */}
        <div className="flex items-center space-x-3">
          {/* Quick Transfer Button */}
          <button
            onClick={onOpenTransfer}
            className="flex items-center space-x-2 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-md transition transform active:scale-95"
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Send Money / Wire</span>
          </button>

          {/* Role Switcher (Customer vs Admin Governance) */}
          <div className="bg-slate-800 p-0.5 rounded-lg border border-slate-700 flex items-center">
            <button
              onClick={() => onRoleChange('customer')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition ${
                activeRole === 'customer'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Customer
            </button>
            <button
              onClick={() => onRoleChange('admin')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition flex items-center space-x-1 ${
                activeRole === 'admin'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3 h-3" />
              <span>Admin</span>
            </button>
          </div>

          {/* Dark / Light Toggle */}
          <button
            onClick={onToggleDarkMode}
            className="p-2 text-slate-400 hover:text-white bg-slate-800/80 rounded-lg border border-slate-700 transition"
            title="Toggle Visual Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-sky-400" />}
          </button>

          {/* Notification Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifMenu(!showNotifMenu)}
              className="p-2 text-slate-400 hover:text-white bg-slate-800/80 rounded-lg border border-slate-700 transition relative"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-sky-500 text-slate-950 font-extrabold text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Dropdown */}
            {showNotifMenu && (
              <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-50 py-2">
                <div className="px-4 py-2 border-b border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">Security & Alert Feed</span>
                  <span className="text-[10px] text-sky-400 font-medium">Real-Time Audit</span>
                </div>
                <div className="max-h-64 overflow-y-auto divide-y divide-slate-800/50">
                  {notifications.map(n => (
                    <div key={n.id} className="p-3 hover:bg-slate-800/50 transition text-xs">
                      <div className="flex items-center justify-between font-semibold text-slate-200 mb-1">
                        <span>{n.title}</span>
                        <span className="text-[10px] text-slate-400">{n.timestamp}</span>
                      </div>
                      <p className="text-slate-400 text-[11px]">{n.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center space-x-2 pl-2 pr-1 py-1 rounded-lg bg-slate-800/80 border border-slate-700 hover:border-slate-600 transition"
            >
              <img
                src={user.avatarUrl}
                alt={user.fullName}
                className="w-7 h-7 rounded-full object-cover border border-sky-400/50"
              />
              <span className="hidden lg:block text-xs font-medium text-slate-200">
                {user.fullName.split(' ')[0]}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-50 p-3 text-xs text-slate-300">
                <div className="pb-3 border-b border-slate-800 mb-2">
                  <p className="font-semibold text-white">{user.fullName}</p>
                  <p className="text-slate-400 text-[11px]">{user.email}</p>
                  <div className="mt-2 flex items-center justify-between text-[11px] bg-slate-950 p-2 rounded border border-slate-800">
                    <span className="text-slate-400">Primary Acc:</span>
                    <span className="font-mono text-sky-400 font-semibold">{primaryAcc?.accountNumber}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between p-2 rounded hover:bg-slate-800 text-slate-300">
                    <span className="flex items-center">
                      <ShieldCheck className="w-3.5 h-3.5 mr-2 text-emerald-400" /> KYC Status
                    </span>
                    <span className="bg-emerald-500/10 text-emerald-400 text-[10px] px-1.5 py-0.5 rounded border border-emerald-500/20 font-bold">
                      VERIFIED
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2 rounded hover:bg-slate-800 text-slate-300">
                    <span className="flex items-center">
                      <Lock className="w-3.5 h-3.5 mr-2 text-sky-400" /> 2FA Protection
                    </span>
                    <span className="text-emerald-400 text-[10px]">ACTIVE</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
