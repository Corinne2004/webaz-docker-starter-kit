<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Carte</title>
    <div>
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin=""/>
    </div>
    <div>
        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
    </div>
    <div>
        <script src="https://cdn.jsdelivr.net/npm/vue"></script>
    </div>
    
    

    <style>#body {
    min-height: 100vh;
    display: grid;
    grid-template-rows: 10% 60% auto;
}
    #header {
    grid-row: 1;
    min-height:5vh;

}
    #map {
    min-height:60vh;
    /*height: 600px;*/
    grid-row: 2;
    margin: 0 auto;
    border: 5px solid #333; /* bordure cadre */
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3); /* Optionnel : ombre */
}

  
    #inv {
    min-height:15vh;
    grid-row: 3;
    background-color: rgba(102, 17, 172, 0.56); 
    padding: 2px;
}
    #cases {
    display: grid;
    grid-template-columns: 25% 25% 25% 25%;
}
    #un {
    grid-column: 1;
    border: solid 2px black;
    height: 100px;
}
    #deux {
    grid-column: 2;
    border: solid 2px black;
    height: 100px;
}
    #trois {
    grid-column: 3;
    border: solid 2px black;
    height: 100px;
}
    #quatre {
    grid-column: 4;
    border: solid 2px black;
    height: 100px;
}</style>
</head>
<body>
    <div id="header">
        <div><h4><strong>Que la chasse au tresor debute </strong></h4></div>
        <!--<div><span id="temps">00:00:00</span>
                <button id="demarrer">Démarrer</button>
                <button id="terminer">Terminer</button> 

        </div>
-->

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
                <p>Objet 2 :</p>
                <img v-if="inventaire[1]" v-bind:src="inventaire[1]" style="height: 60px;">
            </div>
            <div id="trois"><p>Objet 3 :</p></div>
            <div id="quatre"><p>Objet 4 :</p></div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/vue"></script>
    <script src="assets/map.js"></script>
</body>
</html>