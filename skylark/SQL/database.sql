-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Oct 23, 2024 at 04:12 PM
-- Server version: 10.11.8-MariaDB
-- PHP Version: 8.1.28

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `karamelh_skylark`
--

-- --------------------------------------------------------

--
-- Table structure for table `account`
--

CREATE TABLE `account` (
  `id` int(11) NOT NULL,
  `filename` varchar(255) NOT NULL DEFAULT 'PHOTO',
  `idcard` varchar(255) NOT NULL DEFAULT 'IDCARD',
  `kyc` varchar(2) NOT NULL DEFAULT '0',
  `crypto` tinyint(4) NOT NULL DEFAULT 1,
  `acc_no` varchar(20) DEFAULT NULL,
  `uname` varchar(100) DEFAULT NULL,
  `upas` varchar(255) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `type` varchar(100) DEFAULT NULL,
  `fname` varchar(100) DEFAULT NULL,
  `mname` varchar(100) DEFAULT NULL,
  `lname` varchar(100) DEFAULT NULL,
  `addr` varchar(100) DEFAULT NULL,
  `work` varchar(100) DEFAULT NULL,
  `sex` varchar(10) DEFAULT NULL,
  `dob` varchar(30) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `phone_verify` tinyint(4) NOT NULL DEFAULT 2,
  `tmp_otp` varchar(100) DEFAULT NULL,
  `reg_date` varchar(25) DEFAULT NULL,
  `marry` varchar(20) DEFAULT NULL,
  `t_bal` int(11) DEFAULT NULL,
  `a_bal` int(11) DEFAULT NULL,
  `logins` int(11) DEFAULT 0,
  `status` enum('Active','Inactive','Locked','Dormant','Transfer Restricted') DEFAULT 'Active',
  `currency` varchar(50) DEFAULT NULL,
  `country` varchar(255) DEFAULT NULL,
  `city` varchar(255) DEFAULT NULL,
  `cot` varchar(20) DEFAULT NULL,
  `tax` varchar(20) DEFAULT NULL,
  `imf` varchar(20) DEFAULT NULL,
  `pin_auth` varchar(222) DEFAULT NULL,
  `t_pin` varchar(10) DEFAULT NULL,
  `pin` varchar(222) DEFAULT NULL,
  `verify` varchar(40) DEFAULT NULL,
  `resetComplete` varchar(4) NOT NULL DEFAULT 'no',
  `billing_code` tinyint(4) NOT NULL DEFAULT 0,
  `notice` varchar(3800) NOT NULL DEFAULT 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7',
  `h_bal` varchar(255) NOT NULL DEFAULT '0',
  `t_limit` varchar(255) NOT NULL DEFAULT '0',
  `imf_status` enum('on','off') DEFAULT 'on',
  `cot_status` enum('on','off') DEFAULT 'on',
  `tax_status` enum('on','off') DEFAULT 'on',
  `imf_msg` varchar(255) DEFAULT NULL,
  `cot_msg` varchar(255) DEFAULT NULL,
  `tax_msg` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `account`
--

INSERT INTO `account` (`id`, `filename`, `idcard`, `kyc`, `crypto`, `acc_no`, `uname`, `upas`, `email`, `type`, `fname`, `mname`, `lname`, `addr`, `work`, `sex`, `dob`, `phone`, `phone_verify`, `tmp_otp`, `reg_date`, `marry`, `t_bal`, `a_bal`, `logins`, `status`, `currency`, `country`, `city`, `cot`, `tax`, `imf`, `pin_auth`, `t_pin`, `pin`, `verify`, `resetComplete`, `billing_code`, `notice`, `h_bal`, `t_limit`, `imf_status`, `cot_status`, `tax_status`, `imf_msg`, `cot_msg`, `tax_msg`) VALUES
(38, '453091478_122102603060437976_6729354802974871955_n.jpg', 'IDCARD', '1', 1, '5274007355', 'user', 'e10adc3949ba59abbe56e057f20f883e', 'brytedree@gmail.com', 'Checking', '       ', 'M', '       Gunter paul', 'Los Angeles California 101 park', 'banker', 'Male ', 'â€ªâ€ªâ€ªâ€ªâ€ªâ€ªâ€ªâ€ª17/06/', 'â€ªâ€ªâ€ªâ€ªâ€ªâ€ªâ€', 1, '601075', '2024-05-23', 'Single', 13868, 7768, 0, 'Active', '$', 'USA', 'New York', '1234', '1234', '1234', '1234', '112233', '1234', '', 'no', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', 'Processing not possible,  IMF code is required to process this transaction.Contact support for assistance.', 'Processing not possible,  TAC code is required to process this transaction.Contact support for assistance.', 'Processing not possible, income TAX code is required to process this transaction.Contact support for assistance.'),
(40, '17ad1363-05b7-4ee4-a56c-9ff3dd4c3a6a.jpeg', 'IDCARD', '1', 1, '2162394346', 'user1', 'e10adc3949ba59abbe56e057f20f883e', 'ombryte@gmail.com', 'Checking', 'King', 'Og', 'Og', 'James st ', 'Ceo', 'Male', '2024-11-06', '8288899939', 1, '280676', '2024-06-06', 'Single', 4000, 4940, 0, 'Active', '$', 'Argentina', 'Catamarca', '1234', '1234', '1234', '1234', '123456', '1234', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'off', 'off', 'off', '', '', ''),
(41, '8714ec6a-af48-4064-9555-10fcf74d0fc5.jpeg', 'IDCARD', '0', 1, '5226735225', 'Hillaryzhong001', 'c4ba9566a3ecb4f6e279bdc3070db003', 'HillaryZhong001@outlook.com', 'Offshore', 'HILLARY', 'CHEN', 'ZHONG', 'Aleje Jerozolimskie 200, 02-495 Warsaw, Poland', 'Wind Technician Consultant', 'Male', '1989-04-10', '+48732232185', 1, '347800', '2024-06-06', 'Single', 14100000, 14100000, 0, 'Active', '€', 'Poland', 'Lodzkie', '1067', '9120', '1120', '9585', '958595', '958595', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'off', 'off', 'on', 'Processing not possible, IMF code is required to process this transaction.Contact support for assistance.', 'Processing not possible, TAC code is required to process this transaction.Contact support for assistance.', 'Processing not possible, income Tax code is required to process this transaction.Contact support for assistance.'),
(42, '9813656e-03c3-4621-908a-9e6d2d796a8b.jpeg', 'IDCARD', '0', 1, '5238721053', 'Collins002', '827ccb0eea8a706c4c34a16891f84e7b', 'leeh88304@gmail.com', 'Offshore', 'Collins ', 'Lee ', 'Lee ', 'Warsaw ', 'Technician ', 'Male', '2020-06-06', '08101644002', 1, '283075', '2024-06-06', 'Single', 5000000, 5000000, 0, 'Active', '€', 'Poland', 'Malopolskie', '2091', '2001', '6001', '1234', '123456', '1234', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'off', 'off', 'off', 'Processing not possible, IMF code is required to process this transaction.Contact support for assistance.', 'Processing not possible, TAC code is required to process this transaction.Contact support for assistance.', 'Processing not possible, income Tax code is required to process this transaction.Contact support for assistance.'),
(44, '9813656e-03c3-4621-908a-9e6d2d796a8b.jpeg', 'IDCARD', '0', 1, '8482906542', 'Captain005', '827ccb0eea8a706c4c34a16891f84e7b', 'mylifemyworldmyparadise@gmail.com', 'Offshore', 'Captain', 'Emma ', 'Okojie ', 'Benjie122', 'Technician ', 'Male', '2021-06-07', '08101644002', 1, '866158', '2024-06-07', 'Married', 1938000, 1938000, 0, 'Active', '€', 'China', 'Guangdong', '12345', '12345', '12345', '12345', '123456', '9585', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'off', 'off', 'off', '', '', ''),
(45, 'black-man-3532117_1280.jpg', 'IDCARD', '0', 1, '2338353761', 'mike', 'e10adc3949ba59abbe56e057f20f883e', 'funds12095@gmail.com', 'Checking', 'Mike', 'Mike', 'Smith', 'Headley Rd Hindhead Surrey uk', 'my wotrk', 'Male', '2024-06-19', '1234355565', 1, '100192', '2024-06-18', 'Single', 90, 90, 0, 'Active', 'CHF', 'Tuvalu', 'Tuvalu', '1234', '1234', '1234', '1234', '123456', '1234', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(46, '449346613_1671547303607158_7805227322823271635_n.jpeg', 'IDCARD', '0', 1, '2916327203', 'Jametommy23', 'f363cb8dee538c46ed6cfbe317047c19', 'darono3226@furnato.com', 'Savings', 'Tommy', 'Tommy', 'Tommy', '16 odidisididududuu dididkjdkddjjs', 'School officials ', 'Male', '1993-02-09', '7493993936', 1, '', '2024-07-09 20:04:32', 'Single', 0, 0, 0, 'Inactive', '$', 'Antartica', 'Antartica', '', '', '', '', NULL, '2020', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(47, '1720545725429.jpg', 'IDCARD', '0', 1, '2856431841', 'miracle', '485e08962247f00ece2ba362b9ba4f25', 'aigbiremon224@gmail.com', 'Checking', 'Aigbiremonlen', 'Miracle', 'Osagie', 'No 7 Annabel Close Ujoelen Extension', 'sex worker ', 'Male', '2024-07-09', '07043634297', 1, '236473', '2024-07-09', 'Married', 0, 0, 0, 'Active', 'Â¥', 'Panama', 'Herrera', '1234', '1234', '1234', '1234', '070655', '2004', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(48, 'fern.jpg', 'IDCARD', '0', 1, '4645024472', 'samsonsamuell', 'e10adc3949ba59abbe56e057f20f883e', 'samsonsamuel839@gmail.com', 'Savings', 'Samson', 'BURRIS', 'Samuel', 'no 24 oke street', 'student', 'Male', '2002-06-14', '657676767986567', 1, '', '2024-08-06', 'Single', 0, 0, 0, 'Active', '$', 'USA', 'Colorado', '668', '990', '323', '2002', NULL, '2002', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(49, 'IMG-20240714-WA0003.jpg', 'IDCARD', '0', 1, '7897492068', 'user2', '25d55ad283aa400af464c76d713c07ad', 'dwebmasta@gmail.com', 'Savings', 'Jenny', '', 'Anderson', '976 Granville Lane Newark, NJ 07104', 'Business', 'Male', '1980-07-14', '9734852209', 1, '', '2024-07-14 10:48:03', 'Single', 0, 0, 0, 'Inactive', '$', 'USA', 'Florida', '', '', '', '', NULL, '1234', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(50, 'IMG-20240730-WA0042.jpg', 'IDCARD', '0', 1, '5562035939', 'Davidmark', '827ccb0eea8a706c4c34a16891f84e7b', 'markharrisondavid@gmail.com', 'Savings', 'David', 'Mark', 'Mark', 'Asaba Delta State', 'Student ', 'Male', '2024-07-31', '08109125990', 1, '', '2024-07-31 04:52:41', 'Single', 0, 0, 0, 'Inactive', 'â‚¬', 'Nigeria', 'Anambra', '', '', '', '', NULL, '1234', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(52, 'PHOTO', 'IDCARD', '0', 1, '1143867343', 'QmkrmjRt', '09eaf4529c9d31ea8a9833ca3af5018e', 'alexandersmithjeffrey@gmail.com', 'Current', 'Samson', '-', 'Samuel', 'No 45 oke street', 'Students', 'Male', '1996-08-06', '091503732677', 2, NULL, '2024-08-06', 'Single', 0, 10, 0, 'Active', '$', NULL, NULL, '4773', '5484', '1299', '4010', NULL, '7478', 'Y', 'no', 0, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '0', '0', 'on', 'on', 'on', NULL, NULL, NULL),
(53, 'jared ok.jpg', 'IDCARD', '0', 1, '3356800323', 'bango', 'c33367701511b4f6020ec61ded352059', 'ganoshkazadi962@gmail.com', 'Offshore', 'Fylk', 'Fylk ', 'Okombe', 'av perseverence 43 golf ', 'liberale', 'Male', '1990-05-09', '+243971161773', 1, '', '2024-08-11 10:37:59', 'Married', 0, 0, 0, 'Inactive', '$', 'Congo, Democratic Republic of the', 'Katanga', '', '', '', '', NULL, '1212', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(54, 'IMG_4837.png', 'IDCARD', '0', 1, '0159129383', 'Jame', 'e10adc3949ba59abbe56e057f20f883e', 'primedahtecj@gmail.com', 'Savings', 'Felix  Webbit', 'Jame', 'John', 'Unit road ', 'Trader', 'Male', '1993-08-15', '7053968764', 1, '', '2024-08-15 16:05:43', 'Married', 0, 0, 0, 'Inactive', '$', 'Australia', 'New South Wales', '', '', '', '', NULL, '1234', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(55, '254C6673-8D0D-4CDB-B710-CA90B3060BC1.jpeg', 'IDCARD', '0', 1, '1275023995', 'Nunez', '4b897784dfd2b6623258ce7e5b66b33f', 'maryn9627@gmail.com', 'Savings', 'Keep', '09169386970', 'Yourself ', 'huehce0@gmail.com', 'Teacher ', 'Male', '1991-08-17', '09169386970', 1, '', '2024-08-15 19:24:31', 'Single', 0, 0, 0, 'Inactive', '$', 'Nigeria', 'Anambra', '', '', '', '', NULL, '1234', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(56, 'IMG-20240730-WA0042.jpg', 'IDCARD', '0', 1, '3025929581', 'Yuhhh', 'b0baee9d279d34fa1dfd71aadb908c3f', 'ddlinkweb@gmail.com', 'Savings', 'David', 'Mark', 'Mark', 'Asaba Delta State', 'Student ', 'Female', '2024-08-24', '08109125990', 1, '', '2024-08-23 23:20:40', 'Divorced', 0, 0, 0, 'Inactive', 'â‚¬', 'Nigeria', 'Bauchi', '', '', '', '', NULL, '1111', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(57, 'FB_IMG_1724816324479.jpg', 'IDCARD', '0', 1, '9817679773', 'Samroland!', 'a6dfa1eedd5a0ab2a3edc9c4f1274f95', 'samheughan.spirit@gmail.com', 'Checking', 'Sam', 'Roland ', 'Heughan ', '1322 Sharon Lane Apt.109 Sulphur Springs, TX. 75483', 'Actor', 'Male', '1980-08-29', '19033485896', 1, '', '2024-08-29 12:27:43', 'Single', 0, 0, 0, 'Inactive', 'Â£', 'United Kingdom', 'Leeds', '', '', '', '', NULL, '8080', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(58, 'FB_IMG_1724033574788.jpg', 'IDCARD', '0', 1, '8316265931', 'Sam', 'e07def5414d786d578e3e92ad8205a9b', 'samheughan1131@gmail.com', 'Checking', 'Sam', 'Heughan', 'Roland ', 'APAYAO,PHILIPPINES', 'Actor ', 'Male', '1981-08-29', '6899655702', 1, '', '2024-08-29 12:35:44', 'Single', 0, 0, 0, 'Inactive', '$', 'United Kingdom', 'York', '', '', '', '', NULL, '9090', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(59, '85f2017bb042bbb57d227a470344176e.jpg', 'IDCARD', '0', 1, '7513217130', 'valentine00', 'afd629e35644a970bc6c1822a4a9be81', 'valentinedoro1@gmail.com', 'Checking', 'Valentine ', 'John', 'Ndubueze ', 'obeama curve', 'business ', 'Male', '1969-09-01', '07025313538', 1, '', '2024-09-01 14:35:48', 'Single', 0, 0, 0, 'Inactive', '$', 'Nigeria', 'Rivers', '', '', '', '', NULL, '1234', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(63, 'B903CD22-F42D-4A7D-ACDB-07A5BD496892.jpeg', 'IDCARD', '0', 1, '6893002828', 'Olamide', '2a443e90d4f42da5f7e83d63d2ff05f6', 'collinsotonye@gmail.com', 'Savings', 'Ola', 'Sandsand', 'Olamide', 'No 105 rose island', 'Worker', 'Male', '2013-04-27', '08132187254', 1, '', '2024-09-04', 'Married', 0, 0, 0, 'Active', '$', 'American Samoa', 'Rose Island', '2025', '2284', '2452', '111444', NULL, '1144', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(64, 'FB_IMG_1726063567369.jpg', 'IDCARD', '0', 1, '8496460023', 'Sam!', 'b41792fd81a228b5e8ce08094b77eacd', 'wynnewrightralustian27@gmail.com', 'Savings', 'WYNNEWRIGH', '', 'RALUSTIAN', 'APAYAO,PHILIPPINES', 'Actor ', 'Male', '1980-09-13', '6899655702', 1, '', '2024-09-13 08:23:19', 'Single', 0, 0, 0, 'Inactive', '$', 'USA', 'Pennsylvania', '', '', '', '', NULL, '9090', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(65, '5eb2070cc20ed95fc79227b07c3d5f9a.jpg', 'IDCARD', '0', 1, '3322272249', 'Sam!', '34330323107246aca0ae0979f417a532', 'Kandinew57@gmail.com', 'Checking', 'Sam', 'Roland ', 'Heughan', '1322 Sharon Lane Apt.109 Sulphur Springs, TX. 75483', 'Actor ', 'Male', '1980-09-13', '44033485896', 1, '', '2024-09-13 08:27:29', 'Single', 0, 0, 0, 'Inactive', 'Â£', 'United Kingdom', 'City of London', '', '', '', '', NULL, '9080', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(66, 'FB_IMG_1726063567369.jpg', 'IDCARD', '0', 1, '8165091539', 'Sam', 'ee21d5f27a8401788147f6f6184ddb11', 'samuhaber45@cpav3.com', 'Checking', 'Sam', 'Heughan ', 'Roland ', '1322 Sharon Lane Apt.109 Sulphur Springs, TX. 75483', 'Actor ', 'Male', '1980-09-13', '19033485896', 1, '', '2024-09-13 11:33:41', 'Single', 0, 0, 0, 'Inactive', '$', 'United Kingdom', 'Liverpool', '', '', '', '', NULL, '8080', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(67, '980c9bf2b076f1328dd7f9ea9a74919a.jpg', 'IDCARD', '0', 1, '4000592280', 'Sam', 'c86d69d53c9ac4b4c59e8ccfdf2cc82a', 'samheughan.spirit@gmail.com', 'Checking', 'Sam', 'Heughan', 'Roland ', '1322 Sharon Lane Apt.109 Sulphur Springs, TX. 75483', 'Actor', 'Male', '1980-09-13', '19033485896', 1, '', '2024-09-13 12:08:51', 'Single', 0, 0, 0, 'Inactive', '$', 'USA', 'Arizona', '', '', '', '', NULL, '4040', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(68, 'FB_IMG_1726319035722.jpg', 'IDCARD', '0', 1, '9302389241', 'Sam10', 'e6f5a83a0ddea79f22a73e9bd64eaf23', 'samheughan1131@gmail.com', 'Checking', 'Sam', 'Roland ', 'Heughan ', '1322 Sharon Lane Apt.109 Sulphur Springs, TX. 75483', 'Actor ', 'Male', '1980-09-16', '19033485896', 1, '', '2024-09-15 23:36:46', 'Single', 0, 0, 0, 'Inactive', '$', 'United Kingdom', 'Harrow', '', '', '', '', NULL, '1910', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(69, 'Screenshot_2024-09-19-17-22-28-032_org.mozilla.firefox.jpg', 'IDCARD', '0', 1, '7662578968', 'Carl90', 'e807f1fcf82d132f9bb018ca6738a19f', 'ovierukky@gmail.com', 'Checking', 'Harry', 'Williams ', 'Carl', 'shake lane Florida united states ', 'Doctor ', 'Female', '1962-06-15', '36263633736', 1, '', '2024-09-19 23:26:40', 'Married', 0, 0, 0, 'Inactive', '$', 'USA', 'Florida', '', '', '', '', NULL, '9090', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(70, '20240926_211759.jpg', 'IDCARD', '0', 1, '0226336007', 'Miracle224', '485e08962247f00ece2ba362b9ba4f25', 'aigsbdwiw@gmail.com', 'Savings', 'Miraclw', 'Osagie', 'Gift', 'No 7 Annabel Close Ujoelen Extension', 'Sec bro', 'Male', '2024-09-25', '07043634297', 1, '', '2024-09-27 06:08:56', 'Single', 0, 0, 0, 'Inactive', '$', 'American Samoa', 'Rose Island', '', '', '', '', NULL, '2004', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(71, '909882ba-ac6f-4642-88be-8d703e6ce096.jpeg', 'IDCARD', '0', 1, '5916510430', 'Williams hochstein ', '4b048ed8a13d45d424e8789d2912d444', 'williamshochstein81@gmail.com', 'Offshore', 'Williams ', '', 'Hochstein ', 'Marker 239:Heritage Hill State Park ', 'Orthopedic surgeon ', 'Male', '1966-03-02', '7408015929', 1, '', '2024-10-02 12:20:27', 'Single', 0, 0, 0, 'Inactive', '$', 'USA', 'Wisconsin', '', '', '', '', NULL, '1966', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(72, '1727850304025.jpg', 'IDCARD', '0', 1, '0184274687', 'Pact', 'fbe82b93c071bedda31afded400cca52', 'clarkben2016@gmail.com', 'Savings', 'Preye', 'A', 'B', 'Ebis Mechanic Road Amarata ', 'Student', 'Male', '1977-10-12', '08165544860', 1, '', '2024-10-02 12:33:07', 'Single', 0, 0, 0, 'Inactive', '$', 'Nigeria', 'Bayelsa', '', '', '', '', NULL, '1234', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(73, 'images (2).jpeg', 'IDCARD', '0', 1, '6304008964', 'Pactful', 'e807f1fcf82d132f9bb018ca6738a19f', 'degamequest@gmail.com', 'Offshore', 'De', 'Game', 'Quest', 'Ebis Mechanic Road Amarata ', 'Student', 'Male', '1981-02-04', '07046782522', 1, '', '2024-10-02 12:53:10', 'Married', 0, 0, 0, 'Inactive', '$', 'Nigeria', 'Bayelsa', '', '', '', '', NULL, '1111', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(74, 'images (2).jpeg', 'IDCARD', '0', 1, '1459154561', 'Pactful', 'e807f1fcf82d132f9bb018ca6738a19f', 'degamequest@gmail.com', 'Offshore', 'De', 'Game', 'Quest', 'Ebis Mechanic Road Amarata ', 'Student', 'Male', '1981-02-04', '07046782522', 1, '', '2024-10-02 12:55:34', 'Married', 0, 0, 0, 'Inactive', '$', 'Nigeria', 'Bayelsa', '', '', '', '', NULL, '1111', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(75, 'IMG-20241006-WA0076.jpg', 'IDCARD', '0', 1, '2027621824', 'Lassy', 'ca7040e825643504e9de6b66ad84d1e7', 'ifeomachukwuesther@gmail.com', 'Checking', 'Mendy', 'Frame', 'Yusuf', 'Sarzy york', 'Engineer', 'Male', '1990-10-06', '08068171280', 1, '', '2024-10-06 18:59:59', 'Single', 0, 0, 0, 'Inactive', '$', 'Austria', 'Salzburg', '', '', '', '', NULL, '4444', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(76, 'receipt.png', 'IDCARD', '0', 1, '6923549170', 'bryte', 'e10adc3949ba59abbe56e057f20f883e', 'ombryte@gmail.com', 'Checking', 'Bryte', 'Test', 'David', 'malta', 'artise', 'Male', '2024-10-23', '12345678909', 1, '', '2024-10-06 20:40:44', 'Single', 0, 0, 0, 'Inactive', 'kr', 'Antigua and Barbuda', 'Barbuda', '', '', '', '', NULL, '1234', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(77, 'daughters_of_sindi-20241004-0001.jpg', 'IDCARD', '0', 1, '4034943434', 'Connie Fergeson ', '529a6d89708c2d69fa773bd8635311a6', 'conniefergesonteam@gmail.com', 'Savings', 'Team ', 'B', 'Connie ', 'Pertoria ', 'Banking ', 'Female', '2024-10-07', '09160068828 ', 1, '', '2024-10-07 08:41:47', 'Married', 0, 0, 0, 'Inactive', 'R', 'South Africa', 'Eastern Cape', '', '', '', '', NULL, '2121', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(78, 'FAC77995-819A-402A-9C32-D078D1DA6A28.jpeg', 'IDCARD', '0', 1, '1686829959', 'Stephen1122', '3e6374ac21d2118378eb59dcdc7ac90b', 'stephenkalu882@gmail.com', 'Savings', 'Stephen ', 'Jay ', 'Kalu ', 'Obele street ', 'Working ', 'Male', '2004-02-27', '08161735199', 1, '', '2024-10-10 19:30:16', 'Single', 0, 0, 0, 'Inactive', '$', 'Nigeria', 'Bayelsa', '', '', '', '', NULL, '1111', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(79, 'bitrunes-logo-black.png', 'IDCARD', '0', 1, '1001760867', 'robertguy', '1bbd886460827015e5d605ed44252251', 'roberttheethguy@gmail.com', 'Checking', 'Robert', 'Guy', 'Guy', '22 avenue', 'occupation', 'Male', '1980-03-12', '2324434353', 1, '', '2024-10-16 15:57:44', 'Married', 0, 0, 0, 'Inactive', '$', 'USA', 'Oregon', '', '', '', '', NULL, '2222', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(80, 'IMG_2026.jpeg', 'IDCARD', '0', 1, '2947058490', 'David', '764081ef2090aff75a8d3efca72f3a05', 'carlosibrahim5288@gmail.com', 'Savings', 'David', 'Hopper', 'Win', '47 W', 'Employe', 'Male', '1990-10-18', '+12136668099', 1, '', '2024-10-18 01:58:53', 'Married', 0, 0, 0, 'Inactive', '$', 'USA', 'New York', '', '', '', '', NULL, '1234', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL),
(81, 'David.png', 'IDCARD', '0', 1, '0542501589', 'lawansondav', '6558d49b99d4814c264f6195a8c1c3d0', 'daushepdavidlawal014@gmail.com', 'Savings', 'Daushep', 'David', 'Lawal', 'Bale Street Ayepe Moro Ile Ife North Osun State', 'Business Man', 'Male', '1996-04-14', '08169938825', 1, '', '2024-10-19 09:01:26', 'Single', 0, 0, 0, 'Inactive', '$', 'Nigeria', 'Abuja Federal Capital Territory', '', '', '', '', NULL, '1234', '', '0', 3, 'We stand with our friends and colleagues in Ukraine during this heinous assault on their freedom, their independence, and their lives. We are actively supporting our resilient team and are doing what we can to ensure their safety. We appreciate your patience. Today we are assisting in Live chat during the following timeframe: 9:00 AM- 5:00 PM EST | 14:00-22:00 UTC. Also, we are assisting in tickets 24/7', '50000', '50000', 'on', 'on', 'on', NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `admin`
--

CREATE TABLE `admin` (
  `id` int(11) NOT NULL,
  `uname` varchar(40) NOT NULL,
  `upass` varchar(40) NOT NULL,
  `email` varchar(100) NOT NULL,
  `verified_count` enum('Y','N') DEFAULT 'Y'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admin`
--

INSERT INTO `admin` (`id`, `uname`, `upass`, `email`, `verified_count`) VALUES
(1, 'Dr. John Smith', '123456', 'admin@mail.com', 'Y');

-- --------------------------------------------------------

--
-- Table structure for table `alerts`
--

CREATE TABLE `alerts` (
  `id` int(11) NOT NULL,
  `uname` varchar(40) NOT NULL,
  `amount` int(11) NOT NULL,
  `sender_name` varchar(40) NOT NULL,
  `type` varchar(10) NOT NULL,
  `remarks` varchar(100) NOT NULL,
  `date` varchar(20) NOT NULL,
  `time` varchar(20) NOT NULL,
  `email` varchar(255) NOT NULL,
  `statz` varchar(200) DEFAULT 'Successfull'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `alerts`
--

INSERT INTO `alerts` (`id`, `uname`, `amount`, `sender_name`, `type`, `remarks`, `date`, `time`, `email`, `statz`) VALUES
(196, 'abc', 199982, 'global', 'Credit', 'invoice', '12/12/2020', '12:11', '', 'Successfull'),
(197, 'abc', 2000, 'BUY SCRIPTS', 'Credit', 'fees', '2019-11-13', '02:55', '', 'Successfull'),
(198, '1776195644', 189000, 'Federal Reserve Account', 'Credit', 'Sale of Three Bars of Golds', '6/5/2022', '9;22', '', 'Successfull'),
(199, '8319493532', 2000, 'N/A', 'Credit', 'N/A', 'Eg,21/12/2019', '14:32', '', 'Successfull'),
(200, '5274007355', 1000, 'N/A', 'Credit', 'N/A', 'Eg,21/12/2019', '14:32', '', 'Successfull'),
(201, '1028907812', 500, 'Bank of London', '1', 'Credit Notification', '', 'Wire Transfer', '', 'Successfull'),
(202, '1028907812', 600, 'Bank of America', '1', 'Credit Notification', '09:08 AM 08 May 2024', 'Wire Transfer', '', 'Successfull'),
(203, '1028907812', 3500, 'Solomon Ordu', '1', 'payment for goods', '09:18 AM 24 May 2024', 'Wire Transfer', '', 'Successfull'),
(204, '5274007355', 700, 'SHELL LTD USA', '1', 'Contract payment', '09:32 AM 27 May 2023', 'Wire Transfer', '', 'Successfull'),
(205, '1028907812', 300, 'Solomon Ordu', '2', 'Payment For Service', '10:29 AM 27 May 2024', 'Wire Transfer', '', 'Successfull'),
(206, '1028907812', 300, 'hhshhsh', '2', 'ggsgsgsg', '10:33 AM 27 May 2024', 'Wire Transfer', '', 'Successfull'),
(207, '1028907812', 5000, 'hshhshsh', '2', 'aggagga', '10:37 AM 27 May 2024', 'Wire Transfer', '', 'Successfull'),
(208, '5226735225', 4850000, 'Cryptocurrency Business', '1', 'Cryptocurrency Investment Funding.', '05:21 PM 06 Feb 2022', 'Wire Transfer', '', 'Successfull'),
(209, '5226735225', 3000000, 'Collins Asghar', '1', 'Oil Business Investment Payment.', '01:32 PM 06 Mar 2023', 'Wire Transfer', '', 'Successfull'),
(210, '5226735225', 3000000, 'Anderson Antoni Properties', '1', 'Real Estate &amp; Properties Deals', '11:46 AM 06 Sep 2023', 'Wire Transfer', '', 'Successfull'),
(211, '5226735225', 6000000, 'TRANSELECTRICA ELECTRICITY TRANSMISSION ', '1', 'Transelectrica Electricity Transmission Company , first installment project payment', '06:05 PM 27 May 2024', 'Wire Transfer', '', 'Successfull'),
(212, '5238721053', 7000000, 'Captain', '1', 'Good payment .', '06:33 PM 06 Jun 2024', 'Wire Transfer', '', 'Successfull'),
(213, '2162394346', 4000, 'Ben wills', '1', 'Tax', '07:07 AM 07 Jun 2024', 'Wire Transfer', '', 'Successfull'),
(214, '8482906542', 2000000, 'Godfrey', '1', 'Good Use', '08:05 AM 07 Jun 2024', 'Wire Transfer', '', 'Successfull'),
(215, '5226735225', 5000000, 'Reversal', '1', 'Reversal', '10:55 PM 08 Jun 2024', 'Wire Transfer', '', 'Successfull'),
(216, '2338353761', 100, 'osaze', '1', '232', '11:44 AM 18 Jun 2024', 'Wire Transfer', '', 'Successfull'),
(217, '2338353761', 10, 'asddad', '2', 'sdfsdfsd', '12:00 PM 18 Jun 2024', 'Wire Transfer', '', 'Successfull'),
(218, '5274007355', 3455, 'admin', '1', 'dd', '09:49 AM 10 Aug 2024', 'Wire Transfer', '', 'Successfull'),
(219, '5274007355', 5000, 'admin', '1', 'top up', '08:45 AM 22 Jul 2024', 'Wire Transfer', '', 'Successfull'),
(220, '5274007355', 4543, 'admin', '1', 'g', '09:22 AM 29 Jul 2024', 'Wire Transfer', '', 'Successfull'),
(221, '5274007355', 345, 'admin', '1', 'j', '09:24 AM 01 Aug 2024', 'Wire Transfer', '', 'Successfull'),
(222, '5274007355', 345, 'admin', '1', 'j', '09:24 AM 01 Aug 2024', 'Wire Transfer', '', 'Successfull'),
(223, '5274007355', 345, 'admin', '1', 'j', '09:24 AM 01 Aug 2024', 'Wire Transfer', '', 'Successfull'),
(224, '5274007355', 345, 'admin', '1', 'j', '09:24 AM 01 Aug 2024', 'Wire Transfer', '', 'Successfull');

-- --------------------------------------------------------

--
-- Table structure for table `bank_settings`
--

CREATE TABLE `bank_settings` (
  `id` int(11) NOT NULL,
  `bank_site_name` varchar(255) NOT NULL,
  `bank_site_logo` varchar(255) NOT NULL,
  `bank_site_email` varchar(255) NOT NULL,
  `bank_site_phone` varchar(255) NOT NULL,
  `bank_site_address` varchar(255) NOT NULL,
  `bank_site_domain` varchar(255) NOT NULL,
  `loan_status` enum('on','off') DEFAULT 'on'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `bank_settings`
--

INSERT INTO `bank_settings` (`id`, `bank_site_name`, `bank_site_logo`, `bank_site_email`, `bank_site_phone`, `bank_site_address`, `bank_site_domain`, `loan_status`) VALUES
(1, 'Royal Stallion Savings', 'https://karamelhub.com.ng/skylark/public/Frontend/images/logo-blue.png', 'support@royalstallionsavings.com', '+1', 'Finland', 'https://royalstallionsavings.com', 'off');

-- --------------------------------------------------------

--
-- Table structure for table `beneficiary`
--

CREATE TABLE `beneficiary` (
  `id` int(11) NOT NULL,
  `uname` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `racc` varchar(255) NOT NULL,
  `rbank` varchar(255) NOT NULL,
  `rname` varchar(255) NOT NULL,
  `remail` varchar(255) NOT NULL,
  `rswift` varchar(255) NOT NULL,
  `iban` varchar(255) NOT NULL,
  `baddress` varchar(255) NOT NULL,
  `rcurrency` varchar(255) NOT NULL,
  `bdate` varchar(255) NOT NULL,
  `rtype` varchar(255) NOT NULL,
  `rcountry` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `beneficiary`
--

INSERT INTO `beneficiary` (`id`, `uname`, `email`, `racc`, `rbank`, `rname`, `remail`, `rswift`, `iban`, `baddress`, `rcurrency`, `bdate`, `rtype`, `rcountry`) VALUES
(22, 'Collins002', 'leeh88304@gmail.com', '62890183737', '0293739', 'McCaptain Light Hubs ', 'Hillaryzhong001', '6292799', '629298', 'Denmark ', '', '05:34 PM 06 Jun 2024', 'Beneficiary', ''),
(23, 'Collins002', 'leeh88304@gmail.com', '1608157182', 'Access ', 'David ', 'Hillaryzhong001@outlook.com', 'GD27102', '62829', 'New York ', '', '05:40 PM 06 Jun 2024', 'Beneficiary', ''),
(24, 'Collins002', 'leeh88304@gmail.com', '1245125678', 'Acces ', 'John ', 'Hillaryzhong001@outlook.com', '518289', '627299202719', 'New York ', '', '05:45 PM 06 Jun 2024', 'Beneficiary', ''),
(25, 'kingog2', 'osieberuky1@gmail.com', '81888882888', 'Chase bank ', 'Sound mind ', 'Sound22@gmail.com', 'Hahjjajajjj', '7177181888888', 'Usa', '', '06:10 PM 06 Jun 2024', 'Beneficiary', ''),
(28, 'Collins002', 'leeh88304@gmail.com', '1258109019', 'Access Bank ', 'Excess Yuan ', 'leeh88304@gmail.com', 'BGYU1234667', '80932571920', 'New York ', '', '08:38 PM 06 Jun 2024', 'Beneficiary', ''),
(30, 'Captain005', 'mylifemyworldmyparadise@gmail.com', '20916061821', 'Ziraat ', 'Charle Big ', 'Mccaptainlighthubs@gmail.com', 'BHOP12597190', '19928282919', 'New York ', '', '07:10 AM 07 Jun 2024', 'Beneficiary', ''),
(32, 'Hillaryzhong001', 'HillaryZhong001@outlook.com', '52112117271036', 'DANISH BANK', 'METAL HUBS ENERGY Ltd.', 'info@metalhubsenergy.com', '10112912113', '291612183', 'VENDERSGADE 75,1.SAL, 7000 , FREDERICIA, DENMARK.', '', '05:20 PM 08 Jun 2024', 'Beneficiary', ''),
(33, 'mike', 'funds12095@gmail.com', '12424234', 'payme', 'james owen', 'eee@gamil.com', '12423', '234234', 'errt3454', '', '10:38 AM 18 Jun 2024', 'Beneficiary', ''),
(35, 'user', 'brytedree@gmail.com', '8202728373', 'BANK OF AMERICA ( BOA)', 'Paul Gunter', 'alexgunter391@gmail.com', '7292722', '92727373', 'California Los Angeles ', '', '11:38 AM 25 Jul 2024', 'Beneficiary', '');

-- --------------------------------------------------------

--
-- Table structure for table `cheque`
--

CREATE TABLE `cheque` (
  `qid` int(11) NOT NULL,
  `amt` decimal(10,2) NOT NULL,
  `email` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `date` timestamp NULL DEFAULT current_timestamp(),
  `filename` varchar(255) NOT NULL,
  `filename2` varchar(255) NOT NULL,
  `status` varchar(50) DEFAULT 'Pending'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `cheque`
--

INSERT INTO `cheque` (`qid`, `amt`, `email`, `name`, `date`, `filename`, `filename2`, `status`) VALUES
(1, 200.00, 'digitalforestict@gmail.com', 'Digital Forest', '2024-05-28 10:33:41', 'logo-1.png', 'favicon-1.png', 'Pending');

-- --------------------------------------------------------

--
-- Table structure for table `crypto`
--

CREATE TABLE `crypto` (
  `cid` int(11) NOT NULL,
  `bal` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `acc_no` varchar(255) NOT NULL,
  `date` varchar(255) NOT NULL,
  `type` varchar(225) NOT NULL,
  `currency` varchar(255) NOT NULL,
  `address` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `crypto`
--

INSERT INTO `crypto` (`cid`, `bal`, `email`, `acc_no`, `date`, `type`, `currency`, `address`) VALUES
(5, '0.039649595019057', 'digitalforestict@gmail.com ', '1028907812 ', '12:56 PM 23 Jan 2023', 'Bitcoin', 'BTC', '38iHck85kZy2Vau98HJhfFGibQtxoCNMRb');

-- --------------------------------------------------------

--
-- Table structure for table `c_trans`
--

CREATE TABLE `c_trans` (
  `ctid` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `sw` varchar(255) NOT NULL,
  `rw` varchar(255) NOT NULL,
  `ctype` varchar(255) NOT NULL,
  `amt` varchar(225) NOT NULL,
  `status` varchar(255) NOT NULL,
  `date` varchar(255) NOT NULL,
  `ref` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `c_trans`
--

INSERT INTO `c_trans` (`ctid`, `email`, `sw`, `rw`, `ctype`, `amt`, `status`, `date`, `ref`) VALUES
(14, 'digitalforestict@gmail.com ', '38iHck85kZy2Vau98HJhfFGibQtxoCNMRb', '38iHck85kZy2Vau98HJhfFGibQtxoCNMRe', 'Bitcoin', '0.004', 'Successful', '12:48 PM 22 Jan 2023', '27174-30311'),
(15, 'digitalforestict@gmail.com ', 'SWAP', ' 38iHck85kZy2Vau98HJhfFGibQtxoCNMRb', 'SWAP', '1000', 'ON-HOLD', '12:58 PM 23 Jan 2023', '1019149');

-- --------------------------------------------------------

--
-- Table structure for table `deposit`
--

CREATE TABLE `deposit` (
  `did` int(11) NOT NULL,
  `amt` decimal(10,2) NOT NULL,
  `type` varchar(50) NOT NULL,
  `status` varchar(50) NOT NULL,
  `date` date NOT NULL,
  `email` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `deposit`
--

INSERT INTO `deposit` (`did`, `amt`, `type`, `status`, `date`, `email`) VALUES
(1, 200.00, 'Wire transfer', 'PENDING', '0000-00-00', 'digitalforestict@gmail.com'),
(2, 100.00, 'Wire transfer', 'PENDING', '0000-00-00', 'sound3502@gmail.com'),
(3, 100.00, 'Others', 'PENDING', '0000-00-00', 'sound3502@gmail.com'),
(4, 700.00, 'Paypal', 'PENDING', '0000-00-00', 'sound3502@gmail.com'),
(5, 700.00, 'Paypal', 'PENDING', '0000-00-00', 'sound3502@gmail.com'),
(6, 700.00, 'Moneygram', 'PENDING', '0000-00-00', 'sound3502@gmail.com'),
(7, 700.00, 'Moneygram', 'PENDING', '0000-00-00', 'sound3502@gmail.com'),
(8, 700.00, 'Paypal', 'PENDING', '0000-00-00', 'sound3502@gmail.com'),
(9, 700.00, 'Paypal', 'PENDING', '0000-00-00', 'sound3502@gmail.com'),
(10, 1000.00, 'Paypal', 'PENDING', '0000-00-00', 'funds12095@gmail.com'),
(11, 1000.00, 'Wire transfer', 'PENDING', '0000-00-00', 'funds12095@gmail.com'),
(12, 500.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(13, 500.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(14, 10000.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(15, 10000.00, 'Moneygram', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(16, 200000.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(17, 400.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(18, 1000.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(19, 1000.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(20, 500.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(21, 566.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(22, 2000.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(23, 5000.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(24, 100.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(25, 100.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(26, 250.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(27, 250.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(28, 10000.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(29, 1000.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(30, 1000.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(31, 1000.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(32, 500.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(33, 500.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(34, 500.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(35, 500.00, 'Moneygram', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(36, 100.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(37, 1000.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(38, 100.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(39, 100.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(40, 100.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(41, 1000000.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(42, 100.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(43, 100.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(44, 2000.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(45, 200.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(46, 500.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(47, 500.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(48, 500.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(49, 1000.00, 'Moneygram', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(50, 1000.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(51, 500.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(52, 100.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(53, 100.00, 'Moneygram', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(54, 100.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(55, 359000.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(56, 359000.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(57, 200.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(58, 100.00, 'Moneygram', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(59, 500.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(60, 99999999.99, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(61, 500.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(62, 500.00, 'Moneygram', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(63, 500.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(64, 7000.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(65, 55555.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(66, 55555.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(67, 8000.00, 'Moneygram', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(68, 100.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(69, 400.00, 'Moneygram', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(70, 400.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(71, 5009.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(72, 5009.00, 'Moneygram', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(73, 5009.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(74, 10000.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(75, 2500.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(76, 5000.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(77, 5000.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(78, 2000.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(79, 2000.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(80, 100.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(81, 1499.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(82, 3000.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(83, 3000.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(84, 1000.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(85, 1000.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(86, 400.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(87, 400.00, 'Moneygram', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(88, 1000.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(89, 300.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(90, 100000.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(91, 400.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(92, 200.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(93, 200.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(94, 59.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(95, 100.00, 'Moneygram', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(96, 100000.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(97, 5900.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(98, 100000.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(99, 100000.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(100, 500.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(101, 100000.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(102, 100000.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(103, 2000.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(104, 14000.00, 'Moneygram', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(105, 490.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(106, 5009.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(107, 5000.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(108, 500.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(109, 500.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(110, 200.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(111, 500.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(112, 500.00, 'Others', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(113, 400.00, 'Wire transfer', 'PENDING', '0000-00-00', 'brytedree@gmail.com'),
(114, 100.00, 'Paypal', 'PENDING', '0000-00-00', 'brytedree@gmail.com');

-- --------------------------------------------------------

--
-- Table structure for table `next_of_kin`
--

CREATE TABLE `next_of_kin` (
  `id` int(11) NOT NULL,
  `nname` varchar(255) NOT NULL,
  `nadd` varchar(255) NOT NULL,
  `nemail` varchar(255) NOT NULL,
  `nphone` varchar(255) NOT NULL,
  `bdate` varchar(255) NOT NULL,
  `uname` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `next_of_kin`
--

INSERT INTO `next_of_kin` (`id`, `nname`, `nadd`, `nemail`, `nphone`, `bdate`, `uname`) VALUES
(3, 'Emeka chris', '112 obosi', 'Enake@gmail.com', '73839939393', '12:00 PM 17 Sep 2021', '1028907812'),
(4, 'Emeka Okafor Njoku', '102 Awada road nkpor', 'abcemeka@gmail.com', '19292992921', '01:37 PM 25 Sep 2021', 'abc');

-- --------------------------------------------------------

--
-- Table structure for table `profile_photo`
--

CREATE TABLE `profile_photo` (
  `id` int(11) NOT NULL,
  `accno` varchar(255) NOT NULL,
  `filename` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `quick_loan`
--

CREATE TABLE `quick_loan` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `uname` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `loanamt` varchar(255) NOT NULL,
  `inter` varchar(255) NOT NULL,
  `dura` varchar(255) NOT NULL,
  `monthlypay` varchar(255) NOT NULL,
  `purpose` varchar(2550) NOT NULL,
  `balance` varchar(255) NOT NULL,
  `status` varchar(255) NOT NULL,
  `date` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `quick_loan`
--

INSERT INTO `quick_loan` (`id`, `name`, `uname`, `email`, `loanamt`, `inter`, `dura`, `monthlypay`, `purpose`, `balance`, `status`, `date`) VALUES
(1, 'Digital Forest', 'abc', 'digitalforestict@gmail.com', '8900', '6.00%', '7', '800', 'for car', '2145', 'ACTIVE', '03:43 PM 10 Apr 2022'),
(5, 'Digital Forest', 'abc', 'digitalforestict@gmail.com', '5444', '15.7', '14', '449.91', ' 4', '-1000', 'ACTIVE', '03:44 PM 13 Jan 2023'),
(6, 'James Wesh', 'Sound22', 'kingog6204@gmail.com', '2000', '15.7', '1', '2,314.00', 'bills', '2350.00', 'APPROVED', '10:26 AM 22 May 2024');

-- --------------------------------------------------------

--
-- Table structure for table `security_question`
--

CREATE TABLE `security_question` (
  `id` int(11) NOT NULL,
  `ans1` varchar(255) NOT NULL,
  `ans2` varchar(255) NOT NULL,
  `sdate` varchar(255) NOT NULL,
  `uname` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `security_question`
--

INSERT INTO `security_question` (`id`, `ans1`, `ans2`, `sdate`, `uname`) VALUES
(2, 'Honda Civic', 'Rose Royce Phantom', '08:29 AM 11 Jul 2021', 'abc');

-- --------------------------------------------------------

--
-- Table structure for table `s_account`
--

CREATE TABLE `s_account` (
  `id` int(11) NOT NULL,
  `macc_no` varchar(255) NOT NULL,
  `memail` varchar(255) NOT NULL,
  `phone` varchar(255) NOT NULL,
  `s_type` varchar(255) NOT NULL,
  `s_currency` varchar(255) NOT NULL,
  `sacc_no` varchar(255) NOT NULL,
  `s_bal` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `s_account`
--

INSERT INTO `s_account` (`id`, `macc_no`, `memail`, `phone`, `s_type`, `s_currency`, `sacc_no`, `s_bal`) VALUES
(7, '1028907812', 'marykimps5@gmail.com', '07084669068', 'Beneficiary Account', 'ALL', '5586262027', '1000'),
(8, '', '', '', 'Domicilary Account', '$', '9480632668', '0.00');

-- --------------------------------------------------------

--
-- Table structure for table `temp_account`
--

CREATE TABLE `temp_account` (
  `id` int(11) NOT NULL,
  `upass` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `type` varchar(100) NOT NULL,
  `fname` varchar(100) NOT NULL,
  `mname` varchar(100) NOT NULL,
  `lname` varchar(100) NOT NULL,
  `addr` varchar(100) NOT NULL,
  `work` varchar(100) NOT NULL,
  `sex` varchar(10) NOT NULL,
  `dob` varchar(30) NOT NULL,
  `ip` varchar(30) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `reg_date` timestamp NOT NULL DEFAULT current_timestamp(),
  `marry` varchar(20) NOT NULL,
  `currency` varchar(5) NOT NULL,
  `code` varchar(6) NOT NULL,
  `verify` enum('Y','N') DEFAULT 'N'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `temp_transfer`
--

CREATE TABLE `temp_transfer` (
  `id` int(11) NOT NULL,
  `email` varchar(40) DEFAULT NULL,
  `amount` varchar(20) DEFAULT NULL,
  `acc_no` varchar(300) NOT NULL,
  `acc_name` varchar(60) NOT NULL,
  `bank_name` varchar(40) NOT NULL,
  `swift` varchar(15) NOT NULL,
  `routing` varchar(20) NOT NULL,
  `type` varchar(20) NOT NULL,
  `remarks` text NOT NULL,
  `cout` varchar(1000) NOT NULL,
  `transtype` varchar(1000) NOT NULL,
  `date` timestamp(5) NOT NULL DEFAULT current_timestamp(5) ON UPDATE current_timestamp(5)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `temp_transfer`
--

INSERT INTO `temp_transfer` (`id`, `email`, `amount`, `acc_no`, `acc_name`, `bank_name`, `swift`, `routing`, `type`, `remarks`, `cout`, `transtype`, `date`) VALUES
(13, 'brytedree@gmail.com', '50', '324523453422', 'John mark', 'starway', 'TSOB827282', '03:04 PM 02 Jul 2024', '2', 'n', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-02 15:04:34.25099'),
(14, 'brytedree@gmail.com', '50', '324523453422', 'John mark', 'starway', 'TSOB827282', '03:04 PM 02 Jul 2024', '2', 'n', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-02 15:05:44.88272'),
(15, 'brytedree@gmail.com', '40', '23452354234', 'Steve Johns', 'swiftassets', 'FE44345555', '09:41 AM 03 Jul 2024', '2', 'h', 'califonia', 'Wire Transfer', '2024-07-03 09:46:45.14373'),
(16, 'brytedree@gmail.com', '40', '23452354234', 'Steve Johns', 'swiftassets', 'FE44345555', '09:53 AM 03 Jul 2024', '2', 'h', 'califonia', 'Wire Transfer', '2024-07-03 09:53:43.92933'),
(17, 'brytedree@gmail.com', '40', '23452354234', 'Steve Johns', 'swiftassets', 'FE44345555', '09:53 AM 03 Jul 2024', '2', 'h', 'califonia', 'Wire Transfer', '2024-07-03 09:55:43.04283'),
(18, 'brytedree@gmail.com', '40', '23452354234', 'Steve Johns', 'swiftassets', 'FE44345555', '09:53 AM 03 Jul 2024', '2', 'h', 'califonia', 'Wire Transfer', '2024-07-03 09:57:23.35255'),
(19, 'brytedree@gmail.com', '500', '23452353425', 'James rock', 'union creds', 'TSOB827282', '04:06 PM 03 Jul 2024', '2', 'y', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-03 16:07:45.07381'),
(20, 'brytedree@gmail.com', '500', '23452353425', 'James rock', 'union creds', 'TSOB827282', '04:09 PM 03 Jul 2024', '2', 'y', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-03 16:12:36.92556'),
(21, 'brytedree@gmail.com', '500', '23452353425', 'James rock', 'union creds', 'TSOB827282', '04:19 PM 03 Jul 2024', '2', 'y', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-03 16:20:34.77235'),
(22, 'brytedree@gmail.com', '500', '23452353425', 'James rock', 'union creds', 'TSOB827282', '04:25 PM 03 Jul 2024', '2', 'y', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-03 16:26:18.46885'),
(23, 'brytedree@gmail.com', '500', '23452353425', 'James rock', 'union creds', 'TSOB827282', '04:30 PM 03 Jul 2024', '2', 'y', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-03 16:30:27.84332'),
(24, 'brytedree@gmail.com', '10000', '7890455666', 'Promise', 'DEBank', '45445665455', '12:20 AM 07 Jul 2024', '2', 'Money sent and processed', '24 Desmond Close', 'Wire Transfer', '2024-07-07 00:20:15.55171'),
(25, 'brytedree@gmail.com', '1200', '5655566777', 'Promise', 'DEBBBANK', 'TSOB827282', '12:21 AM 07 Jul 2024', '2', 'Sent for the processing', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-07 00:21:28.61181'),
(26, 'brytedree@gmail.com', '500', '522117888', 'Young John', 'CapitalOne', 'Cgghjbgddfgv', '07:34 AM 08 Jul 2024', '2', 'For gun', '58 Dog Lane', 'Wire Transfer', '2024-07-08 07:35:34.11350'),
(27, 'brytedree@gmail.com', '100', '22333322322', 'Ultra', 'Unk babk', 'TSOB827282', '08:35 AM 08 Jul 2024', '2', 'Tf', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-08 08:35:50.80266'),
(28, 'brytedree@gmail.com', '10', '3456463456', 'Sarah Williams', 'union credit', 'EEE44444h123', '10:12 AM 08 Jul 2024', '2', 'Tesronal', 'Los angeles', 'Wire Transfer', '2024-07-08 10:13:03.77760'),
(29, 'brytedree@gmail.com', '200', '585477446', 'Willlll', 'Chase bank', '4746777gjvc', '11:20 AM 08 Jul 2024', '2', '', 'United States', 'Wire Transfer', '2024-07-08 11:21:05.44004'),
(30, 'brytedree@gmail.com', '500', '133584895', 'Milliat', 'Capitec', '2583538377', '03:51 PM 08 Jul 2024', '2', 'Bill', 'South Africa', 'Wire Transfer', '2024-07-08 15:52:04.12038'),
(31, 'brytedree@gmail.com', '10', '51991107310743', 'Nwigbo', 'Gghgvb', 'TSOB827282', '06:57 PM 08 Jul 2024', '2', 'Business', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-08 18:58:06.41823'),
(32, 'brytedree@gmail.com', '500000', '0050170444', 'Micheal oyebamiji', 'Stanbic Bank IBTC', '4555554445', '08:32 PM 08 Jul 2024', '2', 'Drop this money', 'Nigeria', 'Wire Transfer', '2024-07-08 20:33:11.94346'),
(33, 'brytedree@gmail.com', '1000', '0050170444', 'Oyebamiji Micheal', 'Stanbic Bank IBTC', 'TSOB827282', '08:36 PM 08 Jul 2024', '2', '4rre', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-08 20:36:22.65205'),
(34, 'brytedree@gmail.com', '500', '3456463456', 'Sarah Williams', 'union credit', 'EEE44444,ppp', '06:12 AM 09 Jul 2024', '2', '', 'Los angeles', 'Wire Transfer', '2024-07-09 06:12:51.43903'),
(35, 'brytedree@gmail.com', '80000', '938738883', 'Edward', 'Baroda', 'Hdhhhshu928', '08:06 AM 09 Jul 2024', '2', 'Fees', '# 728 Kalyan Nagar banglore', 'Wire Transfer', '2024-07-09 08:06:58.40764'),
(36, 'brytedree@gmail.com', '250', '848494988', 'Jerry buegrt', 'Sbiu banj', 'Yhhuy556666', '08:16 AM 09 Jul 2024', '2', 'Yes', 'Hdushs jjh', 'Wire Transfer', '2024-07-09 08:17:15.39268'),
(37, 'brytedree@gmail.com', '20000', '8900987654', 'Western', 'Wells Fargo', '6789TT668975', '10:12 AM 09 Jul 2024', '2', 'Contrast', 'Tennessee', 'Wire Transfer', '2024-07-09 10:13:00.08333'),
(38, 'brytedree@gmail.com', '200', '3456463456', 'Sarah Williams', 'union credit', 'EEE4444477', '11:04 AM 09 Jul 2024', '2', '', 'Los angeles', 'Wire Transfer', '2024-07-09 11:04:42.90204'),
(39, 'brytedree@gmail.com', '1000', '00000000', 'Elem bikas', 'Ella bank', 'TSOB827282', '07:49 PM 09 Jul 2024', '2', 'Hhhhhhh', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-09 19:49:35.60022'),
(40, 'brytedree@gmail.com', '400', '3534564356', 'matthew william', 'starway bank', 'TSOB827282', '07:27 AM 10 Jul 2024', '2', 'Payment for flight ticket', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-10 07:27:52.59289'),
(41, 'brytedree@gmail.com', '200', '3624656555', 'Josh Crafold', 'Union front savings', 'TY45434324', '07:35 AM 10 Jul 2024', '2', 'Passport registration', '34 manhattan close', 'Wire Transfer', '2024-07-10 07:35:57.01907'),
(42, 'brytedree@gmail.com', '', '', '', '', '', '01:06 PM 10 Jul 2024', '2', '', '', 'Wire Transfer', '2024-07-10 13:06:30.45740'),
(43, 'brytedree@gmail.com', '500', '9990009444556', 'Jkkgguui', 'Garner', 'Yuiioooooo', '08:47 PM 10 Jul 2024', '2', '', 'Jikkk', 'Wire Transfer', '2024-07-10 20:47:25.62042'),
(44, 'brytedree@gmail.com', '10000', '475139074321540', 'Miss Mathurin', 'Wells Fargo', 'TSOB827282', '09:46 PM 10 Jul 2024', '2', 'Safe', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-10 21:46:31.93791'),
(45, 'brytedree@gmail.com', '2000', '3456463456', 'Sarah Williams', 'union credit', 'EEE4444421', '10:42 PM 10 Jul 2024', '2', '', 'Los angeles', 'Wire Transfer', '2024-07-10 22:42:08.22136'),
(46, 'brytedree@gmail.com', '200', '3456463456', 'Sarah Williams', 'union credit', 'EEVbjihjij', '03:46 PM 11 Jul 2024', '2', '', 'Los angeles', 'Wire Transfer', '2024-07-11 15:46:17.89006'),
(47, 'brytedree@gmail.com', '3000', '00000000000', 'Bella sillas', 'Sterling Bank', 'TSOB827282', '06:10 PM 11 Jul 2024', '2', 'Paid', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-11 18:10:58.96711'),
(48, 'brytedree@gmail.com', '500000', '3040102722', 'Festus', 'Bank of America', 'TSOB827282', '11:05 PM 11 Jul 2024', '2', 'Purchase of goods and services .', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-11 23:06:49.80218'),
(49, 'brytedree@gmail.com', '1000', '0840461045', 'Paree bank', 'Zalash United bank', 'TSOB827282', '01:11 PM 12 Jul 2024', '2', 'Bills \r\nNetflix', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-12 13:12:08.06359'),
(50, 'brytedree@gmail.com', '12', '3456463456', 'Sarah Williams', 'union credit', '234errrt4r', '10:21 AM 14 Jul 2024', '2', 'paid', 'Los angeles', 'Wire Transfer', '2024-07-14 10:21:46.78945'),
(51, 'brytedree@gmail.com', '10000', '682828287226', 'Alfred', 'Eco bank plc', '7825616815', '02:07 PM 25 Jul 2024', '2', 'Tr', 'Switzerland', 'Wire Transfer', '2024-07-25 14:07:35.23824'),
(52, 'brytedree@gmail.com', '2000', '78998654', 'Angel', 'Ameris', 'TSOB827282', '01:59 PM 26 Jul 2024', '2', 'Upkeep', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-26 14:00:06.33603'),
(53, 'brytedree@gmail.com', '10000', '087456777', 'Thvbbb', 'Really', '@##Â£@##_#55', '07:24 AM 29 Jul 2024', '2', 'Cfggvv', 'Ragati Road, NHFI Building', 'Wire Transfer', '2024-07-29 07:24:28.02003'),
(54, 'brytedree@gmail.com', '125', '1234566666', 'How far bro', 'How bad is it', 'TSOB827282', '07:54 AM 29 Jul 2024', '2', 'Hj', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-29 07:55:22.13273'),
(55, 'brytedree@gmail.com', '50', '69384747484', 'Thsosn', 'Hdjdbdjdnddn', 'Ghdndndjdu', '09:20 AM 29 Jul 2024', '2', 'This is for you', '1 aiddn street of idwuomowina road off benin acuhi road', 'Wire Transfer', '2024-07-29 09:21:00.03033'),
(56, 'brytedree@gmail.com', '6000', '531002786006551', 'Kostadinova Velichka', 'Alpha Bank', 'TSOB827282', '04:30 PM 30 Jul 2024', '2', 'Bank transfer 30.07.2024', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-07-30 16:32:01.95833'),
(57, 'brytedree@gmail.com', '100', '355467459323', 'Jackson', 'United Bank', 'TSOB827282', '03:55 AM 01 Aug 2024', '2', 'sent', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-08-01 03:55:35.05026'),
(58, 'brytedree@gmail.com', '5800', '531002786006551', 'KOSTADINOVA VELICHKA TOY DIMITAR', 'ALPHA BANK', 'CRBAGRAAXXX', '09:49 AM 02 Aug 2024', '2', '', '', 'Wire Transfer', '2024-08-02 09:50:04.66749'),
(59, 'brytedree@gmail.com', '1000', '9052707245', 'Joshua', 'Monie point', 'TSOB827282', '09:21 AM 10 Aug 2024', '2', 'Sent', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-08-10 09:21:25.03126'),
(60, 'brytedree@gmail.com', '8988', '98654455', 'Hfhjjjj', 'Ghbghjjj', 'TSOB827282', '11:31 AM 10 Aug 2024', '2', 'Vb', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-08-10 11:31:53.75680'),
(61, 'brytedree@gmail.com', '50000', '72727727727', 'Rashid', 'bank  OF India', '16627727272727', '01:00 PM 15 Aug 2024', '2', '', '728, 7th Main Road', 'Wire Transfer', '2024-08-15 13:00:31.99848'),
(62, 'brytedree@gmail.com', '2000', '798976568', 'rICHARD', 'BARODA', 'TUJHHJKL988', '05:42 PM 19 Aug 2024', '2', 'FEES', '728, 7th Main Road', 'Wire Transfer', '2024-08-19 17:42:35.54925'),
(63, 'brytedree@gmail.com', '123', '3425243534', 'ray ray', 'starunion', 'TSOB827282', '03:04 PM 22 Aug 2024', '2', 'd', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-08-22 15:06:14.82816'),
(64, 'brytedree@gmail.com', '4100', '89537250864', 'Raj Kumar', 'State Bank Of India', 'U753896F961', '08:19 AM 29 Aug 2024', '2', 'Business\'s', 'India New Delhi', 'Wire Transfer', '2024-08-29 08:19:45.61651'),
(65, 'brytedree@gmail.com', '10000', '13456457', 'testtt', 'test bank', 'TSOB827282', '10:28 AM 29 Aug 2024', '2', 'wfrfwr', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-08-29 10:28:31.46407'),
(66, 'brytedree@gmail.com', '200', '1234567890', 'Testing', 'Testing', 'TSOB827282', '11:15 AM 29 Aug 2024', '2', 'Testing', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-08-29 11:15:58.64670'),
(67, 'brytedree@gmail.com', '500', '863838262', 'Goodsy', 'Chase bank', 'Swiftcode123', '03:05 AM 05 Sep 2024', '2', 'Paid', 'California', 'Wire Transfer', '2024-09-05 03:05:53.29636'),
(68, 'brytedree@gmail.com', '500', '863628288', 'Goodsy', 'Chase bank', 'TSOB827282', '03:07 AM 05 Sep 2024', '2', 'Paid', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-09-05 03:07:30.79417'),
(69, 'brytedree@gmail.com', '3838', '8485957384', 'Stanley Obasi', 'CitiBank', '674338423w', '02:26 PM 13 Sep 2024', '2', '', 'Dubai', 'Wire Transfer', '2024-09-13 14:26:20.94697'),
(70, 'brytedree@gmail.com', '100', '2345545667', 'Chase Bank', 'Peterson', 'TSOB827282', '11:22 AM 14 Sep 2024', '2', 'Send', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-09-14 11:22:30.16378'),
(71, 'brytedree@gmail.com', '1000', '1234567890', 'skybbnkk', 'Cy bnnk', 'TSOB827282', '03:20 PM 27 Sep 2024', '2', 'shopping', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-09-27 15:20:43.74393'),
(72, 'brytedree@gmail.com', '2000', '6668888877', 'Hfhjikgf', 'Ggjjgdd', 'TSOB827282', '01:47 PM 02 Oct 2024', '2', 'Ghjjffhh', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-10-02 13:47:59.55164'),
(73, 'brytedree@gmail.com', '500', '0199192929', 'Nobody', 'Allison', '123456908575', '10:59 AM 06 Oct 2024', '2', 'Payment', 'Newton', 'Wire Transfer', '2024-10-06 10:59:55.41423'),
(74, 'brytedree@gmail.com', '50000', '2504052601', 'Rodriguez Cordova', 'Chase Bank', 'TSOB827282', '05:08 AM 13 Oct 2024', '2', 'For your son', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki', 'Wire Transfer', '2024-10-13 05:10:50.02282'),
(75, 'brytedree@gmail.com', '900', '9999999999', 'hjiuihu', 'iuiunu', '9999999999', '05:25 AM 13 Oct 2024', '2', 'ijhj', 'iuiubi', 'Wire Transfer', '2024-10-13 05:26:00.60721'),
(76, 'brytedree@gmail.com', '100', '0123456789', 'BulnaBro', 'Astashore', 'H997520150', '10:56 AM 21 Oct 2024', '2', 'Tip', 'Drift', 'Wire Transfer', '2024-10-21 10:57:00.85842');

-- --------------------------------------------------------

--
-- Table structure for table `ticket`
--

CREATE TABLE `ticket` (
  `id` int(11) NOT NULL,
  `tc` int(11) NOT NULL,
  `sender_name` varchar(40) NOT NULL,
  `mail` varchar(40) DEFAULT NULL,
  `subject` varchar(100) NOT NULL,
  `msg` varchar(1000) NOT NULL,
  `status` enum('Pending','Replied') DEFAULT 'Pending',
  `date` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `ticket`
--

INSERT INTO `ticket` (`id`, `tc`, `sender_name`, `mail`, `subject`, `msg`, `status`, `date`) VALUES
(99, 57074, 'Digital', NULL, 'AWAITING VERIFICATION', 'HELLO BROTHER', 'Pending', '2022-04-05 10:15:43'),
(100, 35244, 'Digital', NULL, 'BANDWIDTH ISSUES', 'gee', 'Pending', '2023-03-06 19:14:38'),
(101, 99027, 'Digital', NULL, 'hi', 'just a test', 'Pending', '2023-03-06 20:56:48'),
(102, 48283, 'Digital Forest', NULL, 'tstts', 'aja', 'Pending', '2024-05-28 10:34:42');

-- --------------------------------------------------------

--
-- Table structure for table `transfer`
--

CREATE TABLE `transfer` (
  `id` int(11) NOT NULL,
  `amount` varchar(100) NOT NULL,
  `bank_name` varchar(40) NOT NULL,
  `acc_name` varchar(100) NOT NULL,
  `transtype` varchar(1000) NOT NULL,
  `acc_no` varchar(20) NOT NULL,
  `type` tinyint(4) NOT NULL,
  `swift` varchar(100) NOT NULL,
  `routing` varchar(100) NOT NULL,
  `remarks` varchar(500) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `status` enum('Failed','Successful','Pending','On-hold','Cancelled','Processing...') CHARACTER SET utf8mb4 COLLATE utf8mb4_swedish_ci DEFAULT 'Processing...',
  `date` timestamp(5) NOT NULL DEFAULT '0000-00-00 00:00:00.00000' ON UPDATE current_timestamp(5),
  `cout` varchar(1000) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `transfer`
--

INSERT INTO `transfer` (`id`, `amount`, `bank_name`, `acc_name`, `transtype`, `acc_no`, `type`, `swift`, `routing`, `remarks`, `email`, `status`, `date`, `cout`) VALUES
(200, '4850000', 'BOA', 'Cryptocurrency Business', 'Wire Transfer', '6207601218', 1, '', '05:21 PM 06 Feb 2022', 'Cryptocurrency Investment Funding.', 'hillaryzhong001@outlook.com', 'Successful', '0000-00-00 00:00:00.00000', 'New York'),
(201, '3000000', 'RIYAD BANK', 'Collins Asghar', 'Wire Transfer', '6576201917', 1, '', '01:32 PM 06 Mar 2023', 'Oil Business Investment Payment.', 'hillaryzhong001@outlook.com', 'Successful', '0000-00-00 00:00:00.00000', 'RIYADH SAUDI ARABIA.'),
(202, '3000000', 'PKO Bank', 'Anderson Antoni Properties', 'Wire Transfer', '6397637012', 1, '', '11:46 AM 06 Sep 2023', 'Real Estate &amp; Properties Deals', 'hillaryzhong001@outlook.com', 'Successful', '0000-00-00 00:00:00.00000', 'Warsaw'),
(203, '6000000', 'Københavns Andelskasse Bank', 'TRANSELECTRICA ELECTRICITY TRANSMISSION COMPANY', 'Wire Transfer', '007812689', 1, '', '06:05 PM 27 May 2024', 'Transelectrica Electricity Transmission Company , first installment project payment', 'hillaryzhong001@outlook.com', 'Successful', '0000-00-00 00:00:00.00000', 'Copenhagen Denmark'),
(225, '1000000', 'DANISH BANK', 'METAL HUBS ENERGY Ltd.', 'Wire Transfer', '52112117271036', 0, '10112912113', '05:54 PM 08 Jun 2024', 'Business Use', 'HillaryZhong001@outlook.com', 'Successful', '0000-00-00 00:00:00.00000', 'VENDERSGADE 75,1.SAL, 7000 , FREDERICIA, DENMARK.'),
(226, '1000000', 'DANISH BANK', 'METAL HUBS ENERGY Ltd.', 'Wire Transfer', '52112117271036', 0, '10112912113', '06:20 PM 08 Jun 2024', 'Business Use', 'HillaryZhong001@outlook.com', 'Successful', '0000-00-00 00:00:00.00000', 'VENDERSGADE 75,1.SAL, 7000 , FREDERICIA, DENMARK.'),
(227, '750000', 'DANISH BANK', 'METAL HUBS ENERGY Ltd.', 'Wire Transfer', '52112117271036', 0, '10112912113', '06:28 PM 08 Jun 2024', 'Business Use. ', 'HillaryZhong001@outlook.com', 'Successful', '0000-00-00 00:00:00.00000', 'VENDERSGADE 75,1.SAL, 7000 , FREDERICIA, DENMARK.'),
(229, '100', 'invest', 'osaze', 'Wire Transfer', '32423', 1, '', '11:44 AM 18 Jun 2024', '232', 'funds12095@gmail.com', 'Successful', '0000-00-00 00:00:00.00000', '2323'),
(230, '10', 'zxczxc', 'asddad', 'Wire Transfer', '43223', 2, '', '12:00 PM 18 Jun 2024', 'sdfsdfsd', 'funds12095@gmail.com', 'Successful', '0000-00-00 00:00:00.00000', 'sdfsdsdf'),
(231, '50', 'starway', 'John mark', 'Wire Transfer', '324523453422', 2, 'TSOB827282', '03:25 PM 02 Jul 2024', 'n', 'brytedree@gmail.com', 'Processing...', '0000-00-00 00:00:00.00000', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki  '),
(232, '50', 'starway', 'John mark', 'Wire Transfer', '324523453422', 2, 'TSOB827282', '03:25 PM 02 Jul 2024', 'n', 'brytedree@gmail.com', 'Processing...', '0000-00-00 00:00:00.00000', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki  '),
(233, '40', 'swiftassets', 'Steve Johns', 'Wire Transfer', '23452354234', 0, 'FE44345555', '09:57 AM 03 Jul 2024', 'h', 'brytedree@gmail.com', 'Successful', '0000-00-00 00:00:00.00000', 'califonia'),
(234, '3455', 'union fornt', 'admin', 'Wire Transfer', '234534253425', 1, '', '09:49 AM 10 Aug 2024', 'dd', 'brytedree@gmail.com', 'Successful', '0000-00-00 00:00:00.00000', 'dd'),
(235, '400', 'starway bank', 'matthew william', 'Wire Transfer', '3534564356', 0, 'TSOB827282', '07:27 AM 10 Jul 2024', 'Payment for flight ticket', 'brytedree@gmail.com', 'Successful', '2022-04-10 01:30:43.00000', '8810 Erdman Crest\r\nSouth Savo, PieksÃ¤mÃ¤ki sub-region, PieksÃ¤mÃ¤ki '),
(236, '200', 'Union front savings', 'Josh Crafold', 'Wire Transfer', '3624656555', 0, 'TY45434324', '07:35 AM 10 Jul 2024', 'Passport registration', 'brytedree@gmail.com', 'On-hold', '0000-00-00 00:00:00.00000', '34 manhattan close'),
(237, '5000', 'union fornt', 'admin', 'Wire Transfer', '5634564536453', 1, '', '08:45 AM 22 Jul 2024', 'top up', 'brytedree@gmail.com', 'Successful', '0000-00-00 00:00:00.00000', 'california'),
(238, '4543', 'union fornt', 'admin', 'Wire Transfer', '34563456346345', 1, '', '09:22 AM 29 Jul 2024', 'g', 'brytedree@gmail.com', 'Successful', '0000-00-00 00:00:00.00000', 'fffff'),
(239, '345', 'union fornt', 'admin', 'Wire Transfer', '4535345345', 1, '', '09:24 AM 01 Aug 2024', 'j', 'brytedree@gmail.com', 'Successful', '0000-00-00 00:00:00.00000', 'dd'),
(240, '345', 'union fornt', 'admin', 'Wire Transfer', '4535345345', 1, '', '09:24 AM 01 Aug 2024', 'j', 'brytedree@gmail.com', 'Successful', '0000-00-00 00:00:00.00000', 'dd'),
(241, '345', 'union fornt', 'admin', 'Wire Transfer', '4535345345', 1, '', '09:24 AM 01 Aug 2024', 'j', 'brytedree@gmail.com', 'Successful', '0000-00-00 00:00:00.00000', 'dd'),
(242, '345', 'union fornt', 'admin', 'Wire Transfer', '4535345345', 1, '', '09:24 AM 01 Aug 2024', 'j', 'brytedree@gmail.com', 'Successful', '0000-00-00 00:00:00.00000', 'dd'),
(243, '50', '', 'Thsosn', 'Wire Transfer', '69384747484', 0, 'Ghdndndjdu', '09:21 AM 29 Jul 2024', 'This is for you', 'brytedree@gmail.com', 'Pending', '0000-00-00 00:00:00.00000', '1 aiddn street of idwuomowina road off benin acuhi road'),
(244, '500', 'Allison', 'Nobody', 'Wire Transfer', '0199192929', 2, '123456908575', '10:59 AM 06 Oct 2024', 'Payment', 'brytedree@gmail.com', 'Processing...', '0000-00-00 00:00:00.00000', 'Newton');

-- --------------------------------------------------------

--
-- Table structure for table `virtual_card`
--

CREATE TABLE `virtual_card` (
  `id` int(11) NOT NULL,
  `uname` varchar(255) NOT NULL,
  `acc_no` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `card_no` varchar(255) NOT NULL,
  `exp` varchar(255) NOT NULL,
  `cvv` varchar(255) NOT NULL,
  `card_type` varchar(255) NOT NULL,
  `card_status` enum('active','inactive') NOT NULL DEFAULT 'active',
  `card_bal` varchar(255) NOT NULL,
  `card_date` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `virtual_card`
--

INSERT INTO `virtual_card` (`id`, `uname`, `acc_no`, `name`, `email`, `card_no`, `exp`, `cvv`, `card_type`, `card_status`, `card_bal`, `card_date`) VALUES
(52, 'Sound22', '8319493532', ' James  Wesh', 'kingog6204@gmail.com', '4316 4305 5411 4558', ' 05/2025', '151', 'VIRTUAL', 'active', '500', '01:21 PM 22 May 2024'),
(59, 'abc', '1028907812', 'Digital Forest', 'digitalforestict@gmail.com', '4316 4379 5411 3651', ' 05/2025', '308', 'VIRTUAL', 'active', '5000.00', '09:56 PM 27 May 2024'),
(60, 'sound2', '5274007355', 'Sound Cloud', 'sound3502@gmail.com', '4316 6617 5411 2131', ' 05/2025', '235', 'VIRTUAL', 'active', '100', '11:47 PM 27 May 2024'),
(61, 'Collins002', '5238721053', 'Collins  Lee ', 'leeh88304@gmail.com', '4316 4175 5411 3303', ' 06/2025', '327', 'VIRTUAL', 'inactive', '0.00', '06:45 PM 06 Jun 2024'),
(62, 'Hillaryzhong001', '5226735225', 'HILLARY ZHONG', 'hillaryzhong001@outlook.com', '4316 4277 5411 3221', ' 06/2025', '284', 'VIRTUAL', 'active', '0.00', '09:28 AM 07 Jun 2024'),
(63, 'Hillaryzhong001', '5226735225', 'HILLARY ZHONG', 'Hillaryzhong7@gmail.com', '4316 6549 5411 5089', ' 06/2025', '524', 'VIRTUAL', 'active', '0.00', '08:46 PM 07 Jun 2024'),
(65, 'user', '5274007355', '               Gunter paul', 'brytedree@gmail.com', '4316 7146 5411 7020', ' 10/2025', '605', 'VIRTUAL', 'active', '6000', '11:23 AM 23 Oct 2024');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `account`
--
ALTER TABLE `account`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `admin`
--
ALTER TABLE `admin`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `alerts`
--
ALTER TABLE `alerts`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `bank_settings`
--
ALTER TABLE `bank_settings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `beneficiary`
--
ALTER TABLE `beneficiary`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `cheque`
--
ALTER TABLE `cheque`
  ADD PRIMARY KEY (`qid`);

--
-- Indexes for table `crypto`
--
ALTER TABLE `crypto`
  ADD PRIMARY KEY (`cid`);

--
-- Indexes for table `c_trans`
--
ALTER TABLE `c_trans`
  ADD PRIMARY KEY (`ctid`);

--
-- Indexes for table `deposit`
--
ALTER TABLE `deposit`
  ADD PRIMARY KEY (`did`);

--
-- Indexes for table `next_of_kin`
--
ALTER TABLE `next_of_kin`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `profile_photo`
--
ALTER TABLE `profile_photo`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `quick_loan`
--
ALTER TABLE `quick_loan`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `security_question`
--
ALTER TABLE `security_question`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `s_account`
--
ALTER TABLE `s_account`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `temp_account`
--
ALTER TABLE `temp_account`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `temp_transfer`
--
ALTER TABLE `temp_transfer`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `ticket`
--
ALTER TABLE `ticket`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `transfer`
--
ALTER TABLE `transfer`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `virtual_card`
--
ALTER TABLE `virtual_card`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `account`
--
ALTER TABLE `account`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=82;

--
-- AUTO_INCREMENT for table `admin`
--
ALTER TABLE `admin`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `alerts`
--
ALTER TABLE `alerts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=225;

--
-- AUTO_INCREMENT for table `bank_settings`
--
ALTER TABLE `bank_settings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `beneficiary`
--
ALTER TABLE `beneficiary`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=36;

--
-- AUTO_INCREMENT for table `cheque`
--
ALTER TABLE `cheque`
  MODIFY `qid` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `crypto`
--
ALTER TABLE `crypto`
  MODIFY `cid` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `c_trans`
--
ALTER TABLE `c_trans`
  MODIFY `ctid` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `deposit`
--
ALTER TABLE `deposit`
  MODIFY `did` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=115;

--
-- AUTO_INCREMENT for table `next_of_kin`
--
ALTER TABLE `next_of_kin`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `profile_photo`
--
ALTER TABLE `profile_photo`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `quick_loan`
--
ALTER TABLE `quick_loan`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `security_question`
--
ALTER TABLE `security_question`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `s_account`
--
ALTER TABLE `s_account`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `temp_account`
--
ALTER TABLE `temp_account`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `temp_transfer`
--
ALTER TABLE `temp_transfer`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=77;

--
-- AUTO_INCREMENT for table `ticket`
--
ALTER TABLE `ticket`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=103;

--
-- AUTO_INCREMENT for table `transfer`
--
ALTER TABLE `transfer`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=245;

--
-- AUTO_INCREMENT for table `virtual_card`
--
ALTER TABLE `virtual_card`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=66;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
