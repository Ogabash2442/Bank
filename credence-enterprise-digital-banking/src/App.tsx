import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { DashboardOverview } from './components/DashboardOverview';
import { TransferWizardModal } from './components/TransferWizardModal';
import { CardsModule } from './components/CardsModule';
import { LoansModule } from './components/LoansModule';
import { InvestmentsModule } from './components/InvestmentsModule';
import { CryptoModule } from './components/CryptoModule';
import { StatementsModule } from './components/StatementsModule';
import { BeneficiariesModule } from './components/BeneficiariesModule';
import { SupportModule } from './components/SupportModule';
import { KycModule } from './components/KycModule';
import { ReferralModule } from './components/ReferralModule';
import { ReceiptModal } from './components/ReceiptModal';
import { ExportSqlModal } from './components/ExportSqlModal';

// Admin components
import { AdminDashboard } from './components/admin/AdminDashboard';
import { UserManagement } from './components/admin/UserManagement';
import { TransactionModifier } from './components/admin/TransactionModifier';
import { BillingCodesManager } from './components/admin/BillingCodesManager';
import { SmtpAndTemplates } from './components/admin/SmtpAndTemplates';
import { CmsAndBranding } from './components/admin/CmsAndBranding';

// Mock Data Initializer
import {
  initialUser,
  initialUsersList,
  initialTransactions,
  initialCards,
  initialLoans,
  initialDPS,
  initialFDR,
  initialCrypto,
  initialBeneficiaries,
  initialTickets,
  initialSiteSettings,
  initialBillingCodes,
  initialEmailTemplates,
} from './data/mockData';

import {
  UserProfile,
  Transaction,
  VirtualCard,
  LoanApplication,
  DPSPlan,
  FDRPlan,
  CryptoHolding,
  Beneficiary,
  SupportTicket,
  SiteSettings,
  BillingCodes,
  NotificationItem,
  TransactionStatus,
} from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentUser, setCurrentUser] = useState<UserProfile>(initialUser);
  const [usersList, setUsersList] = useState<UserProfile[]>(initialUsersList);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [cards, setCards] = useState<VirtualCard[]>(initialCards);
  const [loans, setLoans] = useState<LoanApplication[]>(initialLoans);
  const [dpsPlans, setDpsPlans] = useState<DPSPlan[]>(initialDPS);
  const [fdrPlans, setFdrPlans] = useState<FDRPlan[]>(initialFDR);
  const [cryptoHoldings, setCryptoHoldings] = useState<CryptoHolding[]>(initialCrypto);
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>(initialBeneficiaries);
  const [tickets, setTickets] = useState<SupportTicket[]>(initialTickets);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(initialSiteSettings);
  const [billingCodes, setBillingCodes] = useState<BillingCodes>(initialBillingCodes);

  // Modals & Interceptors State
  const [showTransferWizard, setShowTransferWizard] = useState(false);
  const [selectedReceiptTx, setSelectedReceiptTx] = useState<Transaction | null>(null);
  const [showExportSqlModal, setShowExportSqlModal] = useState(false);

  // Pre-filled beneficiary for transfer
  const [transferTargetBeneficiary, setTransferTargetBeneficiary] = useState<Beneficiary | undefined>(undefined);

  // Notifications
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'n1',
      title: 'COT Verification Cleared',
      message: 'Wire TXN-99812044 cleared cost of transfer audit.',
      timestamp: '10 mins ago',
      read: false,
      type: 'success',
    },
    {
      id: 'n2',
      title: 'Monthly Interest Credited',
      message: 'Fixed Deposit Receipt yielded $825.00 USD interest.',
      timestamp: '2 hours ago',
      read: false,
      type: 'info',
    },
  ]);

  // Load from Backend API on Mount
  useEffect(() => {
    fetch('/api/user/profile')
      .then(res => res.json())
      .then(data => {
        if (data.id) setCurrentUser(data);
      })
      .catch(() => console.log('Using local client state'));

    fetch('/api/transactions')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setTransactions(data);
      })
      .catch(() => console.log('Using local transactions state'));
  }, []);

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  const handleMarkNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleRoleSwitch = (newRole: 'customer' | 'admin') => {
    setCurrentUser(prev => ({ ...prev, role: newRole }));
    if (newRole === 'admin') {
      setActiveTab('admin_dashboard');
    } else {
      setActiveTab('dashboard');
    }
  };

  // Wire Transfer Execution Handler
  const handleExecuteTransfer = async (payload: any) => {
    const newTx: Transaction = {
      id: 'tx_' + Date.now(),
      referenceId: 'TXN-' + Math.floor(10000000 + Math.random() * 90000000),
      userId: currentUser.id,
      userName: currentUser.fullName,
      accountNumber: payload.fromAccount,
      type: 'transfer',
      amount: payload.amount,
      recipientName: payload.recipientName,
      recipientAccount: payload.recipientAccount,
      recipientBank: payload.recipientBank,
      swiftCode: payload.swiftCode,
      description: payload.description || 'International Wire Transfer',
      status: 'success',
      cotCodeUsed: payload.cotCode || 'COT-CLEARED',
      taxCodeUsed: payload.taxCode || 'TAX-CLEARED',
      date: new Date().toISOString().split('T')[0],
      timestamp: new Date().toLocaleTimeString(),
    };

    // Update transactions & account balance
    setTransactions(prev => [newTx, ...prev]);
    setCurrentUser(prev => ({
      ...prev,
      accounts: prev.accounts.map(acc =>
        acc.accountNumber === payload.fromAccount
          ? { ...acc, balance: Math.max(0, acc.balance - payload.amount) }
          : acc
      ),
    }));

    // Add Notification
    setNotifications(prev => [
      {
        id: 'n_' + Date.now(),
        title: 'Wire Transfer Dispatched',
        message: `Successfully wired $${payload.amount.toLocaleString()} to ${payload.recipientName}.`,
        timestamp: 'Just now',
        read: false,
        type: 'success',
      },
      ...prev,
    ]);

    setShowTransferWizard(false);
  };

  // Cards Handler
  const handleToggleFreezeCard = (cardId: string) => {
    setCards(prev =>
      prev.map(c => (c.id === cardId ? { ...c, isFrozen: !c.isFrozen } : c))
    );
  };

  const handleCreateCard = (cardType: 'virtual' | 'physical', brand: 'visa' | 'mastercard') => {
    const newCard: VirtualCard = {
      id: 'card_' + Date.now(),
      cardNumber: '4921 ' + Math.floor(1000 + Math.random() * 9000) + ' ' + Math.floor(1000 + Math.random() * 9000) + ' ' + Math.floor(1000 + Math.random() * 9000),
      cardHolder: currentUser.fullName,
      expiry: '09/29',
      cvv: String(Math.floor(100 + Math.random() * 900)),
      type: cardType,
      brand: brand,
      status: 'active',
      spendingLimit: 25000,
      currentSpend: 0,
      isFrozen: false,
    };
    setCards(prev => [newCard, ...prev]);
  };

  // Loans Handler
  const handleApplyLoan = (planName: string, amount: number, durationMonths: number, purpose: string) => {
    const newLoan: LoanApplication = {
      id: 'loan_' + Date.now(),
      userId: currentUser.id,
      planName,
      amount,
      durationMonths,
      interestRate: 4.8,
      monthlyInstallment: Math.round((amount * 1.048) / durationMonths),
      status: 'approved',
      appliedDate: new Date().toISOString().split('T')[0],
      purpose,
    };
    setLoans(prev => [newLoan, ...prev]);
    // Credit loan amount to balance
    setCurrentUser(prev => ({
      ...prev,
      accounts: prev.accounts.map(a => (a.isPrimary ? { ...a, balance: a.balance + amount } : a)),
    }));
  };

  // Investments Handler
  const handleSubscribeDPS = (title: string, monthly: number, years: number) => {
    const newDps: DPSPlan = {
      id: 'dps_' + Date.now(),
      userId: currentUser.id,
      planTitle: title,
      monthlyDeposit: monthly,
      termYears: years,
      yieldPercent: 8.5,
      totalDeposited: monthly,
      expectedMaturityAmount: Math.round(monthly * 12 * years * 1.25),
      startDate: new Date().toISOString().split('T')[0],
      maturityDate: `${new Date().getFullYear() + years}-12-31`,
      status: 'active',
    };
    setDpsPlans(prev => [newDps, ...prev]);
  };

  const handleSubscribeFDR = (title: string, deposit: number, months: number) => {
    const newFdr: FDRPlan = {
      id: 'fdr_' + Date.now(),
      userId: currentUser.id,
      planTitle: title,
      depositAmount: deposit,
      durationMonths: months,
      interestRate: 9.2,
      maturedAmount: Math.round(deposit * (1 + 0.092 * (months / 12))),
      startDate: new Date().toISOString().split('T')[0],
      maturityDate: `${new Date().getFullYear() + 1}-12-31`,
      status: 'active',
    };
    setFdrPlans(prev => [newFdr, ...prev]);
  };

  // Crypto Handler
  const handleTradeCrypto = (symbol: string, type: 'buy' | 'sell', amountUsd: number) => {
    setCryptoHoldings(prev =>
      prev.map(item => {
        if (item.symbol === symbol) {
          const cryptoAmount = amountUsd / item.currentPrice;
          const newAmount = type === 'buy' ? item.amount + cryptoAmount : Math.max(0, item.amount - cryptoAmount);
          return {
            ...item,
            amount: newAmount,
            usdValue: newAmount * item.currentPrice,
          };
        }
        return item;
      })
    );
  };

  // Beneficiaries Handler
  const handleAddBeneficiary = (ben: Omit<Beneficiary, 'id' | 'userId'>) => {
    const newBen: Beneficiary = {
      ...ben,
      id: 'ben_' + Date.now(),
      userId: currentUser.id,
    };
    setBeneficiaries(prev => [...prev, newBen]);
  };

  const handleSelectBeneficiaryForTransfer = (ben: Beneficiary) => {
    setTransferTargetBeneficiary(ben);
    setShowTransferWizard(true);
  };

  // Support Handler
  const handleCreateTicket = (
    subject: string,
    category: string,
    priority: 'low' | 'medium' | 'high' | 'urgent',
    message: string
  ) => {
    const newTicket: SupportTicket = {
      id: 'TICK-' + Math.floor(1000 + Math.random() * 9000),
      userId: currentUser.id,
      subject,
      category,
      priority,
      status: 'open',
      createdAt: new Date().toISOString().split('T')[0],
      messages: [
        {
          sender: 'user',
          senderName: currentUser.fullName,
          message,
          timestamp: new Date().toLocaleTimeString(),
        },
      ],
    };
    setTickets(prev => [newTicket, ...prev]);
  };

  const handleReplyTicket = (ticketId: string, message: string) => {
    setTickets(prev =>
      prev.map(t =>
        t.id === ticketId
          ? {
              ...t,
              messages: [
                ...t.messages,
                {
                  sender: 'user',
                  senderName: currentUser.fullName,
                  message,
                  timestamp: new Date().toLocaleTimeString(),
                },
              ],
            }
          : t
      )
    );
  };

  // Admin User Creation & Balance Adjustment
  const handleCreateUserAdmin = (fullName: string, email: string, initialBalance: number, country: string) => {
    const newUserObj: UserProfile = {
      id: 'usr_' + Date.now(),
      fullName,
      email,
      phone: '+1 (555) ' + Math.floor(100 + Math.random() * 900) + '-' + Math.floor(1000 + Math.random() * 9000),
      role: 'customer',
      address: '100 Financial Way',
      country,
      kycStatus: 'verified',
      twoFactorEnabled: true,
      referralCode: 'REF-' + Math.floor(1000 + Math.random() * 9000),
      referralEarnings: 0,
      accounts: [
        {
          id: 'acc_' + Date.now(),
          accountNumber: '10098' + Math.floor(100000 + Math.random() * 900000),
          iban: 'US' + Math.floor(10 + Math.random() * 89) + 'CRD9981' + Math.floor(10000000 + Math.random() * 90000000),
          type: 'checking',
          currency: 'USD',
          balance: initialBalance,
          isPrimary: true,
        },
      ],
    };
    setUsersList(prev => [...prev, newUserObj]);
  };

  const handleAdjustBalanceAdmin = (userId: string, type: 'credit' | 'debit', amount: number, description: string) => {
    setUsersList(prev =>
      prev.map(u => {
        if (u.id === userId) {
          return {
            ...u,
            accounts: u.accounts.map(acc => ({
              ...acc,
              balance: type === 'credit' ? acc.balance + amount : Math.max(0, acc.balance - amount),
            })),
          };
        }
        return u;
      })
    );

    // If adjusting active customer
    if (userId === currentUser.id) {
      setCurrentUser(prev => ({
        ...prev,
        accounts: prev.accounts.map(acc => ({
          ...acc,
          balance: type === 'credit' ? acc.balance + amount : Math.max(0, acc.balance - amount),
        })),
      }));
    }
  };

  // Admin Transaction Governance
  const handleUpdateTxStatus = (txId: string, status: TransactionStatus) => {
    setTransactions(prev => prev.map(t => (t.id === txId ? { ...t, status } : t)));
  };

  const handleDeleteTx = (txId: string) => {
    setTransactions(prev => prev.filter(t => t.id !== txId));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      {/* Top Navigation */}
      <Navbar
        user={currentUser}
        unreadNotificationsCount={unreadNotificationsCount}
        notifications={notifications}
        onMarkRead={handleMarkNotificationsRead}
        onRoleSwitch={handleRoleSwitch}
        onOpenExportSql={() => setShowExportSqlModal(true)}
      />

      <div className="flex flex-1 pt-16">
        {/* Left Role-Based Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          role={currentUser.role}
        />

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">
          {activeTab === 'dashboard' && (
            <DashboardOverview
              user={currentUser}
              transactions={transactions}
              cards={cards}
              onOpenTransfer={() => setShowTransferWizard(true)}
              onSelectReceipt={tx => setSelectedReceiptTx(tx)}
            />
          )}

          {activeTab === 'transfers' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-xl font-extrabold text-white">Wire & Internal Funds Transfer</h1>
                  <p className="text-xs text-slate-400">Initiate global wire transfers with full COT & TAX compliance verification</p>
                </div>
                <button
                  onClick={() => setShowTransferWizard(true)}
                  className="bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-sky-500/20"
                >
                  Launch Transfer Wizard
                </button>
              </div>

              {/* Transactions Ledger */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Recent Wire Ledger</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                        <th className="pb-3 font-semibold">Ref ID</th>
                        <th className="pb-3 font-semibold">Payee</th>
                        <th className="pb-3 font-semibold">Amount</th>
                        <th className="pb-3 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-slate-300">
                      {transactions.map(tx => (
                        <tr key={tx.id} className="hover:bg-slate-800/40 transition">
                          <td className="py-3 font-mono text-sky-400 font-semibold">{tx.referenceId}</td>
                          <td className="py-3 font-medium text-white">{tx.recipientName || 'Self'}</td>
                          <td className="py-3 font-mono font-bold">${tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                          <td className="py-3 text-emerald-400 font-semibold uppercase">{tx.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'cards' && (
            <CardsModule
              cards={cards}
              onToggleFreeze={handleToggleFreezeCard}
              onCreateCard={handleCreateCard}
            />
          )}

          {activeTab === 'loans' && (
            <LoansModule loans={loans} onApplyLoan={handleApplyLoan} />
          )}

          {activeTab === 'investments' && (
            <InvestmentsModule
              dpsPlans={dpsPlans}
              fdrPlans={fdrPlans}
              onSubscribeDPS={handleSubscribeDPS}
              onSubscribeFDR={handleSubscribeFDR}
            />
          )}

          {activeTab === 'crypto' && (
            <CryptoModule holdings={cryptoHoldings} onTradeCrypto={handleTradeCrypto} />
          )}

          {activeTab === 'statements' && (
            <StatementsModule
              user={currentUser}
              transactions={transactions}
              onOpenReceipt={tx => setSelectedReceiptTx(tx)}
            />
          )}

          {activeTab === 'beneficiaries' && (
            <BeneficiariesModule
              beneficiaries={beneficiaries}
              onAddBeneficiary={handleAddBeneficiary}
              onSelectBeneficiaryForTransfer={handleSelectBeneficiaryForTransfer}
            />
          )}

          {activeTab === 'support' && (
            <SupportModule
              tickets={tickets}
              onCreateTicket={handleCreateTicket}
              onReplyTicket={handleReplyTicket}
            />
          )}

          {activeTab === 'kyc' && (
            <KycModule user={currentUser} onSubmitKyc={() => {}} />
          )}

          {activeTab === 'referral' && <ReferralModule user={currentUser} />}

          {/* ADMIN PANELS */}
          {activeTab === 'admin_dashboard' && (
            <AdminDashboard
              settings={siteSettings}
              onClearCache={() => {}}
            />
          )}

          {activeTab === 'admin_users' && (
            <UserManagement
              users={usersList}
              onCreateUser={handleCreateUserAdmin}
              onAdjustBalance={handleAdjustBalanceAdmin}
            />
          )}

          {activeTab === 'admin_transactions' && (
            <TransactionModifier
              transactions={transactions}
              onUpdateStatus={handleUpdateTxStatus}
              onDeleteTransaction={handleDeleteTx}
            />
          )}

          {activeTab === 'admin_billing_codes' && (
            <BillingCodesManager
              billingCodes={billingCodes}
              onUpdateCodes={updated => setBillingCodes(prev => ({ ...prev, ...updated }))}
            />
          )}

          {activeTab === 'admin_smtp' && (
            <SmtpAndTemplates
              settings={siteSettings}
              templates={initialEmailTemplates}
              onUpdateSettings={updated => setSiteSettings(prev => ({ ...prev, ...updated }))}
            />
          )}

          {activeTab === 'admin_cms' && (
            <CmsAndBranding
              settings={siteSettings}
              onUpdateSettings={updated => setSiteSettings(prev => ({ ...prev, ...updated }))}
            />
          )}
        </main>
      </div>

      {/* MODALS */}
      {showTransferWizard && (
        <TransferWizardModal
          user={currentUser}
          billingCodes={billingCodes}
          prefilledBeneficiary={transferTargetBeneficiary}
          onClose={() => {
            setShowTransferWizard(false);
            setTransferTargetBeneficiary(undefined);
          }}
          onExecute={handleExecuteTransfer}
        />
      )}

      {selectedReceiptTx && (
        <ReceiptModal
          transaction={selectedReceiptTx}
          user={currentUser}
          onClose={() => setSelectedReceiptTx(null)}
        />
      )}

      {showExportSqlModal && (
        <ExportSqlModal onClose={() => setShowExportSqlModal(false)} />
      )}
    </div>
  );
}
