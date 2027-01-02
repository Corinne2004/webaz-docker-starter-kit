/*
TO DO LIST :
- finaliser le css si vous pensez qu'il y a des choses à modifier (notamment on voit pas trop les mots de l'inventaire, maybe les grossir ou rendre plus clair le fond)
- commenter le code et le nettoyer ->il manque les fichiers js et css à faire
- faire le readme (dans lequel il faut notamment préciser l'implémentation de la base de données, de l'api, justifier le choix de la librairie carto, expliquer le calcul des scores ...)
- maybe changer le moment d'enregistrement du score (pour que ça s'enregistre dans la db dès qu'on récupère la crème anglaise et pas juste quand on appuie sur le bouton pour voir le score)
- aussi on a indiqué dans la database que la clé était pas accessible dès le début je crois mais on peut y accéder dès le début sur la map donc il faut changer ça soit dans la db soit dans le jeu 
- comprendre comment on met le dossier workspace de geoserver et l'export de sql sur le repo git
- ajouter un boutonpour revenir à l'accueil une fois la partie terminée
- gestion du score nul pour recommencer 
*/

//GESTION DE LA MAP
var map = L.map('map').setView([48.86, 2.35], 7);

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

//On vient chercher le flux openstreetmap pour avoir le fond de carte avec la possibilité de zoomer
var OpenStreetMap_France = L.tileLayer('https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png', {
	maxZoom: 20,
	attribution: '&copy; OpenStreetMap France | &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
});
//Ici on a la carte de chaleur pour permettre au joueur de tricher si besoin, le chargement reste un peu long
const chaleur = L.tileLayer.wms('http://localhost:8080/geoserver/objets/wms', {
    layers: 'objets:points',
    styles: 'heatmap',
    format: 'image/png',
    transparent: true,
    opacity: 0.8
});
//On gère l'évènement de click pour activer la triche et la lier à la carte de chaleur
let nbTriches = 0;
document.getElementById('triche').addEventListener('change', (e) => {
    if (e.target.checked) {
        nbTriches++; 
        chaleur.addTo(map);
    } else {
        map.removeLayer(chaleur);
    }
});


//GESTION DU CHRONO (lancé en bas de page)
// On vient initialiser le chrono
let secondes = 0;
let minutes = 0;
let heures = 0;
let interval;

//Cette fonction permet de gérer le passage des secondes aux minutes et des minutes aux heures avec l'affichage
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
        document.getElementById('temps').textContent = `${String(heures).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secondes).padStart(2, '0')}`; 
        verifierDefaite();
    }, 1000);
}


// CALCUL DU SCORE (en fonction du temps)
let score = null;
//On part avec un score initial de 1000 qui est déduit avec le  temps qui passe. On ne peut pas descendre en-dessous de 0.
//Si le score arrive à 0 parce que le joueur a pris trop de temps ou as trop utilisé la triche, le jeu s'arrête et un popup
//de défaite s'arrête (le code associé à ce cas est tout en bas de cette page).
//Egalement, le joueur perd 100 points de score à chaque fois qu'il utilise la triche. 
//Donc, s'il utilise, il aura non seulement un moins bon score mais aussi moins de temps pour compléter le jeu.
function calculerScore() {
    const totalSecondes = heures * 3600 + minutes * 60 + secondes;
    const SCORE_MAX = Math.max(0, 1000 - nbTriches * 100);
    const PENALITE_PAR_SECONDE = 100/60;
    return Math.round(Math.max(0, SCORE_MAX - totalSecondes * PENALITE_PAR_SECONDE));
}

// CREATION DES OBJETS, MARKERS ET VARIABLES
//FARINE 
var farine = new L.Icon({
  iconUrl: 'https://www.francine.com/wp-content/uploads/2022/04/2024_03_07-3D_Francine_Farine-Engagee_LabelRouge_1kg-1-e1724941755796.png',
  iconSize: [70, 95], 
  iconAnchor: [50.45,30.52], 
  popupAnchor: [50.45,30.52] 
})
var marker_farine = L.marker([50.45,30.52], {icon: farine})
let ramassage_farine=false //elle est initialement bloquée pour le ramassage

//OEUFS
var oeufs = new L.Icon({
  iconUrl: 'https://goutetqualite.fr/5096-home_default/gros-oeufs-frais-bio-calibre-xl-x6.jpg',
  iconSize: [95, 95], //choix d'un petit zoom pour ajouter de la difficulté sur le repérage de la ville d'Eu (indices déjà explicites)
  iconAnchor: [50.05,1.42],
  popupAnchor: [50.05,1.42]
})
var marker_oeufs = L.marker([50.05,1.42], {icon: oeufs})
let ramassage_oeufs=false //ils sont initialement bloqués pour le ramassage


//CLE
var cle = new L.Icon({
	iconUrl: 'https://cdn.pixabay.com/photo/2020/03/11/09/40/key-4921576_960_720.png',
	iconSize: [70, 70],
	iconAnchor: [48.86, 2.32],
	popupAnchor: [48.86, 2.32]
})
var marker_cle = L.marker([48.86, 2.32], {icon: cle})
let ramassage_cle=false


//POMMES
var pommes = new L.Icon({
  iconUrl: 'https://akpenouinternational.com/wp-content/uploads/2025/05/Pomme-removebg-preview.png',
  iconSize: [70, 70], 
  iconAnchor: [48.85,2.6],
  popupAnchor: [48.85,2.6]
})
var marker_pommes = L.marker([48.85,2.6], {icon: pommes})
let ramassage_pommes=false

//CREME ANGLAISE
var creme_anglaise = new L.Icon({
  iconUrl: 'https://lacuisinedegeraldine.fr/wp-content/uploads/2026/02/creme-anglaise-a-la-vanille-32-scaled.jpg',
  iconSize: [70, 95], 
  iconAnchor: [51.51,-0.09],
  popupAnchor: [51.51,-0.09]
})
var marker_creme_anglaise = L.marker([51.51,-0.09], {icon: creme_anglaise})
let ramassage_creme_anglaise=false

//On vient gérer les différents zooms des objets pour la visibilité des obkets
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

OpenStreetMap_France.addTo(map);//on lie le fond de carte open street map
map.on('zoomend', GererZoom); //on lie la gestion du zoom à la map

const app = Vue.createApp({
  data() {
    return {
      inventaire: [null, null, null, null]
    };
  }
});

const invt = app.mount('#inv');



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
            "<p>Maintenant, va chercher des oeufs à Eu (c'est à proximité de Dieppe)!</p>" +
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
            '<p>Mais, il te faut donner le code pour la récupérer ! Indique la date de naissance de la protectrice de cette recette : la reine Elisabeth ! (indice, tu as déjà vu ce nombre quelque part ...)</p>' +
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




//CONDITIONS DE RAMASSAGE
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
    if (ramassage_pommes===true){
	OpenPopupCreme();
    }
});

// POPUP POUR VISUALISER LE SCORE
var PopupScore = null;
var scoreEnregistre = false;   

async function OpenPopupScore() {
    if (PopupScore == null || PopupScore.closed) {
        PopupScore = window.open("", "Score", "width=400,height=400,left=500,top=100");

        if (!PopupScore) {
            alert("La popup a été bloquée. Autorise les popups pour ce site.");
            return;
        }

        appliquerStylePopup(PopupScore);
        PopupScore.document.body.innerHTML =
            '<h1>Ton score</h1>' +
            '<p>Temps : ' + document.getElementById('temps').textContent + '</p>' +
            '<p><strong>' + score + ' points</strong></p>' +
            '<p id="message"></p>' +
            '<h1>Ton gateau</h1>'+
            '<img src="https://www.mesrecettes.info/wp-content/uploads/2020/10/tarte-aux-pommes-a-la-creme-anglaise.jpg" width="100" height="75">' +
            '<button id="btnRetour">Retour vers la page d\'accueil</button>';

        PopupScore.document.getElementById('btnRetour')
            .addEventListener('click', ClosePopupScore);
    }
    PopupScore.focus();

    const doc = PopupScore.document;

    const message = doc.getElementById('message');
    if (scoreEnregistre) {
        message.textContent = 'Score déjà enregistré.';
        return;
    }

    scoreEnregistre = true;   // évite le double envoi
    try {
        const reponse = await fetch('scores', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ score: score })
        });
        if (!reponse.ok) throw new Error();
        const resultat = await reponse.json();
        message.textContent = 'Score enregistré pour ' + resultat.nom + ' !';
    } catch (err) {
        scoreEnregistre = false;
        message.textContent = "Erreur d'enregistrement.";
    }
}

function ClosePopupScore() {
    if (PopupScore && !PopupScore.closed) {
        PopupScore.close();
        window.location.href = '/';
    }
    PopupScore = null;
}

// POPUP DE DEFAITE
var PopupDefaite = null;

function OpenPopupDefaite() {
    if (PopupDefaite == null || PopupDefaite.closed) {
        PopupDefaite = window.open("", "PopupDefaite", "width=400,height=400,left=500,top=100");

        if (!PopupDefaite) {
            alert("La popup a été bloquée. Autorise les popups pour ce site.");
            return;
        }

		appliquerStylePopup(PopupDefaite);
        PopupDefaite.document.body.innerHTML =
            '<h1>Oh non !</h1>' +
            '<p>Tu as pris trop de temps à réunir les ingrédients.</p>' +
            '<p>Tu as perdu pour cette fois. Mais tu peux rééssayer !</p>'+
            "<button id='btnRetour'>Retour vers la page d'accueil</button>";;

            PopupDefaite.document.getElementById('btnRetour')
            .addEventListener('click', ClosePopupDefaite);
    }
    PopupDefaite.focus();
}

function ClosePopupDefaite() {
    if (PopupDefaite && !PopupDefaite.closed) {
        PopupDefaite.close();
        window.location.href = '/';
    }
    PopupDefaite = null;
}

// GESTION DE LA DEFAITE
let partiePerdue = false;

function verifierDefaite() {
    if (!partiePerdue && calculerScore() === 0) {
        partiePerdue = true;
        clearInterval(interval);
        OpenPopupDefaite();
    }
}

// LANCEMENT DU CHRONO
demarrerChronometre(); // le chrono démarre dès l'arrivée sur /map
// console.log("map.js chargé, élément temps :", document.getElementById('temps'));
