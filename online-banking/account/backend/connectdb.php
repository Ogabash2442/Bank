<?php

class Database
{
    private $host;
    private $port;
    private $db_name;
    private $username;
    private $password;
    public $conn;

    public function __construct()
    {
        $this->host     = getenv('DB_HOST')     ?: 'db.fr-roub1.bengt.wasmernet.com';
        $this->port     = getenv('DB_PORT')     ?: '20184';
        $this->username = getenv('DB_USER')     ?: 'user_17a776b2';
        $this->password = getenv('DB_PASSWORD') ?: 'pw_IloE8GFCPD7aJLi71v801n0WM4rCS5I1';
        $this->db_name   = getenv('DB_NAME')     ?: 'db_988344c6';
    }

    public function dbConnection()
    {
        $this->conn = null;
        try
        {
            $this->conn = new PDO("mysql:host=" . $this->host . ";port=" . $this->port . ";dbname=" . $this->db_name, $this->username, $this->password);
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        }
        catch(PDOException $exception)
        {
            echo "Connection error: " . $exception->getMessage();
        }

        return $this->conn;
    }
}

// Global Credentials Assignment
$DB_host = getenv('DB_HOST')     ?: 'db.fr-roub1.bengt.wasmernet.com';
$DB_port = getenv('DB_PORT')     ?: '20184';
$DB_user = getenv('DB_USER')     ?: 'user_17a776b2';
$DB_pass = getenv('DB_PASSWORD') ?: 'pw_IloE8GFCPD7aJLi71v801n0WM4rCS5I1';
$DB_name = getenv('DB_NAME')     ?: 'db_988344c6';

// Alias for secondary variable structures used in the script
$host     = $DB_host;
$database = $DB_name;
$username = $DB_user;
$password = $DB_pass;

/* Procedural MySQLi connection with Wasmer Port */
$connection = mysqli_connect($DB_host, $DB_user, $DB_pass, $DB_name, (int)$DB_port);
if (!$connection){
    die("Database Connection Failed: " . mysqli_connect_error());
}

// Site Settings
$site_title   = getenv('SITE_TITLE')  ?: 'SkyLark';
$domain       = getenv('SITE_DOMAIN') ?: 'https://karamelhub.com.ng/skylark';
$site_address = '8810 Erdman Crest South Savo, Pieksämäki sub-region, Pieksämäki';
$site_country = 'Finland';
$site_phone   = '+358-(042)-394-7756';
$site_email   = getenv('SITE_EMAIL')  ?: 'support@karamelhub.com.ng'; 

// Theme Color Settings
$tab  = '#5469b0'; 
$font = 'white';

/* Procedural PDO Connection ($DB_con) */
try
{
    $DB_con = new PDO("mysql:host={$DB_host};port={$DB_port};dbname={$DB_name}", $DB_user, $DB_pass);
    $DB_con->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
}
catch(PDOException $e)
{
    echo "Connection error: " . $e->getMessage();
}

?>