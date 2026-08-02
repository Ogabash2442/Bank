<?php

/* Database credentials read from Wasmer Environment Variables */
define('DB_SERVER',   getenv('DB_HOST')     ?: 'db.fr-roub1.bengt.wasmernet.com');
define('DB_PORT',     getenv('DB_PORT')     ?: '20184');
define('DB_USERNAME', getenv('DB_USER')     ?: 'user_17a776b2');
define('DB_PASSWORD', getenv('DB_PASSWORD') ?: 'pw_IloE8GFCPD7aJLi71v801n0WM4rCS5I1');
define('DB_NAME',     getenv('DB_NAME')     ?: 'db_988344c6');

// Map legacy variables
$host     = DB_SERVER;
$database = DB_NAME;
$username = DB_USERNAME;
$password = DB_PASSWORD;

// ONLINE BANKING DATA SETTINGS
$site_title   = getenv('SITE_TITLE')   ?: 'SkyLark';
$domain       = getenv('SITE_DOMAIN')  ?: 'https://karamelhub.com.ng/skylark';
$site_address = '8810 Erdman Crest South Savo, Pieksämäki sub-region, Pieksämäki';
$site_country = 'Finland';
$site_phone   = '+358-(042)-394-7756';
$site_email   = getenv('SITE_EMAIL')   ?: 'support@karamelhub.com.ng'; 
$live_chat_id = ''; 

// THEME COLOR SETTINGS
$tab         = '#0000FF'; 
$font        = 'white';
$page_loader = '#0000FF';

// PAYMENT SETTINGS
$btc = 'contact support';
$wu  = 'Contact Customer Service';
$mg  = 'Contact Customer Service';

$bank_name  = '';
$bank_addr  = '';
$acc        = ''; 
$accname    = ''; 
$site_swift = 'TSOB827282'; 
$rout       = ''; 

class Database
{
    public $conn;
     
    public function dbConnection()
    {
        $this->conn = null;    
        try
        {
            $this->conn = new PDO("mysql:host=" . DB_SERVER . ";port=" . DB_PORT . ";dbname=" . DB_NAME, DB_USERNAME, DB_PASSWORD);
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);    
        }
        catch(PDOException $exception)
        {
            echo "Connection error: " . $exception->getMessage();
        }
         
        return $this->conn;
    }
}

/* Attempt to connect to MySQL database */
$connection = mysqli_connect(DB_SERVER, DB_USERNAME, DB_PASSWORD, DB_NAME, (int)DB_PORT);
 
// Check connection
if($connection === false){
    die("ERROR: Could not connect. " . mysqli_connect_error());
}

?>