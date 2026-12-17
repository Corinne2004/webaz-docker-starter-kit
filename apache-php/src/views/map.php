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
    <div id="corps">
        <div id="tete">
            <div><h4>Bienvenue, <?= htmlspecialchars($user) ?></h4></div>
            <div><h4>Que la chasse au trésor débute !</h4></div>
            <label>
                <input type="checkbox" id="triche"> Je triche !
            </label>
                <!-- <div><span id="temps">00:00:00</span>
                    <button id="demarrer">Démarrer</button>
                    <button id="terminer">Terminer</button> 
                </div> -->
        </div>
    <!--<div id="cadre_carte">
        <div id="map"></div>
    </div>
    map.rectangle	Cadre géographique dessiné sur la carte (délimitation de zone)
    -->
        <div id="map"></div>
    
        <div id="inv">
            <p><strong>Inventaire</strong></p>
            <div id="cases">
                <div id="un" >
                    <p>Farine :</p>
                    <img v-if="inventaire[0]" v-bind:src="inventaire[0]" style="height: 60px;">
                </div>
                <div id="deux">
                    <p>Oeufs :</p>
                    <img v-if="inventaire[1]" v-bind:src="inventaire[1]" style="height: 60px;">
                </div>
                <div id="trois">
                    <p>Pommes :</p>
                    <img v-if="inventaire[2]" v-bind:src="inventaire[2]" style="height: 60px;">
                </div>
                <div id="quatre">
                    <p>Le secret de la reine :</p>
                    <img v-if="inventaire[3]" v-bind:src="inventaire[3]" style="height: 60px;">
                </div>
            </div>
        </div>

        <script src="https://cdn.jsdelivr.net/npm/vue"></script>
        <script src="assets/map.js"></script>
    </div>
</body>
</html>