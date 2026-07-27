import React from 'react';
import {
  LayoutDashboard,
  ArrowRightLeft,
  CreditCard,
  Landmark,
  PiggyBank,
  Bitcoin,
  FileText,
  Users,
  LifeBuoy,
  ShieldCheck,
  Share2,
  UsersRound,
  FileCheck,
  Key,
  Sliders,
  Mail,
  Globe,
  Settings,
  Database,
  Layers,
} from 'lucide-react';
import { UserRole } from '../types';

export type CustomerTab =
  | 'dashboard'
  | 'transfers'
  | 'cards'
  | 'loans'
  | 'investments'
  | 'crypto'
  | 'statements'
  | 'beneficiaries'
  | 'support'
  | 'kyc'
  | 'referrals';

export type AdminTab =
  | 'admin_overview'
  | 'admin_users'
  | 'admin_transactions'
  | 'admin_codes'
  | 'admin_plans'
  | 'admin_smtp'
  | 'admin_gateways'
  | 'admin_cms';

interface SidebarProps {
  activeRole: UserRole;
  activeCustomerTab: CustomerTab;
  onSelectCustomerTab: (tab: CustomerTab) => void;
  activeAdminTab: AdminTab;
  onSelectAdminTab: (tab: AdminTab) => void;
  onOpenSqlModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeRole,
  activeCustomerTab,
  onSelectCustomerTab,
  activeAdminTab,
  onSelectAdminTab,
  onOpenSqlModal,
}) => {
  const customerNavItems = [
    { id: 'dashboard', label: 'Dashboard & Overview', icon: LayoutDashboard },
    { id: 'transfers', label: 'Transfers & Wires', icon: ArrowRightLeft },
    { id: 'cards', label: 'Virtual & Physical Cards', icon: CreditCard },
    { id: 'loans', label: 'Loans & Mortgages', icon: Landmark },
    { id: 'investments', label: 'DPS & FDR Yield Plans', icon: PiggyBank },
    { id: 'crypto', label: 'Crypto Suite & Assets', icon: Bitcoin },
    { id: 'statements', label: 'Statements & Receipts', icon: FileText },
    { id: 'beneficiaries', label: 'Saved Beneficiaries', icon: Users },
    { id: 'support', label: 'Support & Helpdesk', icon: LifeBuoy },
    { id: 'kyc', label: 'KYC Identity Verification', icon: ShieldCheck },
    { id: 'referrals', label: 'Referrals & Earnings', icon: Share2 },
  ];

  const adminNavItems = [
    { id: 'admin_overview', label: 'Governance Overview', icon: LayoutDashboard },
    { id: 'admin_users', label: 'Customer Directory & Accounts', icon: UsersRound },
    { id: 'admin_transactions', label: 'Transaction Governance', icon: FileCheck },
    { id: 'admin_codes', label: 'Billing Codes CRUD (COT/TAX/IMF)', icon: Key },
    { id: 'admin_plans', label: 'Banking Products & Fee Plans', icon: Sliders },
    { id: 'admin_smtp', label: 'Email, SMS & SMTP Config', icon: Mail },
    { id: 'admin_gateways', label: 'Gateways & Wire Routing', icon: Globe },
    { id: 'admin_cms', label: 'CMS, Branding & Menu', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 text-slate-300 flex flex-col justify-between hidden md:flex min-h-[calc(100vh-4rem)]">
      <div className="p-4 space-y-6">
        {/* Nav Header Label */}
        <div className="px-2 py-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {activeRole === 'admin' ? 'ADMINISTRATIVE GOVERNANCE' : 'CUSTOMER BANKING PORTAL'}
          </span>
        </div>

        {/* Customer Menu */}
        {activeRole === 'customer' ? (
          <nav className="space-y-1">
            {customerNavItems.map(item => {
              const Icon = item.icon;
              const isActive = activeCustomerTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectCustomerTab(item.id as CustomerTab)}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-xs font-medium transition ${
                    isActive
                      ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20 shadow-sm font-semibold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-sky-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        ) : (
          /* Admin Menu */
          <nav className="space-y-1">
            {adminNavItems.map(item => {
              const Icon = item.icon;
              const isActive = activeAdminTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectAdminTab(item.id as AdminTab)}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-xs font-medium transition ${
                    isActive
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-sm font-semibold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}
      </div>

      {/* Footer Info Box */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-950/60 m-3 rounded-xl border">
        <div className="flex items-center space-x-2 text-xs font-semibold text-sky-400 mb-1">
          <Database className="w-4 h-4 text-sky-400" />
          <span>Full MySQL DDL Schema</span>
        </div>
        <p className="text-[11px] text-slate-400 mb-2">
          Includes DDL tables for billing codes, users, cards, and loan plans.
        </p>
        <button
          onClick={onOpenSqlModal}
          className="w-full bg-slate-800 hover:bg-slate-700 text-sky-300 text-[11px] font-semibold py-1.5 px-2 rounded border border-slate-700 transition flex items-center justify-center space-x-1"
        >
          <span>View database.sql</span>
        </button>
      </div>
    </aside>
  );
};
