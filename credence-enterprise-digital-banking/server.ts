import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import {
  initialUser,
  initialBillingCodes,
  initialTransactions,
  initialCards,
  initialLoans,
  initialDPS,
  initialFDR,
  initialCrypto,
  initialBeneficiaries,
  initialTickets,
  initialNotifications,
  initialSiteSettings,
  initialEmailTemplates,
} from './src/data/mockData';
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
} from './src/types';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory persistent state store
  let currentUser: UserProfile = JSON.parse(JSON.stringify(initialUser));
  let billingCodesMap: Record<string, BillingCodes> = {
    [initialUser.id]: JSON.parse(JSON.stringify(initialBillingCodes)),
  };
  let transactionsList: Transaction[] = JSON.parse(JSON.stringify(initialTransactions));
  let cardsList: VirtualCard[] = JSON.parse(JSON.stringify(initialCards));
  let loansList: LoanApplication[] = JSON.parse(JSON.stringify(initialLoans));
  let dpsList: DPSPlan[] = JSON.parse(JSON.stringify(initialDPS));
  let fdrList: FDRPlan[] = JSON.parse(JSON.stringify(initialFDR));
  let cryptoList: CryptoHolding[] = JSON.parse(JSON.stringify(initialCrypto));
  let beneficiariesList: Beneficiary[] = JSON.parse(JSON.stringify(initialBeneficiaries));
  let ticketsList: SupportTicket[] = JSON.parse(JSON.stringify(initialTickets));
  let notificationsList: SystemNotification[] = JSON.parse(JSON.stringify(initialNotifications));
  let siteSettings: SiteSettings = JSON.parse(JSON.stringify(initialSiteSettings));
  let emailTemplatesList: EmailTemplate[] = JSON.parse(JSON.stringify(initialEmailTemplates));
  let kycSubmissionsList: KYCSubmission[] = [
    {
      id: 'kyc_01',
      userId: 'usr_alex_01',
      userName: 'Alexander Pierce',
      idType: 'passport',
      idNumber: 'US-PASS-998124',
      documentFrontUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=400',
      status: 'verified',
      submittedAt: '2026-01-15 10:00',
      notes: 'Identity confirmed via Government Passport Registry',
    },
  ];

  // System audit log
  let systemLogs: { id: string; event: string; user: string; timestamp: string; ip: string }[] = [
    {
      id: 'log_01',
      event: 'SYSTEM_BOOT',
      user: 'SYSTEM',
      timestamp: new Date().toISOString(),
      ip: '127.0.0.1',
    },
    {
      id: 'log_02',
      event: 'USER_LOGIN_SUCCESS',
      user: 'Alexander Pierce',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      ip: '192.168.1.104',
    },
  ];

  // -----------------------------------------------------------------
  // API ROUTES
  // -----------------------------------------------------------------

  // Health check
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Current user & accounts
  app.get('/api/user', (req: Request, res: Response) => {
    res.json({
      user: currentUser,
      billingCodes: billingCodesMap[currentUser.id] || initialBillingCodes,
      settings: siteSettings,
    });
  });

  // Get Billing Codes for active user
  app.get('/api/billing-codes', (req: Request, res: Response) => {
    const codes = billingCodesMap[currentUser.id] || {
      userId: currentUser.id,
      userName: currentUser.fullName,
      accountNumber: currentUser.accounts[0]?.accountNumber || '2049817731',
      cotCode: siteSettings.defaultCotCode,
      taxCode: siteSettings.defaultTaxCode,
      imfCode: siteSettings.defaultImfCode,
      securityPin: siteSettings.defaultSecurityPin,
      isCotRequired: siteSettings.enableCotCode,
      isTaxRequired: siteSettings.enableTaxCode,
      isImfRequired: siteSettings.enableImfCode,
      isPinRequired: siteSettings.enablePinCheck,
      bypassAll: false,
    };
    res.json(codes);
  });

  // Verify Billing Codes step-by-step
  app.post('/api/billing-codes/verify', (req: Request, res: Response) => {
    const { cotCode, taxCode, imfCode, securityPin } = req.body;
    const userCodes = billingCodesMap[currentUser.id] || initialBillingCodes;

    if (userCodes.bypassAll) {
      return res.json({ success: true, message: 'Billing codes bypassed by administrator.' });
    }

    if (userCodes.isCotRequired && cotCode && cotCode !== userCodes.cotCode) {
      return res.status(400).json({ success: false, field: 'cotCode', message: 'Invalid COT (Cost of Transfer) Code. Please verify with bank admin.' });
    }

    if (userCodes.isTaxRequired && taxCode && taxCode !== userCodes.taxCode) {
      return res.status(400).json({ success: false, field: 'taxCode', message: 'Invalid TAX Clearance Code. Payment suspended by tax authority.' });
    }

    if (userCodes.isImfRequired && imfCode && imfCode !== userCodes.imfCode) {
      return res.status(400).json({ success: false, field: 'imfCode', message: 'Invalid IMF Code. International Monetary Fund authorization failed.' });
    }

    if (userCodes.isPinRequired && securityPin && securityPin !== userCodes.securityPin) {
      return res.status(400).json({ success: false, field: 'securityPin', message: 'Invalid 6-Digit Transfer Security PIN.' });
    }

    res.json({ success: true, message: 'All authorization codes successfully verified.' });
  });

  // Execute Transfer
  app.post('/api/transfers/execute', (req: Request, res: Response) => {
    const {
      amount,
      wireType,
      recipientName,
      recipientAccount,
      recipientBank,
      swiftCode,
      description,
      cotCode,
      taxCode,
      imfCode,
      pin,
      fromAccount,
    } = req.body;

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      return res.status(400).json({ error: 'Invalid transfer amount' });
    }

    // Deduct from user account
    const acc = currentUser.accounts.find(a => a.accountNumber === fromAccount) || currentUser.accounts[0];
    if (acc.balance < numAmount) {
      return res.status(400).json({ error: 'Insufficient funds available in selected account.' });
    }

    acc.balance -= numAmount;

    // Create transaction record
    const refId = 'TXN-' + Math.floor(10000000 + Math.random() * 90000000);
    const newTx: Transaction = {
      id: 'tx_' + Date.now(),
      referenceId: refId,
      userId: currentUser.id,
      userName: currentUser.fullName,
      userEmail: currentUser.email,
      accountNumber: acc.accountNumber,
      type: wireType === 'self' ? 'self_transfer' : wireType === 'telex' ? 'telex' : 'wire',
      wireType: wireType || 'wire',
      amount: numAmount,
      currency: 'USD',
      recipientName: recipientName || 'Recipient',
      recipientAccount: recipientAccount || 'N/A',
      recipientBank: recipientBank || 'N/A',
      swiftCode: swiftCode || 'CRDUS33XXX',
      description: description || `Transfer to ${recipientName}`,
      status: wireType === 'telex' || numAmount > 50000 ? 'under_review' : 'success',
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      timestamp: Date.now(),
      cotCodeUsed: cotCode,
      taxCodeUsed: taxCode,
      imfCodeUsed: imfCode,
      pinUsed: pin,
      ipAddress: req.ip || '192.168.1.104',
    };

    transactionsList.unshift(newTx);

    // Create notification
    const newNotif: SystemNotification = {
      id: 'notif_' + Date.now(),
      userId: currentUser.id,
      title: `${wireType.toUpperCase()} Transfer Dispatched`,
      message: `Your transfer of $${numAmount.toLocaleString()} to ${recipientName || 'recipient'} has been processed. Ref: ${refId}`,
      type: 'transaction',
      isRead: false,
      timestamp: 'Just now',
      amount: numAmount,
    };
    notificationsList.unshift(newNotif);

    systemLogs.unshift({
      id: 'log_' + Date.now(),
      event: 'TRANSFER_EXECUTED',
      user: currentUser.fullName,
      timestamp: new Date().toISOString(),
      ip: req.ip || '192.168.1.104',
    });

    res.json({
      success: true,
      transaction: newTx,
      updatedBalance: acc.balance,
      message: newTx.status === 'under_review' 
        ? 'Transfer completed and pending final institutional clearance.'
        : 'Transfer executed successfully! Receipt generated.',
    });
  });

  // Get All Transactions
  app.get('/api/transactions', (req: Request, res: Response) => {
    res.json(transactionsList);
  });

  // Get Cards
  app.get('/api/cards', (req: Request, res: Response) => {
    res.json(cardsList);
  });

  // Freeze/Unfreeze card
  app.post('/api/cards/toggle-status', (req: Request, res: Response) => {
    const { cardId } = req.body;
    const card = cardsList.find(c => c.id === cardId);
    if (card) {
      card.status = card.status === 'frozen' ? 'active' : 'frozen';
      return res.json({ success: true, card });
    }
    res.status(404).json({ error: 'Card not found' });
  });

  // Issue new Virtual Card
  app.post('/api/cards/issue', (req: Request, res: Response) => {
    const { variant, cardType, spendingLimit, cardHolderName } = req.body;
    const newCard: VirtualCard = {
      id: 'crd_' + Date.now(),
      userId: currentUser.id,
      cardHolderName: (cardHolderName || currentUser.fullName).toUpperCase(),
      cardNumber: `${cardType === 'visa' ? '4921' : '5412'} ${Math.floor(1000 + Math.random()*9000)} ${Math.floor(1000 + Math.random()*9000)} ${Math.floor(1000 + Math.random()*9000)}`,
      expiryDate: '08/29',
      cvv: String(Math.floor(100 + Math.random() * 899)),
      cardType: cardType || 'visa',
      variant: variant || 'virtual',
      status: 'active',
      spendingLimit: parseFloat(spendingLimit) || 10000,
      currentSpent: 0,
      currency: 'USD',
      designColor: variant === 'physical' ? 'from-amber-600 via-yellow-700 to-slate-950' : 'from-indigo-600 via-purple-700 to-slate-900',
    };

    cardsList.push(newCard);
    res.json({ success: true, card: newCard });
  });

  // Loans API
  app.get('/api/loans', (req: Request, res: Response) => {
    res.json(loansList);
  });

  app.post('/api/loans/apply', (req: Request, res: Response) => {
    const { planName, amount, durationMonths, purpose, collateralDescription } = req.body;
    const loanAmt = parseFloat(amount);
    const rate = 5.2; // 5.2% interest
    const monthlyRate = rate / 100 / 12;
    const installment = (loanAmt * monthlyRate * Math.pow(1 + monthlyRate, durationMonths)) / (Math.pow(1 + monthlyRate, durationMonths) - 1);
    const totalRepay = installment * durationMonths;

    const newLoan: LoanApplication = {
      id: 'loan_' + Date.now(),
      userId: currentUser.id,
      userName: currentUser.fullName,
      planName: planName || 'Personal Financial Expansion Loan',
      amount: loanAmt,
      interestRate: rate,
      durationMonths: parseInt(durationMonths) || 24,
      monthlyInstallment: Math.round(installment * 100) / 100,
      totalRepayment: Math.round(totalRepay * 100) / 100,
      status: 'pending',
      appliedDate: new Date().toISOString().substring(0, 10),
      purpose: purpose || 'General Investment',
      collateralDescription,
    };

    loansList.unshift(newLoan);
    res.json({ success: true, loan: newLoan });
  });

  // DPS & FDR
  app.get('/api/investments', (req: Request, res: Response) => {
    res.json({ dps: dpsList, fdr: fdrList });
  });

  app.post('/api/investments/dps/subscribe', (req: Request, res: Response) => {
    const { planTitle, monthlyDeposit, termYears } = req.body;
    const dep = parseFloat(monthlyDeposit);
    const years = parseInt(termYears);
    const totalInvested = dep * 12 * years;
    const expected = totalInvested * 1.35; // 35% cumulative yield

    const newDPS: DPSPlan = {
      id: 'dps_' + Date.now(),
      userId: currentUser.id,
      planTitle: planTitle || 'Executive Pension Scheme',
      monthlyDeposit: dep,
      yieldPercent: 8.5,
      termYears: years,
      totalInvested: dep,
      expectedMaturityAmount: Math.round(expected),
      startDate: new Date().toISOString().substring(0, 10),
      maturityDate: new Date(Date.now() + years * 365 * 86400000).toISOString().substring(0, 10),
      status: 'active',
    };

    dpsList.unshift(newDPS);
    res.json({ success: true, dps: newDPS });
  });

  app.post('/api/investments/fdr/subscribe', (req: Request, res: Response) => {
    const { planTitle, depositAmount, durationMonths } = req.body;
    const dep = parseFloat(depositAmount);
    const months = parseInt(durationMonths);
    const rate = 9.2;
    const matured = dep + (dep * (rate / 100) * (months / 12));

    const newFDR: FDRPlan = {
      id: 'fdr_' + Date.now(),
      userId: currentUser.id,
      planTitle: planTitle || 'High Yield Fixed Growth',
      depositAmount: dep,
      interestRate: rate,
      durationMonths: months,
      maturedAmount: Math.round(matured),
      startDate: new Date().toISOString().substring(0, 10),
      maturityDate: new Date(Date.now() + months * 30 * 86400000).toISOString().substring(0, 10),
      status: 'active',
    };

    fdrList.unshift(newFDR);
    res.json({ success: true, fdr: newFDR });
  });

  // Crypto API
  app.get('/api/crypto', (req: Request, res: Response) => {
    res.json(cryptoList);
  });

  app.post('/api/crypto/trade', (req: Request, res: Response) => {
    const { symbol, type, amountUsd } = req.body;
    const numUsd = parseFloat(amountUsd);
    const asset = cryptoList.find(c => c.symbol === symbol);

    if (asset) {
      const cryptoAmount = numUsd / asset.currentPrice;
      if (type === 'buy') {
        asset.amount += cryptoAmount;
        asset.usdValue += numUsd;
      } else if (type === 'sell' && asset.amount >= cryptoAmount) {
        asset.amount -= cryptoAmount;
        asset.usdValue -= numUsd;
      }
      return res.json({ success: true, crypto: asset });
    }
    res.status(400).json({ error: 'Crypto asset not supported' });
  });

  // Support Tickets API
  app.get('/api/tickets', (req: Request, res: Response) => {
    res.json(ticketsList);
  });

  app.post('/api/tickets/create', (req: Request, res: Response) => {
    const { subject, category, priority, message } = req.body;
    const newTicket: SupportTicket = {
      id: 'tkt_' + Date.now(),
      userId: currentUser.id,
      userName: currentUser.fullName,
      subject,
      category,
      priority,
      status: 'open',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      messages: [
        {
          sender: 'user',
          senderName: currentUser.fullName,
          message,
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        },
      ],
    };

    ticketsList.unshift(newTicket);
    res.json({ success: true, ticket: newTicket });
  });

  app.post('/api/tickets/reply', (req: Request, res: Response) => {
    const { ticketId, message, senderType } = req.body;
    const ticket = ticketsList.find(t => t.id === ticketId);
    if (ticket) {
      ticket.messages.push({
        sender: senderType || 'user',
        senderName: senderType === 'admin' ? 'Chief Compliance Officer' : currentUser.fullName,
        message,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      });
      ticket.status = senderType === 'admin' ? 'answered' : 'customer_reply';
      return res.json({ success: true, ticket });
    }
    res.status(404).json({ error: 'Ticket not found' });
  });

  // KYC API
  app.post('/api/kyc/submit', (req: Request, res: Response) => {
    const { idType, idNumber, documentFrontUrl, documentBackUrl, proofOfAddressUrl } = req.body;
    const newSub: KYCSubmission = {
      id: 'kyc_' + Date.now(),
      userId: currentUser.id,
      userName: currentUser.fullName,
      idType,
      idNumber,
      documentFrontUrl: documentFrontUrl || 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=400',
      documentBackUrl,
      proofOfAddressUrl,
      status: 'pending',
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
    };

    kycSubmissionsList.unshift(newSub);
    currentUser.kycVerified = false; // Pending approval
    res.json({ success: true, submission: newSub });
  });

  // -----------------------------------------------------------------
  // ADMIN PANEL GOVERNANCE API
  // -----------------------------------------------------------------

  app.get('/api/admin/analytics', (req: Request, res: Response) => {
    const totalUserBalance = currentUser.accounts.reduce((sum, a) => sum + a.balance, 0);
    const pendingTxs = transactionsList.filter(t => t.status === 'pending' || t.status === 'under_review').length;

    res.json({
      totalUsers: 24,
      totalAssetsUsd: totalUserBalance + 4820000.00,
      pendingTransfers: pendingTxs,
      activeLoans: loansList.length,
      systemHealth: '100% Operational',
      logs: systemLogs.slice(0, 10),
      siteSettings,
    });
  });

  // Admin User List & Override
  app.get('/api/admin/users', (req: Request, res: Response) => {
    res.json([currentUser]);
  });

  // Admin Register Customer
  app.post('/api/admin/users/create', (req: Request, res: Response) => {
    const { fullName, email, initialBalance, country, role } = req.body;
    const accNum = String(Math.floor(1000000000 + Math.random() * 9000000000));
    const iban = `US89CRD${accNum}901`;

    const newUser: UserProfile = {
      id: 'usr_' + Date.now(),
      fullName,
      email,
      phone: '+1 (555) 301-9921',
      role: role || 'customer',
      address: 'Wall Street Tower 10, New York, NY',
      country: country || 'United States',
      kycVerified: true,
      twoFactorEnabled: false,
      joinedDate: new Date().toISOString().substring(0, 10),
      referralCode: 'CRD-' + Math.floor(1000 + Math.random() * 9000),
      referralEarnings: 0,
      accounts: [
        {
          id: 'acc_' + Date.now(),
          accountNumber: accNum,
          iban: iban,
          swiftCode: 'CRDUS33XXX',
          type: 'checking',
          currency: 'USD',
          balance: parseFloat(initialBalance) || 50000,
          isPrimary: true,
        },
      ],
    };

    billingCodesMap[newUser.id] = {
      userId: newUser.id,
      userName: fullName,
      accountNumber: accNum,
      cotCode: 'COT-' + Math.floor(10000 + Math.random() * 90000),
      taxCode: 'TAX-' + Math.floor(10000 + Math.random() * 90000),
      imfCode: 'IMF-' + Math.floor(10000 + Math.random() * 90000),
      securityPin: '123456',
      isCotRequired: true,
      isTaxRequired: true,
      isImfRequired: true,
      isPinRequired: true,
      bypassAll: false,
    };

    res.json({ success: true, user: newUser });
  });

  // Admin Manual Credit / Debit
  app.post('/api/admin/users/adjust-balance', (req: Request, res: Response) => {
    const { userId, type, amount, description } = req.body;
    const numAmt = parseFloat(amount);
    const acc = currentUser.accounts[0];

    if (type === 'credit') {
      acc.balance += numAmt;
    } else {
      acc.balance -= numAmt;
    }

    const tx: Transaction = {
      id: 'tx_adm_' + Date.now(),
      referenceId: 'ADM-' + Math.floor(10000000 + Math.random() * 90000000),
      userId: currentUser.id,
      userName: currentUser.fullName,
      userEmail: currentUser.email,
      accountNumber: acc.accountNumber,
      type: type === 'credit' ? 'deposit' : 'withdrawal',
      amount: numAmt,
      currency: 'USD',
      description: `[ADMIN ${type.toUpperCase()}] ${description || 'Manual Balance Adjustment'}`,
      status: 'success',
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      timestamp: Date.now(),
    };

    transactionsList.unshift(tx);

    res.json({ success: true, newBalance: acc.balance, transaction: tx });
  });

  // Admin Update Transaction Status
  app.post('/api/admin/transactions/update-status', (req: Request, res: Response) => {
    const { txId, status } = req.body;
    const tx = transactionsList.find(t => t.id === txId);
    if (tx) {
      tx.status = status;
      return res.json({ success: true, transaction: tx });
    }
    res.status(404).json({ error: 'Transaction not found' });
  });

  // Admin Delete Transaction
  app.post('/api/admin/transactions/delete', (req: Request, res: Response) => {
    const { txId } = req.body;
    transactionsList = transactionsList.filter(t => t.id !== txId);
    res.json({ success: true, remaining: transactionsList.length });
  });

  // Admin Update Billing Codes
  app.post('/api/admin/billing-codes/update', (req: Request, res: Response) => {
    const { userId, cotCode, taxCode, imfCode, securityPin, isCotRequired, isTaxRequired, isImfRequired, isPinRequired, bypassAll } = req.body;
    const targetId = userId || currentUser.id;

    billingCodesMap[targetId] = {
      userId: targetId,
      userName: currentUser.fullName,
      accountNumber: currentUser.accounts[0]?.accountNumber || '2049817731',
      cotCode: cotCode || siteSettings.defaultCotCode,
      taxCode: taxCode || siteSettings.defaultTaxCode,
      imfCode: imfCode || siteSettings.defaultImfCode,
      securityPin: securityPin || siteSettings.defaultSecurityPin,
      isCotRequired: isCotRequired ?? true,
      isTaxRequired: isTaxRequired ?? true,
      isImfRequired: isImfRequired ?? true,
      isPinRequired: isPinRequired ?? true,
      bypassAll: bypassAll ?? false,
    };

    res.json({ success: true, billingCodes: billingCodesMap[targetId] });
  });

  // Admin System Settings & SMTP
  app.post('/api/admin/settings/update', (req: Request, res: Response) => {
    siteSettings = { ...siteSettings, ...req.body };
    res.json({ success: true, settings: siteSettings });
  });

  // Clear system cache tool
  app.post('/api/admin/clear-cache', (req: Request, res: Response) => {
    systemLogs.unshift({
      id: 'log_' + Date.now(),
      event: 'SYSTEM_CACHE_PURGED',
      user: 'ADMIN',
      timestamp: new Date().toISOString(),
      ip: req.ip || '127.0.0.1',
    });
    res.json({ success: true, message: 'All system caches, session caches, and template buffers purged.' });
  });

  // Email Templates API
  app.get('/api/admin/email-templates', (req: Request, res: Response) => {
    res.json(emailTemplatesList);
  });

  // Download database.sql DDL
  app.get('/api/download/database.sql', (req: Request, res: Response) => {
    const sqlPath = path.join(process.cwd(), 'database.sql');
    if (fs.existsSync(sqlPath)) {
      res.setHeader('Content-Type', 'text/plain');
      res.setHeader('Content-Disposition', 'attachment; filename="credence_database.sql"');
      return res.sendFile(sqlPath);
    }
    res.status(404).send('database.sql not found');
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Credence Enterprise Server] Listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
});
