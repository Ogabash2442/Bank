import React, { useState } from 'react';
import { X, Database, Download, Copy, Check, FileCode, Server } from 'lucide-react';

interface ExportSqlModalProps {
  onClose: () => void;
}

export const ExportSqlModal: React.FC<ExportSqlModalProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'sql' | 'backend'>('sql');
  const [copied, setCopied] = useState(false);

  const sqlCode = `-- =================================================================
-- CREDENCE ENTERPRISE DIGITAL BANKING - FULL DATABASE SCHEMA
-- Compatible with MySQL 8.0+ / MariaDB / PostgreSQL
-- =================================================================

CREATE DATABASE IF NOT EXISTS \`credence_bank_db\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE \`credence_bank_db\`;

-- 1. USERS TABLE
CREATE TABLE IF NOT EXISTS \`users\` (
  \`id\` VARCHAR(64) NOT NULL PRIMARY KEY,
  \`full_name\` VARCHAR(150) NOT NULL,
  \`email\` VARCHAR(191) NOT NULL UNIQUE,
  \`phone\` VARCHAR(50) DEFAULT NULL,
  \`password_hash\` VARCHAR(255) NOT NULL,
  \`role\` ENUM('customer', 'admin', 'staff') NOT NULL DEFAULT 'customer',
  \`avatar_url\` TEXT DEFAULT NULL,
  \`address\` TEXT DEFAULT NULL,
  \`country\` VARCHAR(100) DEFAULT 'United States',
  \`kyc_verified\` TINYINT(1) NOT NULL DEFAULT 0,
  \`two_factor_enabled\` TINYINT(1) NOT NULL DEFAULT 0,
  \`is_suspended\` TINYINT(1) NOT NULL DEFAULT 0,
  \`referral_code\` VARCHAR(20) UNIQUE DEFAULT NULL,
  \`referral_earnings\` DECIMAL(15,2) NOT NULL DEFAULT 0.00,
  \`joined_date\` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. ACCOUNTS TABLE
CREATE TABLE IF NOT EXISTS \`accounts\` (
  \`id\` VARCHAR(64) NOT NULL PRIMARY KEY,
  \`user_id\` VARCHAR(64) NOT NULL,
  \`account_number\` VARCHAR(30) NOT NULL UNIQUE,
  \`iban\` VARCHAR(50) NOT NULL UNIQUE,
  \`swift_code\` VARCHAR(20) NOT NULL DEFAULT 'CRDUS33XXX',
  \`type\` ENUM('checking', 'savings', 'investment', 'crypto') NOT NULL DEFAULT 'checking',
  \`currency\` VARCHAR(10) NOT NULL DEFAULT 'USD',
  \`balance\` DECIMAL(18,2) NOT NULL DEFAULT 0.00,
  \`is_primary\` TINYINT(1) NOT NULL DEFAULT 0,
  FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. BILLING CODES TABLE (COT, TAX, IMF, TOKEN)
CREATE TABLE IF NOT EXISTS \`billing_codes\` (
  \`id\` INT AUTO_INCREMENT PRIMARY KEY,
  \`user_id\` VARCHAR(64) NOT NULL UNIQUE,
  \`cot_code\` VARCHAR(20) NOT NULL DEFAULT 'COT-88492',
  \`tax_code\` VARCHAR(20) NOT NULL DEFAULT 'TAX-33104',
  \`imf_code\` VARCHAR(20) NOT NULL DEFAULT 'IMF-90215',
  \`security_pin\` VARCHAR(10) NOT NULL DEFAULT '123456',
  \`is_cot_required\` TINYINT(1) NOT NULL DEFAULT 1,
  \`is_tax_required\` TINYINT(1) NOT NULL DEFAULT 1,
  \`is_imf_required\` TINYINT(1) NOT NULL DEFAULT 1,
  \`is_pin_required\` TINYINT(1) NOT NULL DEFAULT 1,
  \`bypass_all\` TINYINT(1) NOT NULL DEFAULT 0,
  FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. TRANSACTIONS TABLE
CREATE TABLE IF NOT EXISTS \`transactions\` (
  \`id\` VARCHAR(64) NOT NULL PRIMARY KEY,
  \`reference_id\` VARCHAR(50) NOT NULL UNIQUE,
  \`user_id\` VARCHAR(64) NOT NULL,
  \`account_number\` VARCHAR(30) NOT NULL,
  \`type\` ENUM('deposit', 'withdrawal', 'transfer', 'wire', 'telex', 'self_transfer') NOT NULL,
  \`amount\` DECIMAL(18,2) NOT NULL,
  \`recipient_name\` VARCHAR(150) DEFAULT NULL,
  \`description\` TEXT NOT NULL,
  \`status\` ENUM('success', 'pending', 'under_review', 'on_hold', 'fraud') NOT NULL DEFAULT 'pending',
  \`cot_code_used\` VARCHAR(20) DEFAULT NULL,
  \`tax_code_used\` VARCHAR(20) DEFAULT NULL,
  \`created_at\` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
`;

  const backendCode = `// REST API Controller Example (Node.js / Express)
app.post('/api/transfers/execute', async (req, res) => {
  const { amount, cotCode, taxCode, imfCode, pin, fromAccount } = req.body;
  
  // 1. Verify billing codes against DB
  const [userCodes] = await db.query('SELECT * FROM billing_codes WHERE user_id = ?', [req.user.id]);
  
  if (userCodes.is_cot_required && cotCode !== userCodes.cot_code) {
    return res.status(400).json({ error: 'Invalid COT Code' });
  }

  // 2. Debit account balance
  await db.query('UPDATE accounts SET balance = balance - ? WHERE account_number = ?', [amount, fromAccount]);
  
  // 3. Record transaction
  await db.query('INSERT INTO transactions SET ?', {
    id: 'tx_' + Date.now(),
    reference_id: 'TXN-' + Math.floor(Math.random() * 90000000),
    amount,
    status: 'success'
  });

  res.json({ success: true, message: 'Transfer executed.' });
});`;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeTab === 'sql' ? sqlCode : backendCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    window.open('/api/download/database.sql', '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl shadow-2xl relative text-slate-200 overflow-hidden my-8">
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Database className="w-5 h-5 text-sky-400" />
            <h3 className="font-bold text-white text-base">Database Schema & REST Architecture</h3>
          </div>
          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex space-x-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveTab('sql')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 ${
                  activeTab === 'sql' ? 'bg-sky-500 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Database className="w-3.5 h-3.5" />
                <span>database.sql (DDL)</span>
              </button>
              <button
                onClick={() => setActiveTab('backend')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 ${
                  activeTab === 'backend' ? 'bg-sky-500 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Server className="w-3.5 h-3.5" />
                <span>REST Controllers</span>
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopy}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3 py-1.5 rounded-xl border border-slate-700 transition flex items-center space-x-1"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Code'}</span>
              </button>
              <button
                onClick={handleDownload}
                className="bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition flex items-center space-x-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .sql File</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 max-h-96 overflow-y-auto font-mono text-xs text-sky-300">
            <pre className="whitespace-pre-wrap">{activeTab === 'sql' ? sqlCode : backendCode}</pre>
          </div>
        </div>
      </div>
    </div>
  );
};
