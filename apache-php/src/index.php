<?php

declare(strict_types=1);

require_once 'flight/Flight.php';

Flight::route('/', function() {
    Flight::render('login');
});


Flight::route('/test-db', function () {
    $host = 'db';
    $port = 5432;
    $dbname = 'mydb';
    $user = 'postgres';
    $pass = 'postgres';

    // Connexion BDD
    $link = pg_connect("host=$host port=$port dbname=$dbname user=$user password=$pass");

    $sql = "SELECT * FROM points";
    $query = pg_query($link, $sql);
    $results = pg_fetch_all($query);
    Flight::json($results);
});


// Flight::route('GET /login', function () {
//     if(isset($_GET['log'])){
//         $_SESSION = [];
//         Flight::render('login');
//     }
//     elseif(isset($_SESSION['user'])){
//         $u = $_SESSION['user'];
//         //$p = $_SESSION['pass'];
//         //Flight::render('login', ['user' => $u, 'mdp' => $p]);
//         Flight::render('login', ['user' => $u]);
//     }else{
//         Flight::render('login');
//     }
// });

// Flight::route('POST /login', function () {
//     $_SESSION = $_POST;
//     $u = $_SESSION['user'];
//     //$p = $_SESSION['pass'];
//     Flight::render('login', ['user' => $u]);
//     //Flight::render('login', ['user' => $u, 'mdp' => $p]);
// });

// Flight::route('/logout', function() {
//     $_SESSION = [];
//     Flight::render('login');
// });

Flight::route('GET /', function () {
    Flight::render('login'); 
});


Flight::route('POST /login', function () {
    $user = trim(Flight::request()->data->user ?? '');

    if ($user === '') {
        Flight::halt(400, 'Nom d\'utilisateur manquant');
    }

    $_SESSION['user'] = $user;

    Flight::json(['user' => $user]);
});

Flight::route('GET /map', function () {
    if (!isset($_SESSION['user'])) {
        Flight::redirect('/'); // pas connecté : retour à l'accueil
        return;
    }
    Flight::render('map', ['user' => $_SESSION['user']]); // views/map.php
});



Flight::start();

?>