# Lucarne

Référencement des matchs de football féminin : calendrier, résultats et fiches de match, en français et en anglais.

[![CI](https://github.com/robinjosselin5-web/lucarne/actions/workflows/ci.yml/badge.svg?branch=develop)](https://github.com/robinjosselin5-web/lucarne/actions/workflows/ci.yml)
[![Deploy](https://github.com/robinjosselin5-web/lucarne/actions/workflows/deploy.yml/badge.svg)](https://github.com/robinjosselin5-web/lucarne/actions/workflows/deploy.yml)

**En production : https://lucarne.team**

## Stack

| Couche | Outils |
|---|---|
| Client | React 19, React Router 7, i18next (FR/EN), Vite |
| Serveur | Node.js 24, Express 4, TypeScript |
| Base de données | MySQL 8.4 |
| Qualité | Biome, TypeScript strict, Jest + Supertest (serveur), Vitest (client) |
| Livraison | Docker, GitHub Actions, ghcr.io, Traefik + Let's Encrypt sur un VPS |

## Prérequis

- Node.js 24 (voir `.nvmrc`)
- Docker Desktop
- Git

## Démarrage en local

### 1. Installer

```bash
git clone https://github.com/robinjosselin5-web/lucarne.git
cd lucarne
npm install
```

`npm install` active aussi les hooks Git du projet (`.git-hooks`) : vérification du nom de branche, du format des commits et du code avant chaque commit.

### 2. La base MySQL (dans Docker)

```bash
docker run -d --name lucarne-mysql \
  -p 127.0.0.1:3306:3306 \
  -e MYSQL_ROOT_PASSWORD=<mot_de_passe_root> \
  -e MYSQL_DATABASE=lucarne \
  -e MYSQL_USER=lucarne \
  -e MYSQL_PASSWORD=<mot_de_passe> \
  -v lucarne-mysql-data:/var/lib/mysql \
  mysql:8.4
```

Le port est publié sur `127.0.0.1` uniquement : la base n'est pas joignable depuis le réseau.

Droits sur la base de test (une seule fois) :

```bash
docker exec -it lucarne-mysql mysql -uroot -p -e "GRANT ALL ON lucarne_test.* TO 'lucarne'@'%';"
```

### 3. Les variables d'environnement

Copier chaque modèle et remplir les valeurs. Les fichiers `.env` ne sont jamais commités.

| Modèle | Copie | Utilisé par |
|---|---|---|
| `server/.env.sample` | `server/.env` | `npm run dev` |
| `server/.env.test.sample` | `server/.env.test` | `npm test` (base `lucarne_test`, vidée à chaque lancement) |
| `client/.env.sample` | `client/.env` | Vite |
| `.env.sample` | `.env` | `docker compose` (l'image de production en local) |

### 4. Lancer

```bash
npm run db:migrate   # crée les tables
npm run db:seed      # données de démonstration
npm run dev          # client : http://localhost:3000 — API : http://localhost:3310
```
Comptes de démonstration créés par `npm run db:seed` (local uniquement, jamais en production) : `admin@lucarne.test`, `contributeur@lucarne.test`, `membre@lucarne.test`. Le mot de passe est défini dans `server/database/fixtures/UserSeeder.ts`.

## Commandes

| Commande | Rôle |
|---|---|
| `npm run dev` | Client et serveur en mode développement |
| `npm test` | Tous les tests (client et serveur) |
| `npm run check:ci` | Biome sur tout le dépôt + vérification des types (comme la CI) |
| `npm run check:fix` | Corrige le formatage des fichiers indexés |
| `npm run db:migrate` | Applique le schéma (idempotent) |
| `npm run db:seed` | Insère les données de démonstration |
| `npm run db:reset` | Supprime et recrée la base (jamais en production) |
| `docker compose up --build` | L'image de production en local, sur http://localhost:3320 |

## Structure

```
client/                  Application React (Vite)
server/                  API Express
  src/modules/           Une fonctionnalité = un dossier (actions, repository, routes)
  database/              Schéma, migrations, seeders
  tests/                 Tests Jest + Supertest
deploy/traefik/          Reverse proxy du VPS
docs/                    Documentation d'exploitation
.github/workflows/       CI, déploiement, retour arrière
Dockerfile               Image de production (multi-stage)
docker-compose.yml       Image de production en local (app + MySQL)
docker-compose.prod.yml  Production, derrière Traefik
```

## Contribuer

### Branches

- `main` : la production. Chaque fusion est déployée automatiquement.
- `develop` : l'intégration.
- `feature/US-XX-sujet` : une user story ; `fix/sujet` : un correctif.

Une branche part de `develop` à jour, fait l'objet d'**une** PR vers `develop`, puis est supprimée.

### Commits et PR

- Messages au format [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `ci:`, `docs:`…), en anglais.
- Vers `develop` : *Squash and merge*. Le **titre de la PR** devient le message du commit : il est vérifié par la CI.
- De `develop` vers `main` (livraison) : *Create a merge commit*.
- `main` et `develop` sont protégées : PR obligatoire et CI verte (lint, types, tests, build Docker, workflows, conventions).

## Production

Le déploiement, le retour arrière, les journaux et les sauvegardes sont décrits dans [docs/exploitation.md](docs/exploitation.md).

## Licence

[MIT](LICENSE.md)