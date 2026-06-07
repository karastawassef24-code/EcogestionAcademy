# EcoGestion Academy

Prototype de site web pour les eleves du baccalaureat Economie et Gestion en Tunisie.

## Ouvrir le site

1. Ouvre ce dossier dans VS Code.
2. Ouvre `index.html`.
3. Clique avec le bouton droit puis choisis `Open with Live Server` si tu as l'extension Live Server.
4. Sans Live Server, tu peux aussi double-cliquer sur `index.html`.

## Fonctionnalites incluses

- Page d'accueil pour EcoGestion Academy.
- Creation de compte eleve.
- Connexion.
- Bibliotheque avec resumes, exercices corriges, anciens bacs et corrections.
- Contenus premium verrouilles tant que l'abonnement n'est pas valide.
- Page D17 ou l'eleve envoie une capture d'ecran du paiement.
- Interface admin pour verifier la capture et activer l'acces premium.

## Pages separees

- `index.html`: accueil.
- `login.html`: connexion.
- `signup.html`: inscription.
- `library.html`: resumes, exercices et anciens bacs.
- `subject.html`: page automatique d'une matiere avec resumes, exercices et bacs depuis 2013.
- `subscribe.html`: abonnement D17 et envoi de capture.
- `admin.html`: validation manuelle des abonnements.
- `admin/admin-login.html`: login separe pour l'administrateur.
- `admin/admin-dashboard.html`: site admin separe pour statistiques, demandes D17 et gestion des eleves.
- `pages.js`: logique partagee entre toutes les pages separees.

## Notification email

Le prototype ajoute les demandes dans l'interface admin et indique l'email admin `karastawassef24@gmail.com`.
Pour envoyer un vrai email automatiquement, il faut connecter un backend ou un service comme EmailJS, Formspree, Netlify Forms ou Firebase.

## Email mot de passe oublie

Le code de verification doit etre envoye a l'email de l'eleve depuis `ecogestionacademytn@gmail.com`.
Le projet est pret pour EmailJS: configure `PASSWORD_RESET_EMAIL_CONFIG` dans `pages.js` avec `publicKey`, `serviceId` et `templateId`.
Dans le template EmailJS, utilise les variables `to_email`, `to_name`, `from_email`, `reply_to`, `subject`, `message` et `verification_code`.
Le texte envoye est: `Voici votre code de verification EcoGestion Academy: {{verification_code}}. Utilisez ce code pour choisir un nouveau mot de passe.`

## Compte admin de test

- Email: `admin@ecogestion.tn`
- Mot de passe: `admin123`

## Modifier le numero D17

Dans `script.js`, change cette ligne:

```js
const D17_PHONE_NUMBER = "+216 00 000 000";
```

Remplace le faux numero par ton vrai numero associe a D17.

## Important

Ce prototype stocke les comptes et les demandes dans le navigateur avec `localStorage`.
Pour un vrai lancement public, il faudra ajouter un vrai backend, une base de donnees, une securite serveur et un stockage protege pour les captures de paiement.

## Firebase

La configuration Firebase est ajoutee dans `firebase-config.js`.
L'inscription et la connexion eleve utilisent Firebase Auth + Firestore quand Firebase est disponible.
La connexion admin verifie le champ `role: "admin"` dans Firestore.
Lis `FIREBASE_SETUP.md` pour creer le compte admin, publier `firestore.rules` et publier `storage.rules`.

## Backend Node.js

Un backend local est ajoute dans `backend/server.js`.
Double-clique sur `start-backend.bat`, puis ouvre `http://localhost:3000`.
Lis `BACKEND.md` pour les routes et le compte admin initial.
