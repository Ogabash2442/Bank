-- =================================================================
-- CREDENCE ENTERPRISE DIGITAL BANKING - FULL DATABASE SCHEMA
-- Compatible with MySQL 8.0+ / MariaDB / PostgreSQL
-- Script Version: 4.2.0 Enterprise Release
-- =================================================================

CREATE DATABASE IF NOT EXISTS `credence_bank_db` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `credence_bank_db`;

-- -----------------------------------------------------------------
-- 1. USERS TABLE
-- -----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `users` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `full_name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(191) NOT NULL UNIQUE,
  `phone` VARCHAR(50) DEFAULT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('customer', 'admin', 'staff') NOT NULL DEFAULT 'customer',
  `avatar_url` TEXT DEFAULT NULL,
  `address` TEXT DEFAULT NULL,
  `country` VARCHAR(100) DEFAULT 'United States',
  `kyc_verified` TINYINT(1) NOT NULL DEFAULT 0,
  `two_factor_enabled` TINYINT(1) NOT NULL DEFAULT 0,
  `is_suspended` TINYINT(1) NOT NULL DEFAULT 0,
  `referral_code` VARCHAR(20) UNIQUE DEFAULT NULL,
  `referred_by` VARCHAR(20) DEFAULT NULL,
  `referral_earnings` DECIMAL(15,2) NOT NULL DEFAULT 0.00,
  `joined_date` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_email` (`email`),
  INDEX `idx_role` (`role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------------------------------
-- 2. ACCOUNTS TABLE
-- -----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `accounts` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `user_id` VARCHAR(64) NOT NULL,
  `account_number` VARCHAR(30) NOT NULL UNIQUE,
  `iban` VARCHAR(50) NOT NULL UNIQUE,
  `swift_code` VARCHAR(20) NOT NULL DEFAULT 'CRDUS33XXX',
  `type` ENUM('checking', 'savings', 'investment', 'crypto') NOT NULL DEFAULT 'checking',
  `currency` VARCHAR(10) NOT NULL DEFAULT 'USD',
  `balance` DECIMAL(18,2) NOT NULL DEFAULT 0.00,
  `is_primary` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  INDEX `idx_account_num` (`account_number`),
  INDEX `idx_user_acc` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------------------------------
-- 3. BILLING CODES TABLE (COT, TAX, IMF, TOKEN)
-- -----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `billing_codes` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` VARCHAR(64) NOT NULL UNIQUE,
  `cot_code` VARCHAR(20) NOT NULL DEFAULT 'COT-88492',
  `tax_code` VARCHAR(20) NOT NULL DEFAULT 'TAX-33104',
  `imf_code` VARCHAR(20) NOT NULL DEFAULT 'IMF-90215',
  `security_pin` VARCHAR(10) NOT NULL DEFAULT '123456',
  `is_cot_required` TINYINT(1) NOT NULL DEFAULT 1,
  `is_tax_required` TINYINT(1) NOT NULL DEFAULT 1,
  `is_imf_required` TINYINT(1) NOT NULL DEFAULT 1,
  `is_pin_required` TINYINT(1) NOT NULL DEFAULT 1,
  `bypass_all` TINYINT(1) NOT NULL DEFAULT 0,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------------------------------
-- 4. TRANSACTIONS TABLE
-- -----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `transactions` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `reference_id` VARCHAR(50) NOT NULL UNIQUE,
  `user_id` VARCHAR(64) NOT NULL,
  `account_number` VARCHAR(30) NOT NULL,
  `type` ENUM('deposit', 'withdrawal', 'transfer', 'wire', 'telex', 'self_transfer', 'card_payment', 'loan_repayment', 'dps_deposit', 'crypto_buy', 'crypto_sell') NOT NULL,
  `wire_type` ENUM('local', 'domestic', 'wire', 'telex', 'international', 'self') DEFAULT 'wire',
  `amount` DECIMAL(18,2) NOT NULL,
  `currency` VARCHAR(10) NOT NULL DEFAULT 'USD',
  `recipient_name` VARCHAR(150) DEFAULT NULL,
  `recipient_account` VARCHAR(50) DEFAULT NULL,
  `recipient_bank` VARCHAR(150) DEFAULT NULL,
  `swift_code` VARCHAR(30) DEFAULT NULL,
  `description` TEXT NOT NULL,
  `status` ENUM('success', 'pending', 'under_review', 'on_hold', 'fraud', 'failed') NOT NULL DEFAULT 'pending',
  `cot_code_used` VARCHAR(20) DEFAULT NULL,
  `tax_code_used` VARCHAR(20) DEFAULT NULL,
  `imf_code_used` VARCHAR(20) DEFAULT NULL,
  `pin_used` VARCHAR(10) DEFAULT NULL,
  `ip_address` VARCHAR(45) DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  INDEX `idx_ref_id` (`reference_id`),
  INDEX `idx_tx_user` (`user_id`),
  INDEX `idx_tx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------------------------------
-- 5. VIRTUAL & PHYSICAL CARDS
-- -----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `virtual_cards` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `user_id` VARCHAR(64) NOT NULL,
  `card_holder_name` VARCHAR(150) NOT NULL,
  `card_number` VARCHAR(20) NOT NULL UNIQUE,
  `expiry_date` VARCHAR(10) NOT NULL,
  `cvv` VARCHAR(5) NOT NULL,
  `card_type` ENUM('visa', 'mastercard', 'american_express') NOT NULL DEFAULT 'visa',
  `variant` ENUM('virtual', 'physical') NOT NULL DEFAULT 'virtual',
  `status` ENUM('active', 'frozen', 'cancelled') NOT NULL DEFAULT 'active',
  `spending_limit` DECIMAL(15,2) NOT NULL DEFAULT 5000.00,
  `current_spent` DECIMAL(15,2) NOT NULL DEFAULT 0.00,
  `currency` VARCHAR(10) NOT NULL DEFAULT 'USD',
  `design_color` VARCHAR(50) DEFAULT 'from-blue-600 to-indigo-900',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------------------------------
-- 6. LOANS & MORTGAGES
-- -----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `loans` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `user_id` VARCHAR(64) NOT NULL,
  `plan_name` VARCHAR(100) NOT NULL,
  `amount` DECIMAL(18,2) NOT NULL,
  `interest_rate` DECIMAL(5,2) NOT NULL,
  `duration_months` INT NOT NULL,
  `monthly_installment` DECIMAL(18,2) NOT NULL,
  `total_repayment` DECIMAL(18,2) NOT NULL,
  `status` ENUM('pending', 'approved', 'rejected', 'disbursed', 'closed') NOT NULL DEFAULT 'pending',
  `purpose` TEXT NOT NULL,
  `collateral_description` TEXT DEFAULT NULL,
  `applied_date` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------------------------------
-- 7. DPS & FDR INVESTMENTS
-- -----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `dps_plans` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `user_id` VARCHAR(64) NOT NULL,
  `plan_title` VARCHAR(100) NOT NULL,
  `monthly_deposit` DECIMAL(15,2) NOT NULL,
  `yield_percent` DECIMAL(5,2) NOT NULL,
  `term_years` INT NOT NULL,
  `total_invested` DECIMAL(18,2) NOT NULL DEFAULT 0.00,
  `expected_maturity_amount` DECIMAL(18,2) NOT NULL,
  `start_date` DATE NOT NULL,
  `maturity_date` DATE NOT NULL,
  `status` ENUM('active', 'matured', 'cancelled') NOT NULL DEFAULT 'active',
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `fdr_plans` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `user_id` VARCHAR(64) NOT NULL,
  `plan_title` VARCHAR(100) NOT NULL,
  `deposit_amount` DECIMAL(18,2) NOT NULL,
  `interest_rate` DECIMAL(5,2) NOT NULL,
  `duration_months` INT NOT NULL,
  `matured_amount` DECIMAL(18,2) NOT NULL,
  `start_date` DATE NOT NULL,
  `maturity_date` DATE NOT NULL,
  `status` ENUM('active', 'matured', 'closed') NOT NULL DEFAULT 'active',
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------------------------------
-- 8. CRYPTO HOLDINGS
-- -----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `crypto_holdings` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `user_id` VARCHAR(64) NOT NULL,
  `symbol` ENUM('BTC', 'ETH', 'LTC', 'USDT', 'XRP') NOT NULL,
  `amount` DECIMAL(18,8) NOT NULL DEFAULT 0.00000000,
  `buy_price` DECIMAL(18,2) NOT NULL,
  `wallet_address` VARCHAR(120) NOT NULL,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------------------------------
-- 9. BENEFICIARIES TABLE
-- -----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `beneficiaries` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `user_id` VARCHAR(64) NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `account_number` VARCHAR(50) NOT NULL,
  `bank_name` VARCHAR(150) NOT NULL,
  `swift_code` VARCHAR(30) NOT NULL,
  `routing_number` VARCHAR(30) DEFAULT NULL,
  `email` VARCHAR(150) DEFAULT NULL,
  `country` VARCHAR(100) NOT NULL DEFAULT 'United States',
  `transfer_type` ENUM('domestic', 'international', 'wire') NOT NULL DEFAULT 'wire',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------------------------------
-- 10. SUPPORT TICKETS
-- -----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `support_tickets` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `user_id` VARCHAR(64) NOT NULL,
  `subject` VARCHAR(200) NOT NULL,
  `category` VARCHAR(50) NOT NULL,
  `priority` ENUM('low', 'medium', 'high', 'urgent') NOT NULL DEFAULT 'medium',
  `status` ENUM('open', 'answered', 'customer_reply', 'closed') NOT NULL DEFAULT 'open',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `ticket_messages` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `ticket_id` VARCHAR(64) NOT NULL,
  `sender_type` ENUM('user', 'support', 'admin') NOT NULL,
  `sender_name` VARCHAR(150) NOT NULL,
  `message` TEXT NOT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`ticket_id`) REFERENCES `support_tickets`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------------------------------
-- 11. KYC SUBMISSIONS
-- -----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `kyc_submissions` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `user_id` VARCHAR(64) NOT NULL,
  `id_type` ENUM('passport', 'national_id', 'drivers_license') NOT NULL,
  `id_number` VARCHAR(100) NOT NULL,
  `document_front_url` TEXT DEFAULT NULL,
  `document_back_url` TEXT DEFAULT NULL,
  `proof_of_address_url` TEXT DEFAULT NULL,
  `status` ENUM('pending', 'verified', 'rejected') NOT NULL DEFAULT 'pending',
  `notes` TEXT DEFAULT NULL,
  `submitted_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `reviewed_at` DATETIME DEFAULT NULL,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------------------------------
-- 12. SYSTEM NOTIFICATIONS
-- -----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `system_notifications` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `user_id` VARCHAR(64) NOT NULL,
  `title` VARCHAR(200) NOT NULL,
  `message` TEXT NOT NULL,
  `type` ENUM('info', 'success', 'warning', 'alert', 'transaction') NOT NULL DEFAULT 'info',
  `is_read` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------------------------------
-- 13. SITE & SYSTEM SETTINGS
-- -----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `site_settings` (
  `id` INT PRIMARY KEY DEFAULT 1,
  `site_name` VARCHAR(100) NOT NULL DEFAULT 'Credence Enterprise Bank',
  `site_tagline` VARCHAR(200) DEFAULT 'Next-Gen Financial Infrastructure & Global Banking',
  `primary_color` VARCHAR(20) DEFAULT '#0f172a',
  `currency_symbol` VARCHAR(5) DEFAULT '$',
  `currency_code` VARCHAR(10) DEFAULT 'USD',
  `enable_cot_code` TINYINT(1) DEFAULT 1,
  `enable_tax_code` TINYINT(1) DEFAULT 1,
  `enable_imf_code` TINYINT(1) DEFAULT 1,
  `enable_pin_check` TINYINT(1) DEFAULT 1,
  `default_cot_code` VARCHAR(20) DEFAULT 'COT-88492',
  `default_tax_code` VARCHAR(20) DEFAULT 'TAX-33104',
  `default_imf_code` VARCHAR(20) DEFAULT 'IMF-90215',
  `default_security_pin` VARCHAR(10) DEFAULT '123456',
  `smtp_host` VARCHAR(150) DEFAULT 'smtp.credencebank.com',
  `smtp_port` INT DEFAULT 587,
  `smtp_user` VARCHAR(150) DEFAULT 'notifications@credencebank.com',
  `smtp_sender_name` VARCHAR(100) DEFAULT 'Credence Bank Alerts',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------------------------------
-- SEED DATA SETUP
-- -----------------------------------------------------------------
INSERT INTO `site_settings` (`id`, `site_name`) VALUES (1, 'Credence Enterprise Bank') ON DUPLICATE KEY UPDATE `id`=`id`;

-- Sample Customer User
INSERT INTO `users` (`id`, `full_name`, `email`, `phone`, `password_hash`, `role`, `country`, `kyc_verified`, `two_factor_enabled`, `referral_code`)
VALUES ('usr_alex_01', 'Alexander Pierce', 'alexander.p@credence.com', '+1 (555) 019-2834', '$2a$12$eImiTXuWVxfM37uY4JANjO...', 'customer', 'United States', 1, 1, 'CRD-ALEX99')
ON DUPLICATE KEY UPDATE `id`=`id`;

-- Sample Admin User
INSERT INTO `users` (`id`, `full_name`, `email`, `phone`, `password_hash`, `role`, `country`, `kyc_verified`, `two_factor_enabled`, `referral_code`)
VALUES ('usr_admin_01', 'Chief Governance Officer', 'admin@credence.com', '+1 (555) 999-0000', '$2a$12$eImiTXuWVxfM37uY4JANjO...', 'admin', 'United States', 1, 1, 'CRD-GOV001')
ON DUPLICATE KEY UPDATE `id`=`id`;

-- Accounts for Alexander
INSERT INTO `accounts` (`id`, `user_id`, `account_number`, `iban`, `swift_code`, `type`, `currency`, `balance`, `is_primary`) VALUES
('acc_chk_01', 'usr_alex_01', '2049817731', 'US89CRD2049817731902', 'CRDUS33XXX', 'checking', 'USD', 284920.50, 1),
('acc_sav_01', 'usr_alex_01', '9041128374', 'US89CRD9041128374903', 'CRDUS33XXX', 'savings', 'USD', 1250000.00, 0),
('acc_cry_01', 'usr_alex_01', 'CRY-WALLET-901', 'US89CRDCRYWALLET901', 'CRDUS33XXX', 'crypto', 'USD', 64800.00, 0)
ON DUPLICATE KEY UPDATE `id`=`id`;

-- Billing Codes for Alexander
INSERT INTO `billing_codes` (`user_id`, `cot_code`, `tax_code`, `imf_code`, `security_pin`, `is_cot_required`, `is_tax_required`, `is_imf_required`, `is_pin_required`) VALUES
('usr_alex_01', 'COT-88492', 'TAX-33104', 'IMF-90215', '123456', 1, 1, 1, 1)
ON DUPLICATE KEY UPDATE `user_id`=`user_id`;

-- Initial Transactions
INSERT INTO `transactions` (`id`, `reference_id`, `user_id`, `account_number`, `type`, `wire_type`, `amount`, `currency`, `recipient_name`, `description`, `status`, `created_at`) VALUES
('tx_001', 'TXN-88192049', 'usr_alex_01', '2049817731', 'deposit', 'local', 50000.00, 'USD', 'Credence Treasury', 'Institutional Deposit Allocation', 'success', NOW() - INTERVAL 5 DAY),
('tx_002', 'TXN-99401823', 'usr_alex_01', '2049817731', 'wire', 'wire', 12450.00, 'USD', 'Geneva Private Wealth', 'International Wire Transfer via SWIFT', 'success', NOW() - INTERVAL 2 DAY),
('tx_003', 'TXN-33109482', 'usr_alex_01', '2049817731', 'wire', 'telex', 85000.00, 'USD', 'London Real Estate Holdings', 'Telex High-Speed Wire Transfer', 'under_review', NOW() - INTERVAL 2 HOUR)
ON DUPLICATE KEY UPDATE `id`=`id`;
