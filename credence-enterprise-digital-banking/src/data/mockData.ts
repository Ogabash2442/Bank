import {
  UserProfile,
  Transaction,
  BillingCodes,
  VirtualCard,
  LoanApplication,
  DPSPlan,
  FDRPlan,
  CryptoHolding,
  Beneficiary,
  SupportTicket,
  KYCSubmission,
  SystemNotification,
  SiteSettings,
  EmailTemplate,
} from '../types';

export const initialUser: UserProfile = {
  id: 'usr_alex_01',
  fullName: 'Alexander Pierce',
  email: 'alexander.p@credence.com',
  phone: '+1 (555) 019-2834',
  role: 'customer',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  address: '742 Evergreen Terrace, Suite 400, New York, NY 10021',
  country: 'United States',
  kycVerified: true,
  twoFactorEnabled: true,
  joinedDate: '2024-01-15',
  referralCode: 'CRD-ALEX99',
  referralEarnings: 1250.00,
  accounts: [
    {
      id: 'acc_chk_01',
      accountNumber: '2049817731',
      iban: 'US89CRD2049817731902',
      swiftCode: 'CRDUS33XXX',
      type: 'checking',
      currency: 'USD',
      balance: 284920.50,
      isPrimary: true,
    },
    {
      id: 'acc_sav_01',
      accountNumber: '9041128374',
      iban: 'US89CRD9041128374903',
      swiftCode: 'CRDUS33XXX',
      type: 'savings',
      currency: 'USD',
      balance: 1250000.00,
      isPrimary: false,
    },
    {
      id: 'acc_cry_01',
      accountNumber: 'CRY-WALLET-901',
      iban: 'US89CRDCRYWALLET901',
      swiftCode: 'CRDUS33XXX',
      type: 'crypto',
      currency: 'USD',
      balance: 64800.00,
      isPrimary: false,
    },
  ],
};

export const initialUsersList: UserProfile[] = [
  initialUser,
  {
    id: 'usr_sarah_02',
    fullName: 'Sarah Jenkins',
    email: 'sarah.j@enterprise.com',
    phone: '+1 (555) 302-9911',
    role: 'customer',
    address: '100 Wall St, New York, NY',
    country: 'United States',
    kycVerified: true,
    twoFactorEnabled: true,
    joinedDate: '2024-02-01',
    referralCode: 'CRD-SARAH88',
    referralEarnings: 450.00,
    accounts: [
      {
        id: 'acc_chk_02',
        accountNumber: '8820192301',
        iban: 'US89CRD8820192301901',
        swiftCode: 'CRDUS33XXX',
        type: 'checking',
        currency: 'USD',
        balance: 154000.00,
        isPrimary: true,
      },
    ],
  },
];

export const initialBillingCodes: BillingCodes = {
  userId: 'usr_alex_01',
  userName: 'Alexander Pierce',
  accountNumber: '2049817731',
  cotCode: 'COT-88492',
  taxCode: 'TAX-33104',
  imfCode: 'IMF-90215',
  securityPin: '123456',
  isCotRequired: true,
  isTaxRequired: true,
  isImfRequired: true,
  isPinRequired: true,
  bypassAll: false,
};

export const initialTransactions: Transaction[] = [
  {
    id: 'tx_001',
    referenceId: 'TXN-88192049',
    userId: 'usr_alex_01',
    userName: 'Alexander Pierce',
    userEmail: 'alexander.p@credence.com',
    accountNumber: '2049817731',
    type: 'deposit',
    amount: 50000.00,
    currency: 'USD',
    description: 'Institutional Treasury Deposit',
    status: 'success',
    date: '2026-07-22 14:30',
    timestamp: Date.now() - 5 * 86400000,
    ipAddress: '192.168.1.104',
  },
  {
    id: 'tx_002',
    referenceId: 'TXN-99401823',
    userId: 'usr_alex_01',
    userName: 'Alexander Pierce',
    userEmail: 'alexander.p@credence.com',
    accountNumber: '2049817731',
    type: 'wire',
    wireType: 'international',
    amount: 12450.00,
    currency: 'USD',
    recipientName: 'Geneva Private Wealth AG',
    recipientAccount: 'CH9300240240123456789',
    recipientBank: 'Credit Suisse Private Banking',
    swiftCode: 'CRESCHZZ80A',
    description: 'International Wire Transfer with COT/TAX verification',
    status: 'success',
    date: '2026-07-25 09:15',
    timestamp: Date.now() - 2 * 86400000,
    cotCodeUsed: 'COT-88492',
    taxCodeUsed: 'TAX-33104',
    imfCodeUsed: 'IMF-90215',
    pinUsed: '123456',
    ipAddress: '192.168.1.104',
  },
  {
    id: 'tx_003',
    referenceId: 'TXN-33109482',
    userId: 'usr_alex_01',
    userName: 'Alexander Pierce',
    userEmail: 'alexander.p@credence.com',
    accountNumber: '2049817731',
    type: 'telex',
    wireType: 'telex',
    amount: 85000.00,
    currency: 'USD',
    recipientName: 'London Real Estate Corp',
    recipientAccount: 'GB29NWBK60161331928811',
    recipientBank: 'Barclays Private Bank',
    swiftCode: 'BARCGB22XXX',
    description: 'Telex High-Speed Cross-Border Wire',
    status: 'under_review',
    date: '2026-07-27 02:20',
    timestamp: Date.now() - 7200000,
    cotCodeUsed: 'COT-88492',
    taxCodeUsed: 'TAX-33104',
    ipAddress: '192.168.1.104',
  },
  {
    id: 'tx_004',
    referenceId: 'TXN-10293847',
    userId: 'usr_alex_01',
    userName: 'Alexander Pierce',
    userEmail: 'alexander.p@credence.com',
    accountNumber: '2049817731',
    type: 'self_transfer',
    wireType: 'self',
    amount: 15000.00,
    currency: 'USD',
    recipientName: 'High-Yield Savings Vault',
    recipientAccount: '9041128374',
    description: 'Internal Balance Allocation',
    status: 'success',
    date: '2026-07-26 18:40',
    timestamp: Date.now() - 36000000,
    ipAddress: '192.168.1.104',
  },
];

export const initialCards: VirtualCard[] = [
  {
    id: 'crd_01',
    userId: 'usr_alex_01',
    cardHolderName: 'ALEXANDER PIERCE',
    cardNumber: '4921 •••• •••• 8812',
    expiryDate: '08/29',
    cvv: '842',
    cardType: 'visa',
    variant: 'virtual',
    status: 'active',
    spendingLimit: 25000.00,
    currentSpent: 3410.50,
    currency: 'USD',
    designColor: 'from-blue-700 via-indigo-800 to-slate-900',
  },
  {
    id: 'crd_02',
    userId: 'usr_alex_01',
    cardHolderName: 'ALEXANDER PIERCE',
    cardNumber: '5412 •••• •••• 9921',
    expiryDate: '11/28',
    cvv: '194',
    cardType: 'mastercard',
    variant: 'physical',
    status: 'active',
    spendingLimit: 50000.00,
    currentSpent: 12890.00,
    currency: 'USD',
    designColor: 'from-amber-600 via-emerald-800 to-slate-950',
  },
];

export const initialLoans: LoanApplication[] = [
  {
    id: 'loan_01',
    userId: 'usr_alex_01',
    userName: 'Alexander Pierce',
    planName: 'Commercial Real Estate Mortgage',
    amount: 450000.00,
    interestRate: 4.5,
    durationMonths: 240,
    monthlyInstallment: 2846.50,
    totalRepayment: 683160.00,
    status: 'approved',
    appliedDate: '2024-03-10',
    purpose: 'Acquisition of Manhattan Tech Office Premises',
    collateralDescription: 'Deed of Commercial Trust - 120 Broadway NY',
  },
];

export const initialDPS: DPSPlan[] = [
  {
    id: 'dps_01',
    userId: 'usr_alex_01',
    planTitle: 'Executive Wealth Builder Scheme',
    monthlyDeposit: 2500.00,
    yieldPercent: 8.5,
    termYears: 5,
    totalInvested: 60000.00,
    expectedMaturityAmount: 184500.00,
    startDate: '2024-02-01',
    maturityDate: '2029-02-01',
    status: 'active',
  },
];

export const initialFDR: FDRPlan[] = [
  {
    id: 'fdr_01',
    userId: 'usr_alex_01',
    planTitle: 'High-Yield Fixed Growth Certificate',
    depositAmount: 200000.00,
    interestRate: 9.2,
    durationMonths: 24,
    maturedAmount: 236800.00,
    startDate: '2025-01-10',
    maturityDate: '2027-01-10',
    status: 'active',
  },
];

export const initialCrypto: CryptoHolding[] = [
  {
    id: 'cry_btc',
    symbol: 'BTC',
    name: 'Bitcoin',
    amount: 0.85,
    usdValue: 58650.00,
    buyPrice: 52000.00,
    currentPrice: 69000.00,
    change24h: 3.42,
    walletAddress: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
  },
  {
    id: 'cry_eth',
    symbol: 'ETH',
    name: 'Ethereum',
    amount: 4.20,
    usdValue: 14700.00,
    buyPrice: 2800.00,
    currentPrice: 3500.00,
    change24h: 1.85,
    walletAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
  },
  {
    id: 'cry_usdt',
    symbol: 'USDT',
    name: 'Tether USD',
    amount: 12500.00,
    usdValue: 12500.00,
    buyPrice: 1.00,
    currentPrice: 1.00,
    change24h: 0.01,
    walletAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
  },
];

export const initialBeneficiaries: Beneficiary[] = [
  {
    id: 'ben_01',
    userId: 'usr_alex_01',
    name: 'Geneva Private Wealth AG',
    accountNumber: 'CH9300240240123456789',
    bankName: 'Credit Suisse Private Banking',
    swiftCode: 'CRESCHZZ80A',
    routingNumber: '99018241',
    email: 'transfers@genevawealth.ch',
    country: 'Switzerland',
    transferType: 'international',
  },
  {
    id: 'ben_02',
    userId: 'usr_alex_01',
    name: 'London Real Estate Corp',
    accountNumber: 'GB29NWBK60161331928811',
    bankName: 'Barclays Bank UK',
    swiftCode: 'BARCGB22XXX',
    routingNumber: '200000',
    email: 'finance@londonrealestate.co.uk',
    country: 'United Kingdom',
    transferType: 'wire',
  },
];

export const initialTickets: SupportTicket[] = [
  {
    id: 'tkt_001',
    userId: 'usr_alex_01',
    userName: 'Alexander Pierce',
    subject: 'SWIFT Wire Processing Status & COT Verification',
    category: 'Wire Transfers',
    priority: 'high',
    status: 'answered',
    createdAt: '2026-07-26 10:00',
    messages: [
      {
        sender: 'user',
        senderName: 'Alexander Pierce',
        message: 'Hello, I performed a Telex SWIFT transfer of $85,000 to London Real Estate. Please confirm if my COT and TAX codes were validated.',
        timestamp: '2026-07-26 10:00',
      },
      {
        sender: 'support',
        senderName: 'Compliance Officer Davis',
        message: 'Hello Mr. Pierce. Your COT (COT-88492) and TAX clearance codes have been validated by our clearing engine. The wire is undergoing final interbank audit and will be released shortly.',
        timestamp: '2026-07-26 11:15',
      },
    ],
  },
];

export const initialNotifications: SystemNotification[] = [
  {
    id: 'notif_01',
    userId: 'usr_alex_01',
    title: 'Wire Transfer Executed',
    message: 'Wire transfer of $12,450.00 to Geneva Private Wealth AG completed via SWIFT.',
    type: 'success',
    isRead: false,
    timestamp: '2 hours ago',
    amount: 12450.00,
  },
  {
    id: 'notif_02',
    userId: 'usr_alex_01',
    title: 'Security Alert: Login from NYC',
    message: 'Successful login detected from Chrome on macOS (IP: 192.168.1.104).',
    type: 'info',
    isRead: true,
    timestamp: '1 day ago',
  },
  {
    id: 'notif_03',
    userId: 'usr_alex_01',
    title: 'DPS Interest Yield Credited',
    message: 'Monthly interest dividend of $425.00 credited to checking account.',
    type: 'success',
    isRead: true,
    timestamp: '3 days ago',
    amount: 425.00,
  },
];

export const initialSiteSettings: SiteSettings = {
  siteName: 'Credence Enterprise Bank',
  siteTagline: 'Institutional Grade Digital Banking & Multi-Currency Transfers',
  primaryColor: '#0f172a',
  currencySymbol: '$',
  currencyCode: 'USD',
  enableCotCode: true,
  enableTaxCode: true,
  enableImfCode: true,
  enablePinCheck: true,
  defaultCotCode: 'COT-88492',
  defaultTaxCode: 'TAX-33104',
  defaultImfCode: 'IMF-90215',
  defaultSecurityPin: '123456',
  maintenanceMode: false,
  allowRegistration: true,
  smtpHost: 'smtp.credencebank.com',
  smtpPort: 587,
  smtpUser: 'notifications@credencebank.com',
  smtpSenderName: 'Credence Security Alerts',
};

export const initialEmailTemplates: EmailTemplate[] = [
  {
    id: 'tpl_debit',
    slug: 'debit_alert',
    name: 'Debit Notification Alert',
    subject: 'Debit Alert: {{currency}}{{amount}} from Account {{account_number}}',
    bodyHtml: `<div style="font-family: sans-serif; padding: 20px; color: #1e293b; background: #f8fafc;">
  <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 8px; border: 1px solid #e2e8f0; padding: 30px;">
    <h2 style="color: #0f172a; margin-top: 0;">Credence Enterprise Bank</h2>
    <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
    <p>Dear <strong>{{user_name}}</strong>,</p>
    <p>This is an automated security notification confirming a debit transaction on your account.</p>
    <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
      <tr style="background: #f1f5f9;"><td style="padding: 10px; font-weight: bold;">Amount:</td><td style="padding: 10px; font-weight: bold; color: #dc2626;">- {{currency}}{{amount}}</td></tr>
      <tr><td style="padding: 10px;">Account Number:</td><td style="padding: 10px;">{{account_number}}</td></tr>
      <tr style="background: #f1f5f9;"><td style="padding: 10px;">Transaction Type:</td><td style="padding: 10px;">{{transfer_type}}</td></tr>
      <tr><td style="padding: 10px;">Reference ID:</td><td style="padding: 10px;">{{reference_id}}</td></tr>
      <tr style="background: #f1f5f9;"><td style="padding: 10px;">Available Balance:</td><td style="padding: 10px; font-weight: bold;">{{currency}}{{balance}}</td></tr>
      <tr><td style="padding: 10px;">IP Location:</td><td style="padding: 10px;">{{ip_address}}</td></tr>
    </table>
    <p style="font-size: 13px; color: #64748b;">If you did not authorize this transaction, please contact our 24/7 Security Desk immediately.</p>
  </div>
</div>`,
    availableVariables: ['{{user_name}}', '{{amount}}', '{{currency}}', '{{account_number}}', '{{reference_id}}', '{{balance}}', '{{transfer_type}}', '{{ip_address}}'],
  },
  {
    id: 'tpl_otp',
    slug: 'otp_verification',
    name: 'OTP & COT Verification Code',
    subject: 'Security Code: {{otp_code}} - Credence Transfer Authorization',
    bodyHtml: `<div style="font-family: sans-serif; padding: 20px; color: #1e293b; background: #0f172a;">
  <div style="max-width: 500px; margin: 0 auto; background: #1e293b; border-radius: 12px; border: 1px solid #334155; padding: 30px; color: #f8fafc;">
    <h3 style="color: #38bdf8;">Credence Transfer Authorization</h3>
    <p>Use the following secure authorization token to complete your transfer:</p>
    <div style="font-size: 32px; font-weight: bold; letter-spacing: 6px; text-align: center; color: #38bdf8; background: #0f172a; padding: 16px; border-radius: 8px; margin: 20px 0;">
      {{otp_code}}
    </div>
    <p style="font-size: 12px; color: #94a3b8;">This code expires in 10 minutes. Do not share your COT or PIN with anyone.</p>
  </div>
</div>`,
    availableVariables: ['{{user_name}}', '{{otp_code}}', '{{account_number}}', '{{amount}}'],
  },
];
