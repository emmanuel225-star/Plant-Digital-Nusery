# Plant. — Digital Nursery
 
Site web pédagogique qui présente les gestes d'une pépinière, du semis au repiquage, à travers un parcours visuel en six étapes illustré par des vidéos.
 
## Aperçu
 
- Page d'accueil avec présentation du projet
- Parcours en six étapes : préparer, semer, faire germer, accompagner, endurcir, repiquer
- Cartes avec vidéo pour chaque geste (lecture au clic)
- Section sur la pépinière connectée (capteurs, panneaux découpés au laser, repérage par drone)
- Ressources pour aller plus loin (Chambres d'agriculture, CIRAD, INRAE)
- Design responsive (ordinateur, tablette, mobile)
 
## Technologies
 
- HTML5
- CSS3
- JavaScript (sans framework)
- Polices Google Fonts : DM Sans et Playfair Display
 
## Structure du projet
 
```
├── index.html      # Structure de la page
├── style.css       # Styles et mise en page
├── script.js       # Lecture des vidéos au clic
├── videos/         # Vidéos des gestes (geste01.mp4 à geste06.mp4)
├── images/         # Images du site
└── .prettierrc     # Configuration du formatage du code
```
 
## Lancer le projet
 
1. Télécharge ou clone le dossier du projet.
2. Ouvre-le dans VS Code.
3. Lance `index.html` avec l'extension **Live Server**, ou ouvre le fichier directement dans ton navigateur.
 
Aucune installation n'est nécessaire.
 
## Ajouter une vidéo
 
1. Place le fichier MP4 (H.264) dans le dossier `videos/`.
2. Ajoute-le dans la carte correspondante :
 
```html
<article class="carte-geste">
  <div class="visuel-geste">
    <video muted loop controls playsinline preload="metadata" src="videos/nom-du-fichier.mp4"></video>
  </div>
  <div class="copie-carte">
    <h3>Titre du geste</h3>
  </div>
</article>
```
 
## Auteur
 
Emmanuel Toure

 
