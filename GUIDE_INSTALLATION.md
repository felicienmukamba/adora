# 🚀 Guide d'Installation - Collège Adora System

## 📚 Table des Matières

1. [Introduction](#introduction)
2. [Prérequis](#prérequis)
3. [Approche par Compétences](#approche-par-compétences)
4. [Approche par Situation](#approche-par-situation)
5. [Installation Détaillée](#installation-détaillée)
6. [Configuration](#configuration)
7. [Vérification](#vérification)
8. [Dépannage](#dépannage)
9. [Ressources](#ressources)

---

## 🎯 Introduction

Ce guide vous accompagne pas à pas dans l'installation et la configuration du système de gestion du Collège Adora. Il adopte une approche pédagogique basée sur les compétences et les situations réelles pour faciliter la compréhension et la résolution de problèmes.

### Objectifs du Guide

- ✅ Installer l'environnement de développement complet
- ✅ Configurer la base de données
- ✅ Lancer l'application localement
- ✅ Comprendre l'architecture du système
- ✅ Résoudre les problèmes d'installation courants

---

## 🔧 Prérequis

### Compétence 1 : Vérification de l'Environnement

**Objectif** : S'assurer que votre machine dispose de tous les outils nécessaires.

#### Liste des Prérequis

| Outil | Version Minimum | Vérification |
|-------|------------------|--------------|
| Node.js | 18.x ou supérieur | `node --version` |
| npm ou pnpm | Dernière version | `npm --version` ou `pnpm --version` |
| Git | Dernière version | `git --version` |
| Éditeur de code | VS Code recommandé | - |

#### Situation d'Apprentissage

Vous êtes un nouveau développeur. Vous devez vérifier si votre environnement est prêt pour l'installation.

#### Étapes de Vérification

1. **Vérifier Node.js**
   ```bash
   node --version
   # Output attendu : v18.x.x ou supérieur
   ```

2. **Si Node.js n'est pas installé**
   - Télécharger sur [nodejs.org](https://nodejs.org/)
   - Installer la version LTS (Long Term Support)
   - Redémarrer votre terminal

3. **Vérifier npm/pnpm**
   ```bash
   npm --version
   # ou
   pnpm --version
   ```

4. **Vérifier Git**
   ```bash
   git --version
   ```

#### Critères de Validation
- ✅ Node.js version 18+ installé
- ✅ npm ou pnpm fonctionnel
- ✅ Git installé et configuré
- ✅ VS Code installé (optionnel mais recommandé)

---

## 🎓 Approche par Compétences

### Compétence 2 : Clonage et Préparation du Projet

**Objectif** : Récupérer le code source et préparer l'environnement de travail.

#### Situation d'Apprentissage

Vous avez reçu l'accès au repository du projet. Vous devez le cloner et préparer votre espace de travail.

#### Étapes à Suivre

1. **Cloner le Repository**
   ```bash
   git clone <repository-url>
   cd college-adora-system
   ```

2. **Explorer la Structure du Projet**
   ```bash
   ls -la
   # Vous devriez voir : app/, components/, lib/, prisma/, etc.
   ```

3. **Vérifier les Fichiers de Configuration**
   ```bash
   cat package.json
   cat .env.example
   ```

#### Critères de Validation
- ✅ Le projet est cloné localement
- ✅ La structure des dossiers est correcte
- ✅ Les fichiers de configuration sont présents

---

### Compétence 3 : Installation des Dépendances

**Objectif** : Installer toutes les bibliothèques nécessaires au fonctionnement de l'application.

#### Situation d'Apprentissage

Vous devez installer les dépendances du projet pour pouvoir le lancer.

#### Étapes à Suivre

1. **Installer les Dépendances avec npm**
   ```bash
   npm install
   ```

   **OU avec pnpm (recommandé pour la vitesse)**
   ```bash
   pnpm install
   ```

2. **Vérifier l'Installation**
   ```bash
   ls node_modules
   # Vous devriez voir de nombreux dossiers de packages
   ```

3. **Vérifier les Scripts Disponibles**
   ```bash
   npm run
   # ou
   pnpm run
   ```

#### Compréhension des Dépendances Clés

| Package | Rôle |
|---------|------|
| next | Framework React |
| react | Bibliothèque UI |
| prisma | ORM pour la base de données |
| next-auth | Authentification |
| tailwindcss | Framework CSS |
| bcryptjs | Hachage des mots de passe |

#### Critères de Validation
- ✅ `node_modules` est créé
- ✅ Aucune erreur d'installation
- ✅ Les scripts npm sont disponibles

---

### Compétence 4 : Configuration de l'Environnement

**Objectif** : Configurer les variables d'environnement nécessaires au fonctionnement de l'application.

#### Situation d'Apprentissage

L'application nécessite des variables d'environnement pour fonctionner (connexion BDD, secrets, etc.).

#### Étapes à Suivre

1. **Créer le Fichier .env**
   ```bash
   cp .env.example .env
   ```

2. **Éditer le Fichier .env**
   ```bash
   # Avec VS Code
   code .env
   
   # Ou avec nano
   nano .env
   ```

3. **Configurer les Variables**
   ```env
   # Base de données (SQLite pour le développement)
   DATABASE_URL="file:./dev.db"
   
   # Secret pour NextAuth (générer une chaîne aléatoire)
   NEXTAUTH_SECRET="votre-secret-securise-ici"
   
   # URL de l'application (localhost pour le dev)
   NEXTAUTH_URL="http://localhost:3000"
   ```

4. **Générer un Secret Sécurisé**
   ```bash
   # Sur Linux/Mac
   openssl rand -base64 32
   
   # Sur Windows (PowerShell)
   -join ((48..57) + (65..90) + (97..122) | Get-Random -Count 32 | % {[char]$_})
   ```

#### Critères de Validation
- ✅ Le fichier `.env` est créé
- ✅ Les variables sont correctement configurées
- ✅ Le secret NEXTAUTH_SECRET est sécurisé

---

### Compétence 5 : Initialisation de la Base de Données

**Objectif** : Configurer et peupler la base de données avec les données initiales.

#### Situation d'Apprentissage

L'application utilise Prisma pour gérer la base de données. Vous devez initialiser la structure et ajouter des données de test.

#### Étapes à Suivre

1. **Générer le Client Prisma**
   ```bash
   npx prisma generate
   ```
   
   **Ce que fait cette commande** : Génère le client TypeScript basé sur le schéma Prisma.

2. **Pousser le Schéma vers la Base de Données**
   ```bash
   npx prisma db push
   ```
   
   **Ce que fait cette commande** : Crée la structure de la base de données selon le schéma.

3. **Vérifier la Création de la Base**
   ```bash
   ls prisma/
   # Vous devriez voir dev.db (SQLite)
   ```

4. **Peupler la Base avec des Données de Test**
   ```bash
   npx prisma db seed
   ```
   
   **Ce que fait cette commande** : Exécute le script `prisma/seed.ts` pour ajouter des données de démonstration.

#### Compréhension du Schéma Prisma

Le schéma définit les modèles de données :
- **User** : Utilisateurs du système (admin, enseignants, etc.)
- **Role** : Rôles et permissions
- **Student** : Élèves inscrits
- **SchoolClass** : Classes de l'école
- **Enrollment** : Inscriptions des élèves
- **AcademicYear** : Années scolaires
- **SchoolDocument** : Documents archivés
- Et plus...

#### Critères de Validation
- ✅ Le client Prisma est généré
- ✅ La base de données `dev.db` est créée
- ✅ Les données de seed sont injectées
- ✅ Aucune erreur de migration

---

### Compétence 6 : Lancement de l'Application

**Objectif** : Démarrer le serveur de développement et accéder à l'application.

#### Situation d'Apprentissage

Tout est configuré. Vous devez maintenant lancer l'application et vérifier qu'elle fonctionne.

#### Étapes à Suivre

1. **Lancer le Serveur de Développement**
   ```bash
   npm run dev
   # ou
   pnpm dev
   ```

2. **Vérifier le Démarrage**
   ```
   ✓ Ready in 2.3s
   ○ Local:        http://localhost:3000
   ```

3. **Ouvrir dans le Navigateur**
   - Aller sur `http://localhost:3000`
   - Vous devriez voir la page d'accueil

4. **Tester la Connexion**
   - Cliquer sur "Connexion"
   - Utiliser les identifiants de démonstration

#### Comptes de Démonstration

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Super Admin | jean@adora.edu | Admin123! |
| Secrétaire | marie@adora.edu | User123! |
| Enseignant | paul@adora.edu | User123! |

#### Critères de Validation
- ✅ Le serveur démarre sans erreur
- ✅ L'application est accessible sur localhost:3000
- ✅ La page de login fonctionne
- ✅ La connexion avec les comptes demo fonctionne

---

## 🎯 Approche par Situation

### Situation 1 : Installation sur Windows

**Contexte** : Vous utilisez Windows et rencontrez des problèmes avec les commandes Unix.

**Problème** : Certaines commandes ne fonctionnent pas sur Windows.

**Solution**

1. **Utiliser PowerShell ou Git Bash**
   - Évitez CMD classique
   - Git Bash est recommandé pour la compatibilité Unix

2. **Adapter les Commandes**
   ```bash
   # Au lieu de cp
   copy .env.example .env
   
   # Au lieu de ls
   dir
   
   # Mais Git Bash gère les commandes Unix
   ```

3. **Problèmes de Permissions**
   - Exécuter PowerShell en tant qu'administrateur si nécessaire
   - Désactiver temporairement l'antivirus si il bloque l'installation

---

### Situation 2 : Port 3000 Déjà Utilisé

**Contexte** : Le port 3000 est déjà occupé par une autre application.

**Problème** : `Error: listen EADDRINUSE: address already in use :::3000`

**Solution**

1. **Trouver le Processus qui Occupe le Port**
   ```bash
   # Sur Linux/Mac
   lsof -i :3000
   
   # Sur Windows
   netstat -ano | findstr :3000
   ```

2. **Tuer le Processus**
   ```bash
   # Sur Linux/Mac
   kill -9 <PID>
   
   # Sur Windows
   taskkill /PID <PID> /F
   ```

3. **OU Utiliser un Autre Port**
   ```bash
   PORT=3001 npm run dev
   ```

---

### Situation 3 : Erreur de Dépendances

**Contexte** : L'installation des dépendances échoue avec des erreurs.

**Problème** : `npm ERR! code ERESOLVE`

**Solution**

1. **Nettoyer le Cache**
   ```bash
   npm cache clean --force
   ```

2. **Supprimer node_modules**
   ```bash
   rm -rf node_modules
   # Sur Windows
   rmdir /s /q node_modules
   ```

3. **Réinstaller**
   ```bash
   npm install
   ```

4. **Utiliser --legacy-peer-deps**
   ```bash
   npm install --legacy-peer-deps
   ```

---

### Situation 4 : Erreur Prisma

**Contexte** : Les commandes Prisma échouent.

**Problème** : `Error: P3001`

**Solution**

1. **Vérifier la Configuration**
   ```bash
   cat .env
   # Assurez-vous que DATABASE_URL est correct
   ```

2. **Réinitialiser Prisma**
   ```bash
   npx prisma migrate reset
   ```

3. **Régénérer le Client**
   ```bash
   npx prisma generate
   ```

---

## 📋 Installation Détaillée

### Étape 1 : Préparation (5 minutes)

```bash
# 1. Cloner le projet
git clone <repository-url>
cd college-adora-system

# 2. Vérifier Node.js
node --version  # Doit être 18+

# 3. Installer les dépendances
npm install
```

### Étape 2 : Configuration (3 minutes)

```bash
# 1. Créer .env
cp .env.example .env

# 2. Générer un secret
openssl rand -base64 32

# 3. Éditer .env avec vos valeurs
code .env
```

### Étape 3 : Base de Données (2 minutes)

```bash
# 1. Générer client Prisma
npx prisma generate

# 2. Créer la base
npx prisma db push

# 3. Peupler avec des données
npx prisma db seed
```

### Étape 4 : Lancement (1 minute)

```bash
# Lancer le serveur
npm run dev

# Ouvrir http://localhost:3000
```

**Temps Total Estimé** : ~11 minutes

---

## ⚙️ Configuration

### Variables d'Environnement

| Variable | Description | Valeur par Défaut |
|----------|-------------|-------------------|
| DATABASE_URL | URL de connexion BDD | `file:./dev.db` |
| NEXTAUTH_SECRET | Secret pour sessions | (à générer) |
| NEXTAUTH_URL | URL de l'application | `http://localhost:3000` |

### Configuration Prisma

Le fichier `prisma/schema.prisma` contient la définition des modèles. Pour le développement, SQLite est utilisé. Pour la production, PostgreSQL est recommandé.

#### Passage à PostgreSQL

1. **Installer le Client PostgreSQL**
   ```bash
   npm install pg
   ```

2. **Modifier DATABASE_URL**
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/college_adora"
   ```

3. **Migrer**
   ```bash
   npx prisma migrate dev
   ```

---

## ✅ Vérification

### Checklist de Vérification

- [ ] Node.js 18+ installé
- [ ] Dépendances installées sans erreur
- [ ] Fichier .env configuré
- [ ] Base de données créée
- [ ] Données de seed injectées
- [ ] Serveur démarre sur localhost:3000
- [ ] Page d'accueil accessible
- [ ] Login fonctionne avec comptes demo

### Tests de Fonctionnalité

1. **Test de Connexion**
   - Aller sur `/login`
   - Se connecter avec `jean@adora.edu` / `Admin123!`
   - Vérifier la redirection vers le dashboard

2. **Test de Navigation**
   - Naviguer entre les modules du dashboard
   - Vérifier que les données s'affichent

3. **Test de Logout**
   - Se déconnecter
   - Vérifier la redirection vers login

---

## 🐛 Dépannage

### Problèmes Courants

#### Erreur : "Module not found"

**Cause** : Dépendance manquante

**Solution** :
```bash
npm install <missing-package>
```

#### Erreur : "Prisma Client not generated"

**Cause** : Client Prisma non généré

**Solution** :
```bash
npx prisma generate
```

#### Erreur : "Database connection failed"

**Cause** : DATABASE_URL incorrect

**Solution** :
- Vérifier le fichier .env
- S'assurer que la base de données est accessible

#### Erreur : "NEXTAUTH_SECRET not set"

**Cause** : Variable manquante

**Solution** :
- Ajouter NEXTAUTH_SECRET dans .env
- Redémarrer le serveur

### Obtenir de l'Aide

1. **Vérifier les Logs**
   ```bash
   # Logs du serveur
   npm run dev
   
   # Logs Prisma
   npx prisma studio
   ```

2. **Consulter la Documentation**
   - [Guide du Développeur](GUIDE_DEVELOPPEUR.md)
   - [Démarrage Rapide](QUICKSTART.md)
   - [Résumé du Projet](PROJECT_SUMMARY.md)

3. **Vérifier les Issues GitHub**
   - Rechercher des problèmes similaires
   - Ouvrir une nouvelle issue si nécessaire

---

## 📚 Ressources

### Documentation du Projet

- 📖 [README Principal](README.md) - Vue d'ensemble du projet
- 👨‍💻 [Guide du Développeur](GUIDE_DEVELOPPEUR.md) - Guide technique complet
- ⚡ [Démarrage Rapide](QUICKSTART.md) - Installation en 5 minutes
- 📋 [Résumé du Projet](PROJECT_SUMMARY.md) - Résumé technique
- 🔧 [Guide d'Implémentation](IMPLEMENTATION.md) - Détails d'implémentation
- 👤 [Guide Utilisateur](GUIDE_UTILISATEUR_COLLEGE_ADORA.md) - Guide pour utilisateurs

### Documentation Externe

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth.js Documentation](https://next-auth.js.org)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

### Communauté

- GitHub Issues
- Stack Overflow
- Discord Next.js
- Forums Prisma

---

## 🎓 Prochaines Étapes

Après l'installation réussie :

1. **Explorer le Code**
   - Lire le [Guide du Développeur](GUIDE_DEVELOPPEUR.md)
   - Explorer la structure du projet
   - Comprendre l'architecture

2. **Personnaliser**
   - Modifier le thème
   - Ajouter vos propres données
   - Adapter les fonctionnalités

3. **Contribuer**
   - Fork le projet
   - Créer des branches
   - Soumettre des pull requests

4. **Déployer**
   - Suivre le guide de déploiement
   - Configurer Vercel ou autre plateforme
   - Mettre en production

---

**Version** : 1.0  
**Dernière Mise à Jour** : 2026  
**Mainteneur** : Équipe Technique Collège Adora
