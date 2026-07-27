export type UserRole = 'customer' | 'admin' | 'staff';

export type AccountType = 'checking' | 'savings' | 'investment' | 'crypto';

export interface BankAccount {
  id: string;
  accountNumber: string;
  iban: string;
  swiftCode: string;
  type: AccountType;
  currency: string;
  balance: number;
  isPrimary?: boolean;
}

export type TransactionType = 'deposit' | 'withdrawal' | 'transfer' | 'wire' | 'telex' | 'self_transfer' | 'card_payment' | 'loan_repayment' | 'dps_deposit' | 'crypto_buy' | 'crypto_sell';

export type TransactionStatus = 'success' | 'pending' | 'under_review' | 'on_hold' | 'fraud' | 'failed';

export interface Transaction {
  id: string;
  referenceId: string;
  userId: string;
  userName: string;
  userEmail: string;
  accountNumber: string;
  type: TransactionType;
  amount: number;
  currency: string;
  recipientName?: string;
  recipientAccount?: string;
  recipientBank?: string;
  swiftCode?: string;
  wireType?: 'local' | 'domestic' | 'wire' | 'telex' | 'international' | 'self';
  description: string;
  status: TransactionStatus;
  date: string;
  timestamp: number;
  cotCodeUsed?: string;
  taxCodeUsed?: string;
  imfCodeUsed?: string;
  pinUsed?: string;
  ipAddress?: string;
}

export interface BillingCodes {
  userId: string;
  userName: string;
  accountNumber: string;
  cotCode: string;       // Cost of Transfer
  taxCode: string;       // Tax Clearance Code
  imfCode: string;       // International Monetary Fund Code
  securityPin: string;   // 6-digit PIN
  isCotRequired: boolean;
  isTaxRequired: boolean;
  isImfRequired: boolean;
  isPinRequired: boolean;
  bypassAll: boolean;
}

export interface VirtualCard {
  id: string;
  userId: string;
  cardHolderName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardType: 'visa' | 'mastercard' | 'american_express';
  variant: 'virtual' | 'physical';
  status: 'active' | 'frozen' | 'cancelled';
  spendingLimit: number;
  currentSpent: number;
  currency: string;
  designColor: string;
}

export interface LoanApplication {
  id: string;
  userId: string;
  userName: string;
  planName: string;
  amount: number;
  interestRate: number; // percentage
  durationMonths: number;
  monthlyInstallment: number;
  totalRepayment: number;
  status: 'pending' | 'approved' | 'rejected' | 'disbursed' | 'closed';
  appliedDate: string;
  purpose: string;
  collateralDescription?: string;
}

export interface DPSPlan {
  id: string;
  userId: string;
  planTitle: string;
  monthlyDeposit: number;
  yieldPercent: number;
  termYears: number;
  totalInvested: number;
  expectedMaturityAmount: number;
  startDate: string;
  maturityDate: string;
  status: 'active' | 'matured' | 'cancelled';
}

export interface FDRPlan {
  id: string;
  userId: string;
  planTitle: string;
  depositAmount: number;
  interestRate: number;
  durationMonths: number;
  maturedAmount: number;
  startDate: string;
  maturityDate: string;
  status: 'active' | 'matured' | 'closed';
}

export interface CryptoHolding {
  id: string;
  symbol: 'BTC' | 'ETH' | 'LTC' | 'USDT' | 'XRP';
  name: string;
  amount: number;
  usdValue: number;
  buyPrice: number;
  currentPrice: number;
  change24h: number;
  walletAddress: string;
}

export interface Beneficiary {
  id: string;
  userId: string;
  name: string;
  accountNumber: string;
  bankName: string;
  swiftCode: string;
  routingNumber?: string;
  email?: string;
  country: string;
  transferType: 'domestic' | 'international' | 'wire';
}

export interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  subject: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'answered' | 'customer_reply' | 'closed';
  createdAt: string;
  messages: {
    sender: 'user' | 'support' | 'admin';
    senderName: string;
    message: string;
    timestamp: string;
  }[];
}

export interface KYCSubmission {
  id: string;
  userId: string;
  userName: string;
  idType: 'passport' | 'national_id' | 'drivers_license';
  idNumber: string;
  documentFrontUrl?: string;
  documentBackUrl?: string;
  proofOfAddressUrl?: string;
  status: 'pending' | 'verified' | 'rejected';
  submittedAt: string;
  reviewedAt?: string;
  notes?: string;
}

export interface SystemNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'alert' | 'transaction';
  isRead: boolean;
  timestamp: string;
  amount?: number;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  avatarUrl?: string;
  accounts: BankAccount[];
  address: string;
  country: string;
  kycVerified: boolean;
  twoFactorEnabled: boolean;
  joinedDate: string;
  referralCode: string;
  referredBy?: string;
  referralEarnings: number;
  isSuspended?: boolean;
}

export interface SiteSettings {
  siteName: string;
  siteTagline: string;
  primaryColor: string;
  currencySymbol: string;
  currencyCode: string;
  logoUrl?: string;
  faviconUrl?: string;
  enableCotCode: boolean;
  enableTaxCode: boolean;
  enableImfCode: boolean;
  enablePinCheck: boolean;
  defaultCotCode: string;
  defaultTaxCode: string;
  defaultImfCode: string;
  defaultSecurityPin: string;
  maintenanceMode: boolean;
  allowRegistration: boolean;
  smtpHost: string;
  smtpPort: number;
  smtpUser: string;
  smtpSenderName: string;
  stripePublicKey?: string;
  flutterwavePublicKey?: string;
  googleAnalyticsId?: string;
}

export interface EmailTemplate {
  id: string;
  slug: string;
  name: string;
  subject: string;
  bodyHtml: string;
  availableVariables: string[];
}
