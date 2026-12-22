<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8">
    <title>Identification</title>
    <link rel="stylesheet" href="assets/login.css">
    
  </head>
  <body>
    <div id="corps">

    <div id="regles">
        <h3>Pomme de reinette et pomme d'happy</h3>
        <h4>Règles du jeu </h4>
        <p>Bienvenue dans notre charmant jeu où votre mission, si vous l'acceptez, sera de réunir les ingrédients pour une merveilleuse recette de gâteau aux pommes. Vous aurez quatre précieux ingrédients à réunir mais attention : certains sont bloqués et nécessitent un code ou un autre objet pour être débloqués. Vous serez chronométrés pendant toute la durée de cette mission. Réunissez les ingrédients le plus vite possible pour faire le meilleure score !</p>
        <h4>Bonne chance !</h4>
        <p>Pour votre premier ingrédient, rendez-vous dans la charmante ville d'Eu !</p>
    </div>


    <div id="Identif" v-cloak>
    <p v-if="utilisateur">Connecté en tant que {{ utilisateur }}</p>
    <template v-else>
        <p>Non connecté</p>
        <button @click="ouvrirPopup">Jouer</button>
    </template>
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