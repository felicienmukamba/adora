# Estimation des coûts du logiciel en COCOMO

Le modèle COCOMO (Constructive Cost Model) permet d'estimer l'effort, le temps et le coût nécessaires au développement d'un logiciel en se basant sur la taille estimée du code source, mesurée en KLOC (Kilo Lines of Code - Milliers de lignes de code).

## 1. Caractéristiques du Projet : Collège Adora System

Le système **Collège Adora** est une application web de gestion scolaire développée en **Next.js** (React, TypeScript), avec **Prisma** comme ORM et **Tailwind CSS** pour l'interface.
Il inclut la gestion des utilisateurs, des inscriptions, des notes, des bulletins, et un portail étudiant.

- **Type de projet (Mode COCOMO)** : **Semi-détaché (Semi-detached)**
  - *Justification* : L'équipe a une expérience intermédiaire avec les technologies web modernes. Le projet est de taille moyenne avec des contraintes mixtes (sécurité des données scolaires et interfaces web flexibles).

## 2. Estimation de la taille du code (KLOC)

Sur base des modules identifiés dans le diagramme de cas d'utilisation et le schéma de base de données :
- Base de données & Authentification : ~1.5 KLOC
- Gestion des Utilisateurs et Rôles : ~1.5 KLOC
- Gestion des Étudiants et Inscriptions : ~2.5 KLOC
- Gestion Académique (Notes, Bulletins) : ~3.5 KLOC
- Portail Étudiant et Téléchargements : ~1.5 KLOC
- Interfaces (Dashboard UI) et API : ~3.5 KLOC

**Total estimé : ~14 KLOC (14 000 lignes de code)**

## 3. Formules COCOMO (Mode Semi-détaché)

Les constantes pour le mode *Semi-détaché* sont :
- **a** = 3.0
- **b** = 1.12
- **c** = 2.5
- **d** = 0.35

### A. Calcul de l'Effort (E)
L'effort est exprimé en Personne-Mois (PM).
**Formule :** E = a * (KLOC)^b

E = 3.0 * (14)^1.12
E = 3.0 * 19.33
**E ≈ 58 Personne-Mois**

### B. Calcul du Temps de Développement (T)
Le temps (ou durée) est exprimé en Mois (M).
**Formule :** T = c * (E)^d

T = 2.5 * (58)^0.35
T = 2.5 * 4.09
**T ≈ 10.2 Mois**

### C. Calcul des Effectifs Moyens (P)
Nombre de personnes nécessaires.
**Formule :** P = E / T

P = 58 / 10.2
**P ≈ 5 à 6 Personnes**

## 4. Estimation du Coût

En supposant un salaire moyen chargé de **2 500 $ / mois** par développeur :

**Coût Total** = Effort (E) * Salaire mensuel
Coût Total = 58 * 2500
**Coût Total estimé ≈ 145 000 $**

## 5. Conclusion de l'estimation

Pour le développement du système de gestion scolaire "Collège Adora", l'estimation COCOMO de base prévoit :
- **Taille du code** : 14 000 lignes
- **Effort total** : 58 mois-homme
- **Durée de développement** : 10 mois
- **Taille de l'équipe** : 6 personnes
- **Budget de développement estimé** : 145 000 $ (ajustable selon le salaire régional et l'implication de code généré/réutilisé).

> [!NOTE]
> Cette estimation ne prend en compte que le développement initial. Les coûts d'hébergement, de maintenance et de formation des utilisateurs ne sont pas inclus. La réutilisation de composants (comme `shadcn/ui`) ou l'utilisation d'outils modernes (comme Next.js) peut réduire de 20% à 30% cet effort réel.
