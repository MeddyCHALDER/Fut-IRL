# ⚽ Fut-IRL — Fantasy Football & League Manager  

Application web pour créer des **cartes de joueurs**, gérer des **équipes** et des **ligues**, saisir des **matchs** et suivre des **statistiques** en temps réel.  

Stack : **Next.js 15 (App Router) + TypeScript + Prisma + PostgreSQL (Neon) + Cloudinary + Netlify**  

---

## ✨ Fonctionnalités actuelles
- Création et affichage de **cartes de joueurs**  
- **Upload d’images** avec Cloudinary  
- Dashboard pour gérer les joueurs et leurs infos  
- Données persistées dans une base **PostgreSQL (Neon)** via Prisma  

---

## 🚀 Roadmap
Fonctionnalités à venir :  
- **Ligues & saisons** : création, gestion et personnalisation  
- **Équipes** : logo, effectif, rôles (owner, manager, coach)  
- **Calendrier des matchs** : planification des rencontres (home/away, date, lieu)  
- **Feuille de match** : saisie du score et des événements (buts, passes, cartons, remplacements)  
- **Statistiques joueurs** : buts, passes, minutes jouées, cartons  
- **Classements automatiques** : points, V-N-D, différence de buts, séries  
- **Dashboards complets** : vue ligue, vue équipe, vue joueur  

---

## 🛠️ Installation locale

### 1. Cloner le repo
```bash
git clone https://github.com/ton-user/fut-irl.git
cd fut-irl 
```
### 2. Installer les dépendances
npm install
### 3. Configurer les variables d’environnement
Crée un fichier ```.env``` à la racine :
# Neon PostgreSQL (connection string pooled)
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DB?sslmode=require&pgbouncer=true"

# Cloudinary
CLOUDINARY_CLOUD_NAME=xxxx
CLOUDINARY_API_KEY=xxxx
CLOUDINARY_API_SECRET=xxxx

# Pour usage client (upload unsigned si besoin)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=xxxx
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=xxxx

⚠️ Ne commit jamais ton fichier ```.env``` (il est ignoré par ```.gitignore```).

### 4. Lancer la DB (Prisma migrations)

```npx prisma migrate dev```

(Optionnel : voir et éditer les données avec Prisma Studio) :

```npx prisma studio```

### 5. Lancer en dev

```npm run dev```

## 🌐 Déploiement sur Netlify

- Connecter le repo GitHub à Netlify
- Dans Site settings → Build & deploy → Environment variables, ajouter les variables 
 (```DATABASE_URL```, ```CLOUDINARY_*```, ```NEXT_PUBLIC_*```)
- Modifier la commande de build en :
```npx prisma migrate deploy && npm run build```
- Lancer un déploiement (Clear cache and deploy site)

## 📂 Structure principale

```
/src
  /app
    /(dashboard)     → Pages dashboard
    /api             → Routes API (Next.js App Router)
  /components        → Composants React (UI, PlayerCard, etc.)
/prisma
  schema.prisma      → Modèles Prisma
  seed.ts            → Données de départ (optionnel)

```

## 🧩 Scripts utiles

```
npm run dev         # Lancer en mode dev
npm run build       # Build de prod
npm run start       # Lancer en prod
npx prisma studio   # UI pour gérer la DB
npx prisma migrate dev -n init   # Nouvelle migration
npx prisma db seed  # Seed de données (si configuré)
```

## 👨‍💻 Stack technique

- Frontend : Next.js 15 + TypeScript
- Backend : API Routes (App Router)
- Database : PostgreSQL (Neon) + Prisma
- Cloud :
1. Netlify (hébergement)
2. Cloudinary (médias / images)

## 📌 Auteur

Développé par CHALDER Meddy
Projet fullstack pour la gestion de cartes, ligues et matchs de football ⚽

