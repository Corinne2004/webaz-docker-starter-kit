<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8">
    <title>Identification</title>
  </head>
  <body>
    <h1>Identification :</h1>
    
    <div id="authentif">
    <?php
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
    }
    ?>
    </div>
</body>
</html>