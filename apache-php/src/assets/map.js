	


var map = L.map('map').setView([48.86, 2.35], 13);

var OpenStreetMap_France = L.tileLayer('https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png', {
	maxZoom: 20,
	attribution: '&copy; OpenStreetMap France | &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
});

/*
let secondes = 0;
let minutes = 0;
let heures = 0;
let interval;

const tempsAffiche = document.getElementById('temps');
const demarrerBtn = document.getElementById('Jouer');
const terminerBtn = document.getElementById('terminer')
//const resetBtn = document.getElementById('reset');   à voir si on veut pouvoir recommencer

function demarrerChronometre() {
    interval = setInterval(() => {
        secondes++;
        if (secondes === 60) {
            secondes = 0;
            minutes++;
        }
        if (minutes === 60) {
            minutes = 0;
            heures++;
        }
        tempsAffiche.innerHTML = `${String(heures).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secondes).padStart(2, '0')}`;
    }, 1000);
}

demarrerBtn.addEventListener('click', demarrerChronometre);
terminerBtn.addEventListener('click', () => {
    clearInterval(interval);
});
*/


var farine = new L.Icon({
  iconUrl: 'https://www.francine.com/wp-content/uploads/2022/04/2024_03_07-3D_Francine_Farine-Engagee_LabelRouge_1kg-1-e1724941755796.png',
  iconSize: [70, 95], 
  iconAnchor: [50.45,30.52], 
  popupAnchor: [50.45,30.52] 
})

var marker_farine = L.marker([50.45,30.52], {icon: farine})
  .bindPopup("Tiens, tiens, mais que voilà ? C'est la farine !")



var oeufs = new L.Icon({
  iconUrl: 'https://goutetqualite.fr/5096-home_default/gros-oeufs-frais-bio-calibre-xl-x6.jpg',
  iconSize: [95, 95], 
  iconAnchor: [50.05,1.42],
  popupAnchor: [50.05,1.42]
})

var marker_oeufs = L.marker([50.05,1.42], {icon: oeufs})
  .bindPopup("Tiens, tiens, mais que voilà ? Ce sont les oeufs !")




var cle = new L.Icon({
	iconUrl: 'https://cdn.pixabay.com/photo/2020/03/11/09/40/key-4921576_960_720.png',
	iconSize: [105, 105],
	iconAnchor: [48.86, 2.32],
	popupAnchor: [48.86, 2.32]
})

var marker_cle = L.marker([48.86, 2.32], {icon: cle})
.bindPopup("Voilà la clé ! Bien joué ! Elle va te permettre d'accéder au bureau des Ensgagé.e.s pour récupérer tes pommes !")



var pommes = new L.Icon({
  iconUrl: 'https://akpenouinternational.com/wp-content/uploads/2025/05/Pomme-removebg-preview.png',
  iconSize: [95, 95], 
  iconAnchor: [48.85,2.6],
  popupAnchor: [48.85,2.6]
})

var marker_pommes = L.marker([48.85,2.6], {icon: pommes})
  .bindPopup("Tiens, tiens, mais que voilà ? Ce sont les pommes !")




var creme_anglaise = new L.Icon({
  iconUrl: 'https://lacuisinedegeraldine.fr/wp-content/uploads/2026/02/creme-anglaise-a-la-vanille-32-scaled.jpg',
  iconSize: [70, 95], 
  iconAnchor: [51.51,-0.09],
  popupAnchor: [51.51,-0.09]
})

var marker_creme_anglaise = L.marker([51.51,-0.09], {icon: creme_anglaise})
  .bindPopup("Tiens, tiens, mais que voilà ? C'est la crème anglaise' !")






function afficher_farine() {
  if (map.getZoom() > 6) {
    marker_farine.addTo(map)
  } else {
    map.removeLayer(marker_farine)
  }
}
map.on('zoomend', afficher_farine);

function afficher_cle() {
	if (map.getZoom() > 11) {
		marker_cle.addTo(map)
	} else {
		map.removeLayer(marker_cle)
	}
}
map.on('zoomend', afficher_cle);

function afficher_oeufs() {
	if (map.getZoom() > 8) {
		marker_oeufs.addTo(map)
	} else {
		map.removeLayer(marker_oeufs)
	}
}
map.on('zoomend', afficher_oeufs);

function afficher_pommes() {
	if (map.getZoom() > 10) {
		marker_pommes.addTo(map)
	} else {
		map.removeLayer(marker_pommes)
	}
}
map.on('zoomend', afficher_pommes);

function afficher_creme_anglaise() {
	if (map.getZoom() > 8) {
		marker_creme_anglaise.addTo(map)
	} else {
		map.removeLayer(marker_creme_anglaise)
	}
}
map.on('zoomend', afficher_creme_anglaise);

OpenStreetMap_France.addTo(map);

map.on('zoomend', afficher_farine);
OpenStreetMap_France.addTo(map);


/*
let inventaire = []; //on créé une variable inventaire pour l'utiliser en condition de fin (inventaire rempli)

marker_farine.addEventListener('click', function(){
  removeMarker(map, marker_farine)
  inventaire.append('https://www.francine.com/wp-content/uploads/2022/04/2024_03_07-3D_Francine_Farine-Engagee_LabelRouge_1kg-1-e1724941755796.png')
  
})
*/
/*

IDEES :
- map.addEventListener('click', ...) attache la réaction au clic
- supprimer objet de la carte : le cacher (CSS display: none ou opacity: 0)  ou le supp objet.remove()
- éviter les clics multiples : pointerEvents: 'none' ou removeEventListener après le premier clic
- méthode d’objet/classe : this.maMethode.bind(this)
*/


