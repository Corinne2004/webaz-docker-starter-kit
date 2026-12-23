/*
CE QUE LOULOU A FAIT :
Le chrono a été mis. Pour le moment c'est lié à un bouton démarrer, arrêter (pause) et reset pour tester si  ça fonctionne mais 
à termes ils ne devraientplus apparaitre. Le démarrer serait lié au clic sur "jouer", arrêter quand on ramasse la crème
anglais et reset à un bouton réinitialiser si on veut recommencer à jouer (que la partie soit terminée ou non).

J'ai terminé de ré-arranger le css, ce qui est laissé enntre commentaires dans le map.css doit le rester car ça gêne... 
Même si je ne sais pas pourquoi, sachant que la map qu'on importe a déjà un css attribué qui nous dérange. J'irai surement
voir Coindet lundi ou mardi pour lui poser quelques questions pour comprendre.

J'ai aussi créé des conditions de ramassage d'objets mais je ne peux pas les tester pour le moment donc ça reste à checker,
si ça ne fonctionne pas, mettez les fonctions de ramassages en commentaires. Je ne le fais pas pour le moment pour
la visibilité pour les pop up que Clara doit faire. 
En tout cas l'idée c'est qu'on a des variables ramassages_X qui valent 0 quand l'objet n'est pas recup et 1 quand il l'est.
Sachant qu'il devient égal à 1 lorsqu'on active le click. Ainsi on ne peut ramasser la crème sans les pommes, les pommes
sans la clé, la clé sans les oeufs et les oeufs sans la farine. 

POUR CLARA ET LES POP UP :
Dans les fonctions de ramassage, ce serait bien de mettre un pop up qui apparait lorsqu'on clic sur l'objet à ramasser pour
nous guider vers le ssuivant. Malheureusement à cause de l'évènement de click, les bindpop dans les var ne fonctionnent plus.
Si tu y arrives dans ce cas on pourra modifier l'accueil pour que l'identification soit un pop up.
Sachant que les pop up de ramassage devront pouvoir être fermés par l'utilisateur et que j'ai mis des exemples de phrases
mais modifiez les (ils ne sont pas foufous)

TO DO LIST :   A COMPLETER
- css du jeu
- création du tableau des scores (il faudra s'embêter avec le css...)
- finir le chrono
- pop up du code pour ramasser la crème (on devra pouvoir l'ouvrir et le fermer pour permettre de revoir les oeufs)
- css de la page d'accueil
- Il nous manque des fonctions de ramassage et de déplacement des objets dans l'inventaire

*/


var map = L.map('map').setView([48.86, 2.35], 13);

fetch('/api/objets')
    .then(reponse => {
        if (!reponse.ok) {
            throw new Error(`Erreur HTTP ${reponse.status}`);
        }
        return reponse.json();
    })
    .then(objets => {
        console.log(objets);

        objets.forEach(objet => {
            if (!objet.geometry) return;

            const [lon, lat] = objet.geometry.coordinates;
            const icone = L.icon({ iconUrl: objet.image, iconSize: [40, 40] });

            L.marker([lat, lon], { icon: icone }).addTo(map);
        });
    })
    .catch(erreur => console.error('Chargement impossible :', erreur));

var OpenStreetMap_France = L.tileLayer('https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png', {
	maxZoom: 20,
	attribution: '&copy; OpenStreetMap France | &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
});

const chaleur = L.tileLayer.wms('http://localhost:8080/geoserver/objets/wms', {
    layers: 'objets:points',
    styles: 'heatmap',
    format: 'image/png',
    transparent: true,
    opacity: 0.8
});

document.getElementById('triche').addEventListener('change', (e) => {
    if (e.target.checked) {
        chaleur.addTo(map);
    } else {
        map.removeLayer(chaleur);
    }
});


// CHRONO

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
        tempsAffiche.textContent = `${String(heures).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secondes).padStart(2, '0')}`;
    }, 1000);
}


// CALCUL DU SCORE

let score = null;

function calculerScore() {
    const totalSecondes = heures * 3600 + minutes * 60 + secondes;
    const SCORE_MAX = 1000;
    const PENALITE_PAR_SECONDE = 100/60;
    return Math.max(0, SCORE_MAX - totalSecondes * PENALITE_PAR_SECONDE);
}



//FARINE
var farine = new L.Icon({
  iconUrl: 'https://www.francine.com/wp-content/uploads/2022/04/2024_03_07-3D_Francine_Farine-Engagee_LabelRouge_1kg-1-e1724941755796.png',
  iconSize: [70, 95], 
  iconAnchor: [50.45,30.52], 
  popupAnchor: [50.45,30.52] 
})
var marker_farine = L.marker([50.45,30.52], {icon: farine})
  //.bindPopup("Tiens, tiens, mais que voilà ? C'est la farine !") les popup n'apparaissent pas quand on les récupère
let ramassage_farine=false 

//OEUFS
var oeufs = new L.Icon({
  iconUrl: 'https://goutetqualite.fr/5096-home_default/gros-oeufs-frais-bio-calibre-xl-x6.jpg',
  iconSize: [95, 95], 
  iconAnchor: [50.05,1.42],
  popupAnchor: [50.05,1.42]
})
var marker_oeufs = L.marker([50.05,1.42], {icon: oeufs})
  //.bindPopup("Tiens, tiens, mais que voilà ? Ce sont les oeufs !")
let ramassage_oeufs=false

//CLE
var cle = new L.Icon({
	iconUrl: 'https://cdn.pixabay.com/photo/2020/03/11/09/40/key-4921576_960_720.png',
	iconSize: [70, 70],
	iconAnchor: [48.86, 2.32],
	popupAnchor: [48.86, 2.32]
})
var marker_cle = L.marker([48.86, 2.32], {icon: cle})
//.bindPopup("Voilà la clé ! Bien joué ! Elle va te permettre d'accéder au bureau des Ensgagé.e.s pour récupérer tes pommes !")


//POMMES
var pommes = new L.Icon({
  iconUrl: 'https://akpenouinternational.com/wp-content/uploads/2025/05/Pomme-removebg-preview.png',
  iconSize: [70, 70], 
  iconAnchor: [48.85,2.6],
  popupAnchor: [48.85,2.6]
})
var marker_pommes = L.marker([48.85,2.6], {icon: pommes})
//bindPopup("Tiens, tiens, mais que voilà ? Ce sont les pommes !")
let ramassage_pommes=false

//CREME ANGLAISE
var creme_anglaise = new L.Icon({
  iconUrl: 'https://lacuisinedegeraldine.fr/wp-content/uploads/2026/02/creme-anglaise-a-la-vanille-32-scaled.jpg',
  iconSize: [70, 95], 
  iconAnchor: [51.51,-0.09],
  popupAnchor: [51.51,-0.09]
})
var marker_creme_anglaise = L.marker([51.51,-0.09], {icon: creme_anglaise})
//.bindPopup("Tiens, tiens, mais que voilà ? C'est la crème anglaise' !")

function GererZoom() {
  const zoom = map.getZoom();
  
  if (zoom > 8 && !invt.inventaire[0]) map.addLayer(marker_farine);
  else map.removeLayer(marker_farine);
  
  if (zoom > 12 && !invt.inventaire[1]) map.addLayer(marker_oeufs);
  else map.removeLayer(marker_oeufs);
  
  if (zoom > 8) map.addLayer(marker_creme_anglaise);
  else map.removeLayer(marker_creme_anglaise);
  
  if (zoom > 8) map.addLayer(marker_pommes);
  else map.removeLayer(marker_pommes);
  
  if (zoom > 15) map.addLayer(marker_cle);
  else map.removeLayer(marker_cle);
}

OpenStreetMap_France.addTo(map);
map.on('zoomend', GererZoom);

const app = Vue.createApp({
  data() {
    return {
      inventaire: [null, null, null, null]
    };
  }
});

const invt = app.mount('#inv'); // mount renvoie l'objet qui contient les données

// LANCEMENT DU CHRONO

marker_farine.addEventListener('click', demarrerChronometre);

// FONCTION QUI APPLIQUE LE STYLE POPUP.CSS 

function appliquerStylePopup(popup) {
	console.log("style appliqué", popup);
    var lien = popup.document.createElement('link');
    lien.rel = 'stylesheet';
    lien.href = new URL('assets/popup.css', window.location.href).href;  
    popup.document.head.appendChild(lien);
}

//POP-UPS POUR LES OBJETS

var PopupFarine = null;

function OpenPopupFarine() {
    if (PopupFarine == null || PopupFarine.closed) {
        PopupFarine = window.open("", "Farine", "width=400,height=400,left=500,top=100");

        if (!PopupFarine) {
            alert("La popup a été bloquée. Autorise les popups pour ce site.");
            return;
        }
		
		appliquerStylePopup(PopupFarine);
        PopupFarine.document.body.innerHTML =
            '<h1>Bravo !</h1>' +
            '<p>Tu as trouvé ton premier ingrédient : la farine !</p>' +
            "<p>Maintenant, va chercher des oeufs à Eu !</p>" +
            '<button id="suite">Suivant</button>';

        PopupFarine.document.getElementById('suite')
            .addEventListener('click', ClosePopupFarine);
    }
    PopupFarine.focus();
}

function ClosePopupFarine() {
    if (PopupFarine && !PopupFarine.closed) {
        PopupFarine.close();
    }
    PopupFarine = null;
}



var PopupOeufs = null;

function OpenPopupOeufs() {
    if (PopupOeufs == null || PopupOeufs.closed) {
        PopupOeufs = window.open("", "Oeufs", "width=400,height=400,left=500,top=100");

        if (!PopupOeufs) {
            alert("La popup a été bloquée. Autorise les popups pour ce site.");
            return;
        }

		appliquerStylePopup(PopupOeufs);
        PopupOeufs.document.body.innerHTML =
            '<h1>Bravo !</h1>' +
            '<p>Tu as trouvé ton deuxième ingrédient : les oeufs !</p>' +
            '<p>Tiens donc ! Leur numéro de série est le 1926. Intéressant !</p>' +
            "<p>Maintenant, va chercher de délicieuses pommes aux Ensgagé.e.s !</p>" +
            '<button id="suite">Suivant</button>';

        PopupOeufs.document.getElementById('suite')
            .addEventListener('click', ClosePopupOeufs);
    }
    PopupOeufs.focus();
}

function ClosePopupOeufs() {
    if (PopupOeufs && !PopupOeufs.closed) {
        PopupOeufs.close();
    }
    PopupOeufs = null;
}




var PopupCle = null;

function OpenPopupCle() {
    if (PopupCle == null || PopupCle.closed) {
        PopupCle = window.open("", "Clé", "width=400,height=400,left=500,top=100");

        if (!PopupCle) {
            alert("La popup a été bloquée. Autorise les popups pour ce site.");
            return;
        }

		appliquerStylePopup(PopupCle);
        PopupCle.document.body.innerHTML =
            '<h1>Bravo !</h1>' +
            '<p>Tu as trouvé un élément décisif : la clé !</p>' +
            "<p>Elle va te permettre d'ouvrir le bureau des Ensgagé.e.s et de récupérer tes pommes. Vas-y vite !</p>" +
            '<button id="suite">Suivant</button>';

        PopupCle.document.getElementById('suite')
            .addEventListener('click', ClosePopupCle);
    }
    PopupCle.focus();
}

function ClosePopupCle() {
    if (PopupCle && !PopupCle.closed) {
        PopupCle.close();
    }
    PopupCle = null;
}




var PopupPommes = null;

function OpenPopupPommes() {
    if (PopupPommes== null || PopupPommes.closed) {
        PopupPommes = window.open("", "Pommes", "width=400,height=400,left=500,top=100");

        if (!PopupPommes) {
            alert("La popup a été bloquée. Autorise les popups pour ce site.");
            return;
        }

		appliquerStylePopup(PopupPommes);
        PopupPommes.document.body.innerHTML =
            '<h1>Bravo !</h1>' +
            '<p>Tu as réussi à entrer dans le bureau des Ensgagé.e.s et à récupérer les pommes !</p>' +
            "<p>Maintenant, il est grand temps d'aller récupérer l'élément qui va faire passer cette recette d'un simple gâteau à un chef d'oeuvre gustatif ! Allons voler de la crème anglaise ! Attention, elle pourrait être bien protégée...</p>" +
            '<button id="suite">Suivant</button>';

        PopupPommes.document.getElementById('suite')
            .addEventListener('click', ClosePopupPommes);
    }
    PopupPommes.focus();
}

function ClosePopupPommes() {
    if (PopupPommes && !PopupPommes.closed) {
        PopupPommes.close();
    }
    PopupPommes = null;
}



var PopupCreme = null;
var CodeCreme = "1926";

function OpenPopupCreme() {
    if (PopupCreme == null || PopupCreme.closed) {
        PopupCreme = window.open("", "CremeAnglaise", "width=400,height=400,left=500,top=100");

        if (!PopupCreme) {
            alert("La popup a été bloquée. Autorise les popups pour ce site.");
            return;
        }

		appliquerStylePopup(PopupCreme);
        PopupCreme.document.body.innerHTML =
            '<h1>Bravo !</h1>' +
            '<p>Tu as réussi à mettre la main sur la célèbre crème anglaise !</p>' +
            '<p>Mais, il te faut donner le code pour la récupérer :</p>' +
            '<label>Code : <input type="text" id="code" required></label>' +
            '<button id="suite">Suivant</button>' +
            '<p id="erreur" style="color: red;"></p>';

        PopupCreme.document.getElementById('suite')
            .addEventListener('click', VerifierCodeCreme);
    }
    PopupCreme.focus();
}

function VerifierCodeCreme() {
    if (!PopupCreme || PopupCreme.closed) return;

    var saisie = PopupCreme.document.getElementById('code').value.trim();

    if (saisie === CodeCreme) {
        clearInterval(interval); // arrêt du chrono
		score = calculerScore(); // on calcule le score dès que le chrono s'arrête
		document.getElementById('btnScore').style.display = 'inline-block'; // pour afficher le bouton "voir mon score"
        ClosePopupCreme();
        map.removeLayer(marker_creme_anglaise);
        invt.inventaire.splice(3, 1, 'https://lacuisinedegeraldine.fr/wp-content/uploads/2026/02/creme-anglaise-a-la-vanille-32-scaled.jpg');
        console.log(invt.inventaire);
    } else {
        PopupCreme.document.getElementById('erreur').textContent = "Mauvais code, essaie encore !";
    }
}

function ClosePopupCreme() {
    if (PopupCreme && !PopupCreme.closed) {
        PopupCreme.close();
    }
    PopupCreme = null;
}



// POPUP POUR LE SCORE
var PopupScore = null;

function OpenPopupScore() {
    if (PopupScore == null || PopupScore.closed) {
        PopupScore = window.open("", "Score", "width=400,height=300,left=500,top=100");

        if (!PopupScore) {
            alert("La popup a été bloquée. Autorise les popups pour ce site.");
            return;
        }
    }

	appliquerStylePopup(PopupScore);
    PopupScore.document.body.innerHTML =
        '<h1>Ton score</h1>' +
        '<p>Temps : ' + document.getElementById('temps').textContent + '</p>' +
        '<p><strong>' + score + ' points</strong></p>';

    PopupScore.focus();
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('btnScore').addEventListener('click', OpenPopupScore);
});


//FONCTIONS DE RAMASSAGE


marker_farine.on('click', function() {
  map.removeLayer(marker_farine);
  invt.inventaire.splice(0, 1, 'https://www.francine.com/wp-content/uploads/2022/04/2024_03_07-3D_Francine_Farine-Engagee_LabelRouge_1kg-1-e1724941755796.png');
  OpenPopupFarine();
  ramassage_farine=true;
});

marker_oeufs.on('click', function() {
  if (ramassage_farine===true) {
    map.removeLayer(marker_oeufs);
    invt.inventaire.splice(1, 1, 'https://goutetqualite.fr/5096-home_default/gros-oeufs-frais-bio-calibre-xl-x6.jpg');
	OpenPopupOeufs();
    ramassage_oeufs=true;
}});

// Clara, le 13/12/26 : Le popup des oeufs ne marche pas mais parce que je pense que le mécanisme de blocage d'un objet ne fonctionne pas
// Genre même quand j'ai la farine, je ne peux pas récupérer les oeufs donc je pense que c'est ça qui bloque 
// En plus, le premier ingrédient à récupérer était censé être les oeufs, il me semble. 
// Après vérification, c'est ce que j'ai mis entre parenthèsesqui bloquait. 


marker_cle.on('click',function(){
	if (ramassage_oeufs===true) {
	    map.removeLayer(marker_cle);
	    invt.inventaire.splice(2, 1, 'https://cdn.pixabay.com/photo/2020/03/11/09/40/key-4921576_960_720.png');
	    console.log(invt.inventaire);
        ramassage_pommes=true;
	    OpenPopupCle();
}});

marker_pommes.on('click', function() {
  if (!ramassage_pommes) {
	alert("Il te faut la clé pour accéder au bureau des Ensgagé.e.s ! Va voir le garde des sceaux, il te la donnera !");
	return;
  }
  map.removeLayer(marker_pommes);
  invt.inventaire.splice(2, 1, 'https://akpenouinternational.com/wp-content/uploads/2025/05/Pomme-removebg-preview.png');
  console.log(invt.inventaire);
  OpenPopupPommes();
});

marker_creme_anglaise.on('click', function() {
	OpenPopupCreme();
});

/*
IDEES :
- éviter les clics multiples : pointerEvents: 'none' ou removeEventListener après le premier clic
*/