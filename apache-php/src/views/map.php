<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Carte</title>
    <link rel="stylesheet" href="assets/map.css">
    <!-- <div> --> 
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin=""/>
    <!-- </div>
    <div> -->
        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
    <!-- </div> -->
    <!-- <div> -->
        <script src="https://cdn.jsdelivr.net/npm/vue"></script>
    <!-- </div> -->
</head>
<body>
    <p id="titre">Pomme de reinette et pomme d'API</p>
    <div id="corps">
        <div id="tete">
            <h4>Bienvenue, <?= htmlspecialchars($user) ?></h4>
            <h4>Que la chasse au trésor débute !</h4>
        </div>
<!-- cette div créée une partie pour permettre au joueur de tricher en cochant une case et d'afficher le temps (cf map.js) -->
        <div id="droite">
            <div id="triche">
                <input type="checkbox" id="triche"> Je triche !
            </div>
            <div id ="sablier">
                <img id="img" src="https://png.pngtree.com/png-clipart/20241026/original/pngtree-hourglass-timers-history-design-and-modern-uses-png-image_16510447.png" alt="sablier">
                <span id="temps">00:00:00</span>
                <button id="btnScore" style="display: none;" onclick="OpenPopupScore()">Voir mon score</button>
                </div> 
            <div id="retour">
                <a id="btnRetour" href="/">Retour vers la page d'accueil</a>
            </div>
        </div>
    </div>
<!-- cette div permet de gérer l'affichage de la map et de l'inventaire où on mettra les objets (cf map.js) -->
    <div id="map"></div>
        <div id="inv">
            <p>Inventaire</p>
            <div id="cases">
                <div id="un" >
                    <p>Farine :</p>
                    <img v-if="inventaire[0]" v-bind:src="inventaire[0]" style="height: 50px;">
                </div>
                <div id="deux">
                    <p>Oeufs :</p>
                    <img v-if="inventaire[1]" v-bind:src="inventaire[1]" style="height: 50px;">
                </div>
                <div id="trois">
                    <p>Pommes :</p>
                    <img v-if="inventaire[2]" v-bind:src="inventaire[2]" style="height: 50px;">
                </div>
                <div id="quatre">
                    <p>Le secret de la reine :</p>
                    <img v-if="inventaire[3]" v-bind:src="inventaire[3]" style="height: 50px;">
                </div>
            </div>
        </div>

        <script src="https://cdn.jsdelivr.net/npm/vue"></script>
    <script src="assets/map.js?v=<?php echo time(); ?>"></script>  
    <!--nous avions initialement mis <script src="assets/map.js?v=></script> mais 
    nous avions un problème de lancement du chrono au chargement de /map, on a donc regardé sur php.tutorial qui explique
    que time() permet de forcer le chargement du chrono dont le lancement est à la fin du map.js-->
    </div>
</body>
</html>


