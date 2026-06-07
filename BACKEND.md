# Backend EcoGestion Academy

## Lancer le site avec backend

Option simple sur Windows:

```text
Double-clique sur start-backend.bat
```

Ou depuis ce dossier:

```bash
node backend/server.js
```

Puis ouvre:

```text
http://localhost:3000
```

## Compte admin initial

Au premier lancement, le backend cree un admin:

```text
Email: admin@ecogestion.tn
Mot de passe: admin123
```

Tu peux changer le mot de passe initial avant le premier lancement avec:

```bash
set ADMIN_PASSWORD=tonMotDePasse
node backend/server.js
```

## Donnees

Le backend garde les donnees ici:

```text
backend/data/db.json
```

Ce fichier contient les utilisateurs, sessions et codes recus. Pour une vraie production, il faudra remplacer ce fichier par une vraie base de donnees comme PostgreSQL, MySQL ou MongoDB.

## Routes principales

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/admin/login`
- `POST /api/password-reset/request`
- `POST /api/password-reset/confirm`
- `GET /api/admin/password-resets`
- `GET /api/admin/users`

## Render

Le fichier `render.yaml` permet a Render de lire la configuration automatiquement.

Sur Render, choisis un deploy depuis Blueprint/YAML si l'option Web Service n'apparait pas.
