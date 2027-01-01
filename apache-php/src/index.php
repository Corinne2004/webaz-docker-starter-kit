<?php

declare(strict_types=1);

session_start(); 

require_once 'flight/Flight.php';



//Database des objets

    //Enregistre la connexion PostgreSQL sous le nom "db" 
Flight::register('db', PDO::class, [
    'pgsql:host=db;port=5432;dbname=mydb',
    'postgres',
    'postgres',
    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
]);


    //Début de requête commun aux routes /api/objets : chaque ligne de la table "points" est renvoyée sous forme d'un objet JSON (la géométrie est reprojetée en WGS84 puis convertie en GeoJSON pour Leaflet)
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


    //Envoie l'objet qui correspond à un identifiant demandé + gestion des erreurs si l'id n'est pas un entier ou que l'objet n'existe pas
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



// Configuration de l'API des objets

    // renvoie les objets pour laquelle la colonne départ est True
Flight::route('GET /api/objets', function () {
    $id = Flight::request()->query['id'];
    if ($id !== null) {
        envoyerObjet($id);
        return;
    }
    $req = Flight::db()->query(SELECT_OBJET . " WHERE p.depart ORDER BY p.id");
    Flight::json(array_map('json_decode', $req->fetchAll(PDO::FETCH_COLUMN)));
});

    //renvoie un objet spécifique selon son id
Flight::route('GET /api/objets/@id', function ($id) {
    envoyerObjet($id);
});



//Login
    
    //Route d'accès au login pour s'authentifier
Flight::route('GET /', function () {
    Flight::render('login'); 
});

    //Enregistre le pseudo du joueur dans la session
Flight::route('POST /login', function () {
    $user = trim(Flight::request()->data->user ?? '');
    if ($user === '') {
        Flight::halt(400, 'Nom d\'utilisateur manquant');
    }
    $_SESSION['user'] = $user;
    Flight::json(['user' => $user]);
});



//ROUTE ACCES AU JEU EN METHODE GET (accessible via le login en méthode POST)
Flight::route('GET /map', function () {
    if (!isset($_SESSION['user'])) {
        Flight::redirect('/'); // pas connecté : retour à l'accueil
        return;
    }
    Flight::render('map', ['user' => $_SESSION['user']]); // views/map.php
});


//ROUTE ACCES AU TABLEAU DES SCORES EN METHODE POST
Flight::route('POST /scores', function () {
    $nom   = $_SESSION['user'] ?? '';
    $score = filter_var(Flight::request()->data['score'] ?? null, FILTER_VALIDATE_INT);

    if ($nom === '' || $score === false) {
        Flight::json(['erreur' => 'Données invalides'], 400);
        return;
    }

    $req = Flight::db()->prepare('INSERT INTO scores (nom, score) VALUES (?, ?)');
    $req->execute([$nom, $score]);
    Flight::json(['nom' => $nom], 201);
});


// Renvoie les 5 meilleurs scores dans l'ordre décroissant
Flight::route('GET /scores', function () {
    $req = Flight::db()->query('SELECT nom, score FROM scores ORDER BY score DESC LIMIT 5');
    Flight::json($req->fetchAll(PDO::FETCH_ASSOC));
});


Flight::start();

?>