# SEDERO COMPANY — Site catalogue PC

Site Next.js prêt pour Vercel, avec dashboard admin pour gérer ton catalogue de PC sans toucher au code.

## ✨ Fonctionnalités

- **Catalogue public** avec filtres : marque, RAM, prix max, état, recherche texte
- **Page détail** par PC avec galerie photos multiples
- **Bouton WhatsApp** qui pré-remplit un message avec le PC choisi (ton numéro)
- **Dashboard admin** protégé par mot de passe (`/admin`) pour :
  - Ajouter un PC
  - Modifier un PC existant
  - Supprimer un PC
  - Marquer en rupture de stock
- **Design moderne minimaliste** noir/blanc avec accents orange
- **100% responsive** mobile + desktop
- **Stockage** : Vercel KV (Redis) en production, fichier JSON en local

---

## 🚀 Démarrage rapide

### 1. Installer

```bash
npm install
```

### 2. Configurer

Copie `.env.example` en `.env.local` et remplis :

```bash
cp .env.example .env.local
```

```env
ADMIN_PASSWORD=mon_mot_de_passe_solide
NEXT_PUBLIC_WHATSAPP_NUMBER=22961000000   # ton numéro WhatsApp Sedero (sans + ni espaces)
```

### 3. Lancer en local

```bash
npm run dev
```

→ ouvre http://localhost:3000
→ admin sur http://localhost:3000/admin

---

## ☁️ Déployer sur Vercel

### Étape 1 — Pousser le code sur GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/TON_USER/sedero-shop.git
git push -u origin main
```

### Étape 2 — Importer dans Vercel

1. Va sur [vercel.com](https://vercel.com)
2. **New Project** → importe ton repo GitHub
3. Framework : **Next.js** (auto-détecté)
4. Avant de déployer, ajoute les variables d'environnement :
   - `ADMIN_PASSWORD` = ton mot de passe
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` = `22961000000` (ton numéro)
5. Clique **Deploy**

### Étape 3 — Activer le stockage permanent (Vercel KV)

⚠️ **IMPORTANT** : sans cette étape, les PC ajoutés via le dashboard seront perdus à chaque redéploiement.

1. Dans ton projet Vercel → onglet **Storage**
2. Clique **Create Database** → choisis **KV** (Redis)
3. Donne-lui un nom (ex: `sedero-kv`) → **Create**
4. Connecte-le à ton projet → coche l'environnement **Production** (et Preview/Development si tu veux)
5. Vercel ajoute automatiquement les variables `KV_*` à ton projet
6. **Redéploie** ton projet (onglet Deployments → ⋯ → Redeploy)

À partir de là, tous les ajouts via `/admin` sont sauvegardés durablement. ✅

### Plan gratuit

Vercel KV inclut un quota gratuit largement suffisant pour un catalogue de PC (jusqu'à 30 000 requêtes/mois et 256 Mo de stockage). Aucun frais.

---

## 📷 Comment ajouter des images aux PC ?

Dans le dashboard admin, le champ **Images** attend des **URL** (une par ligne).

3 options recommandées :

### Option A — Cloudinary (gratuit, recommandé)
1. Crée un compte gratuit sur [cloudinary.com](https://cloudinary.com)
2. Upload tes photos
3. Copie l'URL et colle-la dans le formulaire

### Option B — Imgur
1. Va sur [imgur.com](https://imgur.com), upload
2. Clic droit sur l'image → "Copier l'adresse de l'image"

### Option C — Dossier `/public` du projet
1. Place tes photos dans `/public/pcs/`
2. Pousse sur GitHub → Vercel redéploie
3. Dans le formulaire, mets l'URL : `/pcs/mon-pc.jpg`

> 💡 Pour un usage 100% intégré, tu peux ajouter plus tard un upload direct via Vercel Blob Storage. Dis-moi si tu veux qu'on l'intègre.

---

## 🛠️ Structure du projet

```
sedero-shop/
├─ app/
│  ├─ page.tsx                  # Accueil + catalogue
│  ├─ catalogue.tsx             # Composant catalogue avec filtres
│  ├─ pc/[id]/
│  │  ├─ page.tsx               # Page détail d'un PC
│  │  └─ detail.tsx             # Composant client
│  ├─ admin/
│  │  ├─ page.tsx               # Routeur admin (login ou dashboard)
│  │  ├─ login.tsx              # Écran de connexion
│  │  └─ dashboard.tsx          # Dashboard CRUD
│  └─ api/
│     ├─ pcs/                   # CRUD des PC
│     └─ auth/                  # Login/logout
├─ lib/
│  ├─ store.ts                  # Couche stockage (KV ou JSON)
│  ├─ auth.ts                   # Helpers auth
│  ├─ types.ts                  # Type PC
│  └─ utils.ts                  # FCFA, lien WhatsApp
├─ data/pcs.json                # Données seed (3 PC démo)
└─ public/                      # Images statiques
```

---

## 🔒 Sécurité

- Le mot de passe admin est stocké uniquement dans la variable d'env `ADMIN_PASSWORD`
- Cookie httpOnly + sameSite + secure en production
- Toutes les routes API d'écriture (POST/PUT/DELETE) vérifient l'authentification
- ⚠️ Choisis un mot de passe d'au moins 16 caractères, idéalement aléatoire

---

## 🎨 Personnaliser le design

- Couleur d'accent (orange par défaut) : modifie `--accent` dans `app/globals.css` et `accent` dans `tailwind.config.js`
- Polices : `Fraunces` (titres) + `Inter Tight` (texte) — change dans `app/globals.css` (import Google Fonts) et `tailwind.config.js`
- Logo : modifie le bloc `<span>SEDERO</span>` dans les headers (3 fichiers : `catalogue.tsx`, `pc/[id]/page.tsx`, `admin/dashboard.tsx`)

---

## 💬 Support

Pour toute évolution (upload direct des images, paiement Mobile Money intégré, multilingue FR/EN, intégration WhatsApp Business API…), reviens vers Claude — l'architecture est faite pour évoluer proprement.

— Bon lancement, Sewanou 🚀
