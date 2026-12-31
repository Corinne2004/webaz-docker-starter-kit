<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8">
    <title>Identification</title>
    <link rel="stylesheet" href="assets/login.css">
    
  </head>
  <body>
    <div id="corps">
    <h1>Pomme de reinette et pomme d'API</h1>

    <div id="explications">
        
        <div id="regles">
            <h2>Règles du jeu </h2>
            <p>Bienvenue dans notre charmant jeu où votre mission, si vous l'acceptez, sera de réunir les ingrédients pour une merveilleuse recette de gâteau aux pommes. Vous aurez quatre précieux ingrédients à réunir mais attention : certains sont bloqués et nécessitent un code ou un autre objet pour être débloqués.</p>
            <p>Vous serez chronométrés pendant toute la durée de cette mission. <br>Réunissez les ingrédients le plus vite possible pour faire le meilleur score !</p>
            <p>Pour votre premier ingrédient, <b>rendez-vous à la capitale du grenier de l'Europe !</b></p>
            <h3>Bonne chance !</h3>
        </div>
        <div id="bestscores">
            <p id = "titretable">Hall of fame</p>
            <ol id="hallOfFame"></ol>
        </div>
    </div>


    <div id="Identif" v-cloak>
    <p v-if="utilisateur">Connecté en tant que {{ utilisateur }}</p>
    <template v-else>
        <p > C'est parti ! </p>
        <button @click="ouvrirPopup"></button>
    </template>
</div>

<div id="pommes">
            <img src = "https://www.gifsgratuits.fr/pomme/p1-(1).gif" alt="pomme qui tourne 1">
            <img src = "https://www.gifsgratuits.fr/pomme/p1-(1).gif" alt="pomme qui tourne 2">
            <img src = "https://www.gifsgratuits.fr/pomme/p1-(1).gif" alt="pomme qui tourne 3">
        </div>    
</div>


    <script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
    <script src="assets/login.js"></script>
    
    <?php
    /*
    if (isset($user)){
        echo "<p>Bonjour ".$user;
        // echo "<p><a href='/logout'>Deconnexion</a></p>";
        echo "<p><a href='/map'>Jouer</a></p>";
        echo "<p><a href='/login?log=out'>Deconnexion</a></p>";
    }else{
        echo '<form method="post" action="/login">
                <div>
                    <label>Username: <input type="text" name="user"></label>
                </div>
                <div>
                    <button>Envoyer</button>
                </div>
            </form>';
    }*/
    ?>
    
    </div>
</body>
</html>