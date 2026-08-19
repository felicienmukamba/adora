# 📘 Guide Utilisateur — Collège Adora
## Système de Gestion et d'Archivage des Pièces Scolaires

---

> **Version** : 1.0 — Août 2026  
> **Application** : Collège Adora System  
> **URL locale** : `http://localhost:3000`

---

## Table des matières

1. [Présentation générale](#1--présentation-générale)
2. [Identifiants de connexion](#2--identifiants-de-connexion)
3. [Architecture des rôles et permissions](#3--architecture-des-rôles-et-permissions)
4. [Accès à l'application](#4--accès-à-lapplication)
5. [Approche par compétences](#5--approche-par-compétences)
6. [Approche par situations](#6--approche-par-situations)
7. [Référence des modules](#7--référence-des-modules)
8. [FAQ & Dépannage](#8--faq--dépannage)

---

## 1 — Présentation générale

Le **Collège Adora** est un système web de gestion scolaire qui couvre :

| Domaine | Fonctionnalités |
|---------|----------------|
| **Gestion des élèves** | Inscription, suivi, dossier complet |
| **Scolarité** | Années scolaires, sections, classes, cours, périodes d'évaluation |
| **Évaluations** | Saisie des notes, bulletins scolaires, délibérations |
| **Archives** | Documents scolaires, retraits de dossiers, traçabilité |
| **Administration** | Utilisateurs, rôles, permissions, paramètres, audit |
| **Portail Élève** | Accès personnel aux documents et informations |

Le système dispose de **deux portails distincts** :

```mermaid
graph LR
    A["Page d'accueil<br/>localhost:3000"] --> B["Portail Administration<br/>/login"]
    A --> C["Portail Élève<br/>/students/login"]
    B --> D["Tableau de bord<br/>/dashboard"]
    C --> E["Espace personnel<br/>/students/portal"]
```

---

## 2 — Identifiants de connexion

> [!IMPORTANT]
> Tous les comptes ci-dessous utilisent le **même mot de passe** : `Admin@123`

### 2.1 Comptes du personnel (Portail Administration)

Se connecter via : **`http://localhost:3000/login`**

| 👤 Utilisateur | Identifiant | E-mail | Rôle | Mot de passe |
|---|---|---|---|---|
| **Super Admin** | `superadmin` | superadmin@college-adora.com | `SUPER_ADMIN` | `Admin@123` |
| **Jeanne Secrétaire** | `secretaire` | secretaire@college-adora.com | `ADMIN` | `Admin@123` |
| **Paul Directeur** | `directeur` | directeur@college-adora.com | `DIRECTOR` | `Admin@123` |

> [!NOTE]
> La connexion au portail administration se fait avec le champ **e-mail** et le **mot de passe**.

### 2.2 Comptes élèves (Portail Élève)

Se connecter via : **`http://localhost:3000/students/login`**

| 👤 Élève | Matricule | Genre | Classe |
|---|---|---|---|
| Élève1 Nom1 | `MAT-2025-001` | M | 4ème Année Scientifique A |
| Élève2 Nom2 | `MAT-2025-002` | F | 4ème Année Scientifique A |
| Élève3 Nom3 | `MAT-2025-003` | M | 4ème Année Scientifique A |
| Élève4 Nom4 | `MAT-2025-004` | F | 4ème Année Scientifique A |
| Élève5 Nom5 | `MAT-2025-005` | M | 4ème Année Scientifique A |
| Élève6 Nom6 | `MAT-2025-006` | F | 4ème Année Scientifique A |
| Élève7 Nom7 | `MAT-2025-007` | M | 4ème Année Scientifique A |
| Élève8 Nom8 | `MAT-2025-008` | F | 4ème Année Scientifique A |
| Élève9 Nom9 | `MAT-2025-009` | M | 4ème Année Scientifique A |
| Élève10 Nom10 | `MAT-2025-010` | F | 4ème Année Scientifique A |

> [!WARNING]
> Les comptes élèves ne sont **pas créés par défaut** dans le seed. Un administrateur doit d'abord créer le compte via le tableau de bord (module **Gestion des comptes élèves**) en attribuant un **nom d'utilisateur** et un **mot de passe** à chaque élève. L'élève pourra ensuite se connecter au portail élève.

### 2.3 Données pré-chargées (seed)

| Entité | Données |
|--------|---------|
| **École** | Collège Adora — Bukavu, Sud-Kivu, RDC |
| **Année scolaire** | 2025-2026 (active, courante) |
| **Section** | Scientifique (code: SCI) |
| **Classe** | 4ème Année Scientifique A (capacité: 35) |
| **Élèves** | 10 élèves inscrits (MAT-2025-001 à 010) |
| **Types de documents** | Bulletin, Fiche d'inscription, Cahier de retrait, Photo d'identité, Certificat, Autre |

---

## 3 — Architecture des rôles et permissions

### 3.1 Hiérarchie des rôles

```mermaid
graph TD
    SA["🔑 SUPER_ADMIN<br/>Accès complet"]
    AD["🏫 ADMIN<br/>Secrétaire scolaire"]
    DI["📋 DIRECTOR<br/>Directeur / Préfet"]
    TE["📚 TEACHER<br/>Enseignant"]
    AR["📦 ARCHIVE_AGENT<br/>Agent des archives"]
    EL["🎓 STUDENT<br/>Élève"]

    SA --> AD
    SA --> DI
    SA --> TE
    SA --> AR
    AD -.->|"crée le compte"| EL
```

### 3.2 Matrice des permissions

| Permission | SUPER_ADMIN | ADMIN | DIRECTOR | TEACHER | ARCHIVE_AGENT |
|:---|:---:|:---:|:---:|:---:|:---:|
| Voir le tableau de bord | ✅ | ✅ | ✅ | ✅ | ✅ |
| Gérer les élèves | ✅ | ✅ | ✅ | ❌ | ❌ |
| Gérer les inscriptions | ✅ | ✅ | ✅ | ❌ | ❌ |
| Gérer les notes | ✅ | ✅ | ✅ | ✅ | ❌ |
| Gérer les documents | ✅ | ✅ | ❌ | ❌ | ✅ |
| Gérer les utilisateurs | ✅ | ❌ | ❌ | ❌ | ❌ |
| Gérer les rôles | ✅ | ❌ | ❌ | ❌ | ❌ |
| Gérer les classes | ✅ | ✅ | ✅ | ❌ | ❌ |
| Gérer les matières | ✅ | ✅ | ✅ | ❌ | ❌ |
| Gérer les années académiques | ✅ | ✅ | ❌ | ❌ | ❌ |
| Voir les rapports | ✅ | ✅ | ✅ | ✅ | ✅ |
| Gérer les archives | ✅ | ✅ | ❌ | ❌ | ✅ |

### 3.3 Menus visibles par rôle

| Groupe de menu | SUPER_ADMIN | ADMIN | DIRECTOR | TEACHER | ARCHIVE_AGENT |
|:---|:---:|:---:|:---:|:---:|:---:|
| **PRINCIPAL** (Vue d'ensemble, Élèves, Inscriptions, Bulletins) | ✅ | ✅ | ✅ | ✅ | ❌ |
| **SCOLARITÉ** (Années, Sections, Classes, Cours, Périodes, Affectations, Notes) | ✅ | ✅ | ✅ | ✅ | ❌ |
| **ARCHIVES** (Documents, Retraits, Journal d'audit) | ✅ | ✅ | ❌ | ❌ | ✅ |
| **ADMIN** (Utilisateurs, Rôles, Rapports, Paramètres, Profil) | ✅ | ✅ | ❌ | ❌ | ❌ |

---

## 4 — Accès à l'application

### 4.1 Connexion au portail Administration

**URL** : `http://localhost:3000/login`

**Étapes** :
1. Ouvrir le navigateur et aller à `http://localhost:3000`
2. Cliquer sur **« Connexion »** ou **« Accéder au Portail »**
3. Saisir l'**adresse e-mail** (ex : `superadmin@college-adora.com`)
4. Saisir le **mot de passe** (`Admin@123`)
5. Cliquer sur **« Se connecter »**
6. Vous êtes redirigé vers le **tableau de bord** `/dashboard`

### 4.2 Connexion au portail Élève

**URL** : `http://localhost:3000/students/login`

**Étapes** :
1. Depuis la page d'accueil, cliquer sur **« Espace Élève »**
2. Saisir le **nom d'utilisateur** (attribué par l'admin)
3. Saisir le **mot de passe** (attribué par l'admin)
4. Cliquer sur **« Se connecter »**
5. Vous accédez à l'**espace personnel** `/students/portal`

### 4.3 Déconnexion

- **Portail Admin** : Cliquer sur **« Déconnexion »** dans le pied de la barre latérale
- **Portail Élève** : Cliquer sur **« Déconnexion »** dans la barre de navigation supérieure

---

## 5 — Approche par compétences

> Chaque compétence (C) correspond à un ensemble de savoirs, savoir-faire et savoir-être que l'utilisateur doit maîtriser pour accomplir efficacement ses tâches dans le système.

---

### C1 — Gérer le paramétrage initial de l'école

**Rôles concernés** : `SUPER_ADMIN`, `ADMIN`

| Savoir | Savoir-faire | Savoir-être |
|--------|-------------|-------------|
| Connaître la structure organisationnelle de l'école | Configurer les paramètres (nom, adresse, logo) | Rigueur dans la saisie des informations officielles |
| Comprendre le calendrier scolaire | Créer/modifier les années académiques | Anticipation (préparer l'année suivante) |
| Identifier les sections et niveaux | Créer les sections, classes et cours | Esprit méthodique |

**Modules concernés** : `Paramètres` → `Années scolaires` → `Sections` → `Classes` → `Cours` → `Périodes`

**Parcours d'apprentissage** :

```
Étape 1 : Paramètres de l'école (/dashboard/parametres)
    ↓
Étape 2 : Créer l'année scolaire (/dashboard/annees-scolaires)
    ↓
Étape 3 : Définir les sections (/dashboard/sections)
    ↓
Étape 4 : Créer les classes (/dashboard/classes)
    ↓
Étape 5 : Ajouter les cours/matières (/dashboard/cours)
    ↓
Étape 6 : Configurer les périodes d'évaluation (/dashboard/periodes)
```

**Indicateurs de maîtrise** :
- ✅ L'utilisateur peut configurer une nouvelle année scolaire de A à Z
- ✅ Les classes sont correctement rattachées aux sections et à l'année
- ✅ Les périodes d'évaluation couvrent toute l'année scolaire

---

### C2 — Gérer les inscriptions et le dossier de l'élève

**Rôles concernés** : `SUPER_ADMIN`, `ADMIN`, `DIRECTOR`

| Savoir | Savoir-faire | Savoir-être |
|--------|-------------|-------------|
| Connaître les informations requises pour l'inscription | Enregistrer un nouvel élève avec tous ses détails | Accueil et écoute du parent/tuteur |
| Comprendre les types d'inscription (nouveau, transfert) | Inscrire l'élève dans une classe | Confidentialité des données personnelles |
| Identifier les documents obligatoires | Rechercher et modifier un dossier élève | Exactitude dans la saisie |

**Modules concernés** : `Élèves` → `Inscriptions`

**Parcours d'apprentissage** :

```
Étape 1 : Accéder à la liste des élèves (/dashboard/eleves)
    ↓
Étape 2 : Cliquer sur "Nouvel élève" — remplir le formulaire complet
    ↓
Étape 3 : Accéder aux inscriptions (/dashboard/inscriptions)
    ↓
Étape 4 : Inscrire l'élève dans une classe pour l'année en cours
    ↓
Étape 5 : Vérifier le numéro de matricule (MAT-XXXX-XXX) et le numéro d'inscription
```

**Indicateurs de maîtrise** :
- ✅ L'utilisateur inscrit un élève en moins de 5 minutes
- ✅ Le matricule est généré automatiquement
- ✅ L'élève apparaît dans la bonne classe

---

### C3 — Gérer l'évaluation et les notes

**Rôles concernés** : `SUPER_ADMIN`, `ADMIN`, `DIRECTOR`, `TEACHER`

| Savoir | Savoir-faire | Savoir-être |
|--------|-------------|-------------|
| Connaître le barème de notation (sur 20) | Saisir les notes par matière et par période | Objectivité et équité |
| Comprendre les coefficients | Affecter un enseignant à une matière/classe | Ponctualité dans la remise des notes |
| Maîtriser le calcul de la moyenne | Générer et valider les bulletins | Responsabilité professionnelle |

**Modules concernés** : `Affectations` → `Notes` → `Bulletins`

**Parcours d'apprentissage** :

```
Étape 1 : Affecter les enseignants aux cours (/dashboard/affectations)
    ↓
Étape 2 : Saisir les notes (/dashboard/notes)
         → Sélectionner la classe, la matière, la période
         → Entrer les notes pour chaque élève
    ↓
Étape 3 : Générer les bulletins (/dashboard/bulletins)
         → Calcul automatique des moyennes, pourcentages et rangs
    ↓
Étape 4 : Valider les bulletins (par le directeur ou l'admin)
```

**Indicateurs de maîtrise** :
- ✅ L'enseignant saisit toutes les notes de sa matière pour une période
- ✅ Les bulletins reflètent correctement les moyennes et classements
- ✅ La chaîne saisie → génération → validation est maîtrisée

---

### C4 — Gérer les documents et les archives

**Rôles concernés** : `SUPER_ADMIN`, `ADMIN`, `ARCHIVE_AGENT`

| Savoir | Savoir-faire | Savoir-être |
|--------|-------------|-------------|
| Connaître les types de documents scolaires | Uploader un document (bulletin, certificat, photo…) | Organisation et classement rigoureux |
| Comprendre le cycle de vie d'un document | Associer un document à un élève et une année | Protection des documents sensibles |
| Maîtriser le processus de retrait/restitution | Enregistrer un retrait et suivre la restitution | Traçabilité et responsabilité |

**Modules concernés** : `Documents` → `Retraits` → `Journal d'audit`

**Parcours d'apprentissage** :

```
Étape 1 : Accéder aux documents (/dashboard/documents)
    ↓
Étape 2 : Ajouter un document
         → Sélectionner l'élève, le type de document
         → Uploader le fichier (PDF, image…)
    ↓
Étape 3 : Gérer les retraits (/dashboard/retraits)
         → Enregistrer qui retire le document, motif, date prévue de retour
    ↓
Étape 4 : Suivre les restitutions
         → Vérifier l'état du document au retour
    ↓
Étape 5 : Consulter le journal d'audit (/dashboard/audit)
         → Toutes les actions sont tracées automatiquement
```

**Indicateurs de maîtrise** :
- ✅ L'utilisateur retrouve un document en moins de 30 secondes
- ✅ Chaque retrait est accompagné d'un motif et d'une preuve d'autorisation
- ✅ Le journal d'audit est consulté régulièrement

---

### C5 — Administrer les utilisateurs et les droits d'accès

**Rôle concerné** : `SUPER_ADMIN`

| Savoir | Savoir-faire | Savoir-être |
|--------|-------------|-------------|
| Comprendre la hiérarchie des rôles | Créer un nouvel utilisateur avec le bon rôle | Confidentialité des identifiants |
| Connaître les permissions associées | Activer/Désactiver un compte | Principe du moindre privilège |
| Maîtriser la gestion des mots de passe | Personnaliser les permissions d'un rôle | Vigilance sécuritaire |

**Modules concernés** : `Utilisateurs` → `Rôles`

**Parcours d'apprentissage** :

```
Étape 1 : Accéder à la gestion des utilisateurs (/dashboard/utilisateurs)
    ↓
Étape 2 : Créer un utilisateur
         → Nom, prénom, email, nom d'utilisateur
         → Attribuer un rôle (ADMIN, DIRECTOR, TEACHER, ARCHIVE_AGENT)
    ↓
Étape 3 : Gérer les rôles (/dashboard/roles)
         → Voir les permissions de chaque rôle
         → Personnaliser si nécessaire
    ↓
Étape 4 : Gérer le profil (/dashboard/profil)
         → Modifier ses propres informations
```

**Indicateurs de maîtrise** :
- ✅ L'utilisateur crée un compte avec les bonnes permissions
- ✅ Il comprend pourquoi un enseignant ne voit pas le menu « Archives »
- ✅ Il sait désactiver un compte sans le supprimer

---

### C6 — Créer et gérer les comptes élèves

**Rôles concernés** : `SUPER_ADMIN`, `ADMIN`

| Savoir | Savoir-faire | Savoir-être |
|--------|-------------|-------------|
| Distinguer le dossier élève du compte élève | Créer un compte (username/password) pour un élève | Communication claire des identifiants |
| Comprendre l'authentification JWT | Activer/Désactiver un compte élève | Respect de la vie privée |

**Parcours d'apprentissage** :

```
Étape 1 : Aller dans la gestion des élèves (/dashboard/eleves)
    ↓
Étape 2 : Sélectionner un élève
    ↓
Étape 3 : Cliquer sur "Créer un compte"
         → Définir un nom d'utilisateur (ex: eleve1.nom1)
         → Définir un mot de passe (min. 6 caractères)
    ↓
Étape 4 : Communiquer les identifiants à l'élève/parent
    ↓
Étape 5 : L'élève peut se connecter à /students/login
```

**Indicateurs de maîtrise** :
- ✅ L'administrateur crée un compte élève en moins de 2 minutes
- ✅ L'élève réussit à se connecter au portail
- ✅ L'admin sait désactiver un compte élève compromis

---

### C7 — Utiliser le portail élève

**Rôle concerné** : `STUDENT` (Élève)

| Savoir | Savoir-faire | Savoir-être |
|--------|-------------|-------------|
| Connaître ses identifiants | Se connecter au portail élève | Protection de ses identifiants |
| Comprendre les informations affichées | Consulter ses informations personnelles | Signaler toute anomalie |
| Savoir télécharger un document | Télécharger ses bulletins et documents | Autonomie numérique |

**Parcours d'apprentissage** :

```
Étape 1 : Aller à /students/login
    ↓
Étape 2 : Saisir son nom d'utilisateur et mot de passe
    ↓
Étape 3 : Consulter ses informations
         → Matricule, classe, année scolaire, statut
    ↓
Étape 4 : Voir ses documents
         → Télécharger les bulletins et certificats disponibles
    ↓
Étape 5 : Se déconnecter proprement
```

**Indicateurs de maîtrise** :
- ✅ L'élève navigue dans son espace sans assistance
- ✅ Il télécharge ses documents avec succès
- ✅ Il se déconnecte systématiquement après utilisation

---

### C8 — Consulter les rapports et statistiques

**Rôles concernés** : `SUPER_ADMIN`, `ADMIN`, `DIRECTOR`, `TEACHER`, `ARCHIVE_AGENT`

| Savoir | Savoir-faire | Savoir-être |
|--------|-------------|-------------|
| Interpréter les indicateurs du tableau de bord | Lire les statistiques (effectifs, notes, documents) | Prise de décision éclairée |
| Comprendre les tendances | Générer des rapports personnalisés | Partage d'informations pertinentes |

**Module concerné** : `Vue d'ensemble` → `Rapports`

---

## 6 — Approche par situations

> Chaque situation décrit un scénario réaliste que l'utilisateur peut rencontrer. Suivez les étapes pour résoudre la situation.

---

### 📌 Situation 1 : « C'est la rentrée scolaire — Configurer le système »

**Contexte** : Le Super Administrateur doit préparer le système pour la nouvelle année scolaire 2025-2026.

**Acteur** : Super Admin (`superadmin@college-adora.com` / `Admin@123`)

**Étapes** :

| # | Action | Chemin |
|---|--------|--------|
| 1 | Se connecter au portail admin | `/login` |
| 2 | Vérifier/modifier les paramètres de l'école | `/dashboard/parametres` |
| 3 | Créer l'année scolaire 2025-2026 | `/dashboard/annees-scolaires` → « Nouvelle année » |
| 4 | Créer la section « Scientifique » | `/dashboard/sections` → « Nouvelle section » |
| 5 | Créer la classe « 4ème Année Scientifique A » | `/dashboard/classes` → « Nouvelle classe » |
| 6 | Ajouter les matières (Maths, Physique, Chimie…) | `/dashboard/cours` → « Nouveau cours » |
| 7 | Définir les périodes (1er trimestre, 2ème trimestre…) | `/dashboard/periodes` → « Nouvelle période » |

**Résultat attendu** : Le système est prêt à accueillir les inscriptions.

---

### 📌 Situation 2 : « Un parent vient inscrire son enfant »

**Contexte** : Un parent se présente au secrétariat pour inscrire son enfant en 4ème année scientifique.

**Acteur** : Secrétaire (`secretaire@college-adora.com` / `Admin@123`)

**Étapes** :

| # | Action | Chemin |
|---|--------|--------|
| 1 | Se connecter au portail admin | `/login` |
| 2 | Aller dans « Élèves » | `/dashboard/eleves` |
| 3 | Cliquer sur « Nouvel élève » | Formulaire de création |
| 4 | Remplir : nom, prénom, genre, date de naissance, nom du père, nom de la mère, contact tuteur | Formulaire |
| 5 | Enregistrer l'élève → un **matricule** est généré automatiquement | Ex: `MAT-2025-011` |
| 6 | Aller dans « Inscriptions » | `/dashboard/inscriptions` |
| 7 | Créer une inscription : sélectionner l'élève, la classe, l'année | Formulaire d'inscription |
| 8 | Remettre au parent : le **matricule** et le **numéro d'inscription** | — |

**Résultat attendu** : L'élève est enregistré et inscrit. Son dossier est consultable.

---

### 📌 Situation 3 : « La fin du trimestre — Saisir les notes et générer les bulletins »

**Contexte** : Le 1er trimestre est terminé. Les enseignants doivent saisir leurs notes, et le directeur doit générer les bulletins.

**Acteurs** : 
- Enseignant (rôle `TEACHER`)
- Directeur (`directeur@college-adora.com` / `Admin@123`)

**Étapes pour l'enseignant** :

| # | Action | Chemin |
|---|--------|--------|
| 1 | Se connecter | `/login` |
| 2 | Aller dans « Saisie des notes » | `/dashboard/notes` |
| 3 | Sélectionner : la classe, la matière, la période | Filtres |
| 4 | Saisir les notes de chaque élève (sur 20) | Tableau de saisie |
| 5 | Enregistrer les notes | Bouton « Enregistrer » |

**Étapes pour le directeur** :

| # | Action | Chemin |
|---|--------|--------|
| 1 | Se connecter | `/login` |
| 2 | Vérifier que toutes les notes sont saisies | `/dashboard/notes` |
| 3 | Aller dans « Bulletins » | `/dashboard/bulletins` |
| 4 | Sélectionner la classe et la période | Filtres |
| 5 | Cliquer sur « Générer les bulletins » | Bouton de génération |
| 6 | Vérifier les moyennes, pourcentages et rangs | Liste des bulletins |
| 7 | Valider les bulletins | Bouton « Valider » |

**Résultat attendu** : Les bulletins sont générés avec moyennes, classements et commentaires.

---

### 📌 Situation 4 : « Un parent demande le retrait temporaire du dossier de son enfant »

**Contexte** : Un parent a besoin du bulletin original de son enfant pour une demande de bourse. Il le rendra dans 2 semaines.

**Acteur** : Secrétaire ou Agent des archives

**Étapes** :

| # | Action | Chemin |
|---|--------|--------|
| 1 | Se connecter | `/login` |
| 2 | Aller dans « Retraits » | `/dashboard/retraits` |
| 3 | Cliquer sur « Nouveau retrait » | Formulaire |
| 4 | Sélectionner l'élève concerné | Recherche |
| 5 | Sélectionner le document à retirer | Liste des documents |
| 6 | Remplir : nom du demandeur, type (parent), téléphone, motif | Formulaire |
| 7 | Définir la date prévue de retour (dans 2 semaines) | Champ date |
| 8 | Joindre une preuve d'autorisation si nécessaire | Upload fichier |
| 9 | Enregistrer le retrait | Bouton « Enregistrer » |

**Suivi de restitution** :

| # | Action | Chemin |
|---|--------|--------|
| 1 | Quand le parent ramène le document | `/dashboard/retraits` |
| 2 | Trouver le retrait en cours | Liste filtrée par statut |
| 3 | Vérifier l'état du document | Inspection visuelle |
| 4 | Enregistrer la restitution avec la condition du document | Bouton « Marquer comme retourné » |

**Résultat attendu** : Le retrait et la restitution sont tracés. L'audit log enregistre chaque étape.

---

### 📌 Situation 5 : « Créer un compte pour qu'un élève accède à son espace »

**Contexte** : L'élève Élève1 Nom1 (MAT-2025-001) souhaite consulter ses bulletins en ligne.

**Acteur** : Secrétaire (`secretaire@college-adora.com` / `Admin@123`)

**Étapes** :

| # | Action | Chemin |
|---|--------|--------|
| 1 | Se connecter au portail admin | `/login` |
| 2 | Aller dans « Élèves » | `/dashboard/eleves` |
| 3 | Trouver l'élève « Élève1 Nom1 » | Barre de recherche |
| 4 | Ouvrir son dossier et cliquer « Créer un compte » | Détails élève |
| 5 | Saisir un nom d'utilisateur : `eleve1.nom1` | Champ username |
| 6 | Saisir un mot de passe : `Eleve@2025` (min. 6 caractères) | Champ password |
| 7 | Confirmer la création | Bouton « Créer le compte » |
| 8 | Communiquer les identifiants à l'élève | Note papier ou SMS |

**Test de l'élève** :

| # | Action | Chemin |
|---|--------|--------|
| 1 | Aller sur le portail élève | `/students/login` |
| 2 | Saisir : `eleve1.nom1` / `Eleve@2025` | Formulaire |
| 3 | Consulter ses informations et documents | `/students/portal` |
| 4 | Télécharger un document si disponible | Bouton « Télécharger » |
| 5 | Se déconnecter | Bouton « Déconnexion » |

**Résultat attendu** : L'élève accède à son espace et peut télécharger ses documents.

---

### 📌 Situation 6 : « Un nouvel enseignant rejoint l'école »

**Contexte** : M. Kabila, professeur de mathématiques, est recruté. Il doit pouvoir saisir les notes de sa classe.

**Acteur** : Super Admin (`superadmin@college-adora.com` / `Admin@123`)

**Étapes** :

| # | Action | Chemin |
|---|--------|--------|
| 1 | Se connecter | `/login` |
| 2 | Aller dans « Utilisateurs » | `/dashboard/utilisateurs` |
| 3 | Cliquer sur « Nouvel utilisateur » | Formulaire |
| 4 | Remplir : Nom: Kabila, Prénom: Jean, Email: kabila@college-adora.com | Formulaire |
| 5 | Attribuer le rôle **TEACHER** | Sélecteur de rôle |
| 6 | Définir un mot de passe temporaire | Champ mot de passe |
| 7 | Enregistrer | Bouton « Créer » |
| 8 | Aller dans « Affectations » | `/dashboard/affectations` |
| 9 | Affecter M. Kabila au cours de Maths, classe 4ème Sci. A | Formulaire d'affectation |

**Résultat attendu** : M. Kabila peut se connecter et saisir les notes de mathématiques pour sa classe.

---

### 📌 Situation 7 : « Contrôle de sécurité — Qui a fait quoi ? »

**Contexte** : Le directeur constate qu'une note a été modifiée. Il veut savoir qui a effectué cette modification.

**Acteur** : Super Admin ou Admin

**Étapes** :

| # | Action | Chemin |
|---|--------|--------|
| 1 | Se connecter | `/login` |
| 2 | Aller dans « Journal d'audit » | `/dashboard/audit` |
| 3 | Filtrer par type d'action : modification de note | Filtres |
| 4 | Identifier l'utilisateur, la date, l'ancienne et la nouvelle valeur | Tableau d'audit |
| 5 | Prendre les mesures nécessaires | — |

**Résultat attendu** : Chaque action est tracée avec l'utilisateur, la date, les anciennes et nouvelles valeurs.

---

## 7 — Référence des modules

| # | Module | URL | Description |
|---|--------|-----|-------------|
| 1 | Vue d'ensemble | `/dashboard` | Statistiques et indicateurs clés |
| 2 | Élèves | `/dashboard/eleves` | CRUD complet des dossiers élèves |
| 3 | Inscriptions | `/dashboard/inscriptions` | Gestion des inscriptions par classe/année |
| 4 | Bulletins | `/dashboard/bulletins` | Génération et validation des bulletins |
| 5 | Années scolaires | `/dashboard/annees-scolaires` | Gestion des années académiques |
| 6 | Sections | `/dashboard/sections` | Options pédagogiques (Scientifique, Littéraire…) |
| 7 | Classes | `/dashboard/classes` | Création et gestion des classes |
| 8 | Cours | `/dashboard/cours` | Gestion des matières/cours |
| 9 | Périodes | `/dashboard/periodes` | Périodes d'évaluation (trimestres) |
| 10 | Affectations | `/dashboard/affectations` | Lien enseignant ↔ matière ↔ classe |
| 11 | Notes | `/dashboard/notes` | Saisie des notes par matière et période |
| 12 | Documents | `/dashboard/documents` | Upload et gestion des documents scolaires |
| 13 | Retraits | `/dashboard/retraits` | Suivi des retraits et restitutions |
| 14 | Journal d'audit | `/dashboard/audit` | Traçabilité de toutes les actions |
| 15 | Utilisateurs | `/dashboard/utilisateurs` | Gestion des comptes du personnel |
| 16 | Rôles | `/dashboard/roles` | Gestion des rôles et permissions |
| 17 | Rapports | `/dashboard/rapports` | Rapports et statistiques avancés |
| 18 | Paramètres | `/dashboard/parametres` | Configuration générale de l'école |
| 19 | Profil | `/dashboard/profil` | Profil de l'utilisateur connecté |
| 20 | Portail Élève | `/students/portal` | Espace personnel de l'élève |

---

## 8 — FAQ & Dépannage

### ❓ Je ne peux pas me connecter au portail admin

| Vérification | Solution |
|---|---|
| Mauvais identifiant ? | Utiliser l'**adresse e-mail** (pas le username) |
| Mot de passe oublié ? | Contactez le Super Admin pour réinitialiser |
| Compte désactivé ? | Le Super Admin doit réactiver le compte |

### ❓ L'élève ne peut pas se connecter au portail élève

| Vérification | Solution |
|---|---|
| Le compte a-t-il été créé ? | L'admin doit d'abord créer le compte depuis le dossier élève |
| Le compte est-il actif ? | Vérifier que `accountActive = true` dans le dossier |
| Mauvais identifiant ? | Utiliser le **nom d'utilisateur** (pas le matricule ni l'email) |

### ❓ Je ne vois pas certains menus dans le tableau de bord

Ceci est normal. Chaque rôle a des **menus spécifiques** :
- Un **enseignant** ne voit pas les menus Archives et Admin
- Un **agent des archives** ne voit pas les menus Principal et Scolarité
- Consultez la [matrice des menus](#33-menus-visibles-par-rôle) ci-dessus

### ❓ Comment changer le mot de passe d'un utilisateur ?

Seul le **Super Admin** peut réinitialiser le mot de passe d'un utilisateur via le module Utilisateurs.

### ❓ Les données de test (seed) sont-elles supprimables ?

Oui. Les données du seed sont des données de démonstration. En production, il faudra exécuter une migration propre sans le seed de test.

---

> [!TIP]
> **Conseil pédagogique** : Pour une prise en main optimale, suivez les situations dans l'ordre (1 → 7). Chaque situation s'appuie sur les résultats de la précédente et couvre progressivement toutes les compétences du système.

---

*Guide généré pour le Collège Adora — Système de Gestion et d'Archivage des Pièces Scolaires*  
*Bukavu, Sud-Kivu, RDC — Année scolaire 2025-2026*
