<?php

declare(strict_types=1);

session_start(); 

require_once 'flight/Flight.php';

Flight::register('db', PDO::class, [
    'pgsql:host=db;port=5432;dbname=mydb',
    'postgres',
    'postgres',
    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
]);

const SELECT_OBJET = "
    SELECT json_build_object(
        'id', p.id,
        'name', p.name,
        'image', p.image,
        'taille', p.taille,
        'geom', ST_AsGeoJSON(ST_Transform(p.geom, 4326))::json
    ) AS objet
    FROM points p
";

function envoyerObjet($id) {
    if (filter_var($id, FILTER_VALIDATE_INT) === false) {
        Flight::json(['erreur' => 'Identifiant invalide'], 400);
        return;
    }
    $req = Flight::db()->prepare(SELECT_OBJET . " WHERE p.id = :id");
    $req->execute(['id' => $id]);
    $json = $req->fetchColumn();

    if ($json === false) {
        Flight::json(['erreur' => 'Objet introuvable'], 404);
        return;
    }
    Flight::json(json_decode($json));
}

Flight::route('GET /api/objets', function () {
    $id = Flight::request()->query['id'];
    if ($id !== null) {
        envoyerObjet($id);
        return;
    }
    $req = Flight::db()->query(SELECT_OBJET . " WHERE p.depart ORDER BY p.id");
    Flight::json(array_map('json_decode', $req->fetchAll(PDO::FETCH_COLUMN)));
});

Flight::route('GET /api/objets/@id', function ($id) {
    envoyerObjet($id);
});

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


/*Flight::route('POST /scores', function () {
    $data   = Flight::request()->data;
    $nom = trim($data->nom ?? '');
    $temps  = filter_var($data->temps, FILTER_VALIDATE_INT);

    if ($nom === '' || mb_strlen($nom) > 30 || $temps === false || $temps < 0) {
        Flight::json(['erreur' => 'Données invalides'], 400);
        return;
    }

    $score = max(0, 600 - $temps);
    if (!empty($data->triche)) {
        $score = intdiv($score, 2);
    }

    $req = Flight::db()->prepare(
        'INSERT INTO scores (nom, score) VALUES (:nom, :score)'
    );
    $req->execute(['nom' => $nom, 'score' => $score]);

    Flight::json(['score' => $score], 201);
});*/



Flight::start();

?>