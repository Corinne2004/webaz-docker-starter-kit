// var PopupAuthentif = null;

// function OpenPopupAuth() {
//     if (PopupAuthentif == null || PopupAuthentif.closed) {
//         PopupAuthentif = window.open("", "Authentification", "width=400,height=400");
//         PopupAuthentif.document.body.innerHTML = '<form method="post" action="/login"><h1>Authentification</h1><label>Username: <input type="text" name="user"></label><button id="btnConnexion">Se connecter</button></form>';
//         const bouton = PopupAuthentif.document.getElementById('btnConnexion');
//         bouton.addEventListener('click', OpenPopupAuth);
//         PopupAuthentif.focus();
//     } else {
//         PopupAuthentif.focus();
//     }
// }

// function ClosePopupAuth() {
//     if (PopupAuthentif && !PopupAuthentif.closed) {
//         PopupAuthentif.close();
//         PopupAuthentif = null;
//     }
// }

// Vue2.createApp({
//     data() {
//         return {
//             popup = true,
//         };
//     },
//     mounted() {
//         if (this.popup) {
//             OpenPopupAuth();
//             this.popup = false;
//             }
//         }
//     }).mount(#Identif);


// FONCTION QUI APPLIQUE LE STYLE POPUP.CSS 

function appliquerStylePopup(popup) {
	console.log("style appliqué", popup);
    var lien = popup.document.createElement('link');
    lien.rel = 'stylesheet';
    lien.href = new URL('assets/popup.css', window.location.href).href;  
    popup.document.head.appendChild(lien);
}

// POPUP D'AUTHENTIFICATION
var PopupAuthentif = null; //on vient initialiser que l'authentification n'a pas eu lieu

function OpenPopupAuth(onSuccess) {
    if (PopupAuthentif == null || PopupAuthentif.closed) {
        PopupAuthentif = window.open("", "Authentification", "width=400,height=400"); //on ouvre le popup d'authentification pour le joueur s'il ne l'a pas encore fait

        if (!PopupAuthentif) {
            alert("Le popup a été bloqué. Autorise les popups pour ce site."); //on vient gérer le problème de blocage des popup
            return;
        }

        appliquerStylePopup(PopupAuthentif);
        PopupAuthentif.document.body.innerHTML =
            '<form id="formAuth">' +
                '<h1>Authentification</h1>' +
                '<label>Username: <input type="text" name="user" required></label>' +
                '<button id="debutJeu" type="submit">Se connecter</button>' +
                '<p id="erreurAuth" style="color:red"></p>' +
            '</form>';

        const form = PopupAuthentif.document.getElementById('formAuth');
        form.addEventListener('submit', (event) => envoyerAuth(event, onSuccess));
        //var debutJeu = true
    }
    PopupAuthentif.focus();
}

async function envoyerAuth(event, onSuccess) { //ici
    event.preventDefault();

    const form = event.target;
    const donnees = new URLSearchParams(new FormData(form));

    try {
        const reponse = await fetch('/login', {
            method: 'POST',
            body: donnees
        });

        if (reponse.ok) {
            const data = await reponse.json();
            console.log('Réponse /login :', data);
            ClosePopupAuth();
            onSuccess(data.user);
        } else {
            form.querySelector('#erreurAuth').textContent = 'Échec de la connexion.';
        }
    } catch (e) {
        form.querySelector('#erreurAuth').textContent = 'Erreur réseau.';
    }
}

function ClosePopupAuth() {
    if (PopupAuthentif && !PopupAuthentif.closed) {
        PopupAuthentif.close();
        PopupAuthentif = null;
    }
}


async function chargerHallOfFame() {
    const liste = document.getElementById('hallOfFame');
    if (!liste) return;

    const reponse = await fetch('scores');
    if (!reponse.ok) return;

    liste.innerHTML = '';
    for (const joueur of await reponse.json()) {
        const li = document.createElement('li');
        li.textContent = joueur.nom + ' : ' + joueur.score + ' points';
        liste.appendChild(li);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    chargerHallOfFame();
});



Vue.createApp({
    data() {
        return {
            utilisateur: null
        };
    },
    methods: {
        ouvrirPopup() {
            OpenPopupAuth((nom) => {
                this.utilisateur = nom;
                window.location.href = '/map';
            });
        }
    }
}).mount('#Identif');