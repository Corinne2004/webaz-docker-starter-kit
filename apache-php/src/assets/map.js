	
var map = L.map('map').setView([48.86, 2.35], 13);

var OpenStreetMap_France = L.tileLayer('https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png', {
	maxZoom: 20,
	attribution: '&copy; OpenStreetMap France | &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
});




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
marker_oeufs.addTo(map)
marker_pommes.addTo(map)
marker_creme_anglaise.addTo(map)
OpenStreetMap_France.addTo(map);

map.on('zoomend', afficher_farine);
OpenStreetMap_France.addTo(map);



let inventaire = []; //on créé une variable inventaire pour l'utiliser en condition de fin (inventaire rempli)

map.addEventListener('click', function(){
  map.removeLayer(this.marker_farine)
  inventaire.append(this.farine)
  
})


/*
IDEES :
- map.addEventListener('click', ...) attache la réaction au clic
- supprimer objet de la carte : le cacher (CSS display: none ou opacity: 0)  ou le supp objet.remove()
- éviter les clics multiples : pointerEvents: 'none' ou removeEventListener après le premier clic
- méthode d’objet/classe : this.maMethode.bind(this)
*/


