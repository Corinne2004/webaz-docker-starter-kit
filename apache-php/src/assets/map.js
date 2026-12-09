	
var map = L.map('map').setView([48.86, 2.35], 13);

var OpenStreetMap_France = L.tileLayer('https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png', {
	maxZoom: 20,
	attribution: '&copy; OpenStreetMap France | &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
});

var farine = new L.Icon({
  iconUrl: 'https://www.francine.com/wp-content/uploads/2022/04/2024_03_07-3D_Francine_Farine-Engagee_LabelRouge_1kg-1-e1724941755796.png',
  iconSize: [38, 95], // taille de l’image
  iconAnchor: [50.45,30.52], // point d’ancrage
  popupAnchor: [50.45,30.52] // point d’ancrage du pop-up
})

var marker_farine = L.marker([50.45,30.52], {icon: farine})
  .bindPopup("Tiens, tiens, mais que voilà ? C'est la farine !")


function afficher_farine() {
  if (map.getZoom() > 6) {
    marker_farine.addTo(map)
  } else {
    map.removeLayer(marker_farine)
  }
}

map.on('zoomend', afficher_farine);
OpenStreetMap_France.addTo(map);



let inventaire = []; //on créé une variable inventaire pour l'utiliser en condition de fin (inventaire rempli)

map.addEventListener('click', function(){
  map.removeLayer(marker_farine)
  inventaire.append('https://www.francine.com/wp-content/uploads/2022/04/2024_03_07-3D_Francine_Farine-Engagee_LabelRouge_1kg-1-e1724941755796.png')
  
}


/*
IDEES :
- map.addEventListener('click', ...) attache la réaction au clic
- supprimer objet de la carte : le cacher (CSS display: none ou opacity: 0)  ou le supp objet.remove()
- éviter les clics multiples : pointerEvents: 'none' ou removeEventListener après le premier clic
- méthode d’objet/classe : this.maMethode.bind(this)
*/


