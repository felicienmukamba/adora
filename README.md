# 🎓 Collège Adora — Système de Gestion des Pièces Scolaires & Archives

Une application web moderne, sécurisée et performante conçue pour digitaliser l'ensemble de la gestion administrative, académique et archivistique du **Collège Adora**.

---

## 📚 Guides & Documentation

📖 **Guides Principaux**
- 🚀 [Guide d'Installation Complet](GUIDE_INSTALLATION.md) - Installation détaillée avec approche pédagogique
- 👨‍💻 [Guide du Développeur](GUIDE_DEVELOPPEUR.md) - Guide complet avec approche par compétences et situations
- ⚡ [Démarrage Rapide](QUICKSTART.md) - Installation en 5 minutes
- 📋 [Résumé du Projet](PROJECT_SUMMARY.md) - Vue d'ensemble technique
- 🔧 [Guide d'Implémentation](IMPLEMENTATION.md) - Détails techniques
- 👤 [Guide Utilisateur](GUIDE_UTILISATEUR_COLLEGE_ADORA.md) - Guide pour les utilisateurs finaux

---

## �📌 Sommaire
- [Aperçu de l'application](#-aperçu-de-lapplication)
- [Fonctionnalités clés](#-fonctionnalités-clés)
- [Architecture & Stack Technique](#-architecture--stack-technique)
- [Structure du Projet](#-structure-du-projet)
- [Modèle de Données (Prisma)](#-modèle-de-données-prisma)
- [Guide d'Installation & Démarrage](#-guide-dinstallation--démarrage)
- [Comptes de Démonstration (Seed)](#-comptes-de-démonstration-seed)
- [Variables d'Environnement](#-variables-denvironnement)
- [Commandes Utiles](#-commandes-utiles)

---

## 🏢 Aperçu de l'application

Le **Collège Adora System** répond au besoin critique de centraliser et sécuriser :
1. Les dossiers administratifs des élèves (actes de naissance, certificats).
2. Le suivi académique (inscriptions, notes, bulletins périodiques).
3. Le contrôle strict des emprunts/retraits de pièces physiques (dossiers scolaires).
4. La traçabilité totale des actions administratives via un journal d'audit.

---

## ✨ Fonctionnalités clés

### 🔑 1. Authentification & Contrôle d'Accès (RBAC)
- Gestion fin des rôles : `SUPER_ADMIN`, `ADMIN` (Secrétariat), `DIRECTOR` (Direction/Préfet), `TEACHER` (Enseignant), `ARCHIVE_AGENT` (Archiviste).
- Sécurisation des routes et Server Actions via **NextAuth.js**.

### 👨‍🎓 2. Gestion des Élèves & Inscriptions
- Inscription et réinscription annuelle d'élèves.
- Numéros de matricule uniques générés automatiquement.
- Affectation aux sections (`SchoolSection`) et classes (`SchoolClass`).

### 📊 3. Notes & Bulletins Scolaires
- Saisie des notes par matière (`ClassSubject`) et période d'évaluation (`EvaluationPeriod`).
- Calcul automatique des moyennes, pourcentages et rangs.
- Validation des bulletins par la Direction avant publication.

### 📁 4. Archives & Retrait de Dossiers
- Numérisation et archivage des pièces scolaires (`SchoolDocument`).
- Traçabilité des emprunts physiques (`FileWithdrawal`) avec gestion des dates de retour prévues/effectives.

### 🛡️ 5. Sécurité & Traçabilité (Audit Log)
- Enregistrement de chaque action sensible (création, modification, suppression) dans `AuditLog`.
- Capture de l'auteur, de l'adresse IP et de l'agent utilisateur.

---

## 🛠️ Architecture & Stack Technique

| Sfe / Layer | Technologie | Description |
|---|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) | Server Components & Server Actions |
| **Langage** | [TypeScript 5.7](https://www.typescriptlang.org/) | Typage statique strict |
| **Style & UI** | [Tailwind CSS v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) | Composants UI accessibles et modulaires |
| **ORM** | [Prisma v6](https://www.prisma.io/) | Modélisation et requêtage de base de données |
| **Base de données** | **SQLite** *(Dev)* / **PostgreSQL** *(Prod)* | Stockage relationnel flexible |
| **Authentification** | [NextAuth.js v4](https://next-auth.js.org/) | Gestion des sessions et hachage `bcryptjs` |
| **Icônes** | [Lucide React](https://lucide.dev/) | Jeu d'icônes vectorielles |

---

## 📂 Structure du Projet

```text
college-adora-system/
├── app/                  # Application Next.js (Pages, Layouts, API Routes)
├── components/           # Composants React réutilisables (shadcn/ui & UI métier)
├── lib/                  # Utilitaires, configurations (prisma client, auth config, helpers)
├── prisma/               # Fichiers ORM
│   ├── schema.prisma     # Définition des 15 modèles de la BDD
│   └── seed.ts           # Script de peuplement initial de la BDD
├── public/               # Assets statiques (Logos, images)
├── .env                  # Fichier de variables d'environnement (Non commité)
├── .env.example          # Modèle de variables d'environnement
├── package.json          # Dépendances et scripts NPM
└── tsconfig.json         # Configuration TypeScript



### 🚀 Guide de Démarrage Rapide (Complet)

Suivez cette séquence exacte de commandes pour initialiser le client Prisma, synchroniser la base SQLite et démarrer l'application :

```bash
# 1. Installer les dépendances du projet
npm install

# 2. Générer le client Prisma TypeScript (adapté au schéma SQLite)
npx prisma generate

# 3. Synchroniser la structure de la base de données et créer `dev.db`
npx prisma db push

# 4. Injecter les données de test (Rôles, Admin, Année académique, Élèves)
npx prisma db seed

# 5. Lancer le serveur de développement Next.js
npm run dev
```

---

## 🌐 Déploiement sur Vercel

### Prérequis
- Compte Vercel
- Base de données PostgreSQL (pour la production)

### Étapes de déploiement

1. **Préparer les variables d'environnement sur Vercel :**
   ```
   DATABASE_URL=postgresql://user:password@host:port/database?schema=public
   NEXTAUTH_URL=https://your-domain.vercel.app
   NEXTAUTH_SECRET=votre-secret-securise
   ```

2. **Connecter le dépôt Git à Vercel**

3. **Configurer les commandes de build dans Vercel :**
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

4. **Migrer la base de données PostgreSQL :**
   ```bash
   # En local avec la base de production
   DATABASE_URL="postgresql://..." npx prisma migrate deploy
   npx prisma db seed
   ```

5. **Déployer et tester**

---

## 🎯 Nouvelles fonctionnalités récentes

- **Landing page moderne** adaptée à Bukavu avec statistiques et informations de contact
- **Système de comptes élèves** avec authentification JWT et portail dédié
- **Sidebar dynamique** basé sur les rôles utilisateurs
- **Notifications toast** avec Sonner pour les messages de succès/erreur
- **Gestion de profil utilisateur** avec modification des informations personnelles et mot de passe
- **CRUD complet** pour toutes les entités (classes, sections, matières, périodes, rôles, etc.)
- **Upload sécurisé de documents** avec validation et stockage privé