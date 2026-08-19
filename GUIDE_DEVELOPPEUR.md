# 👨‍💻 Guide du Développeur - Collège Adora System

## 📚 Table des Matières

1. [Introduction](#introduction)
2. [Approche par Compétences](#approche-par-compétences)
3. [Approche par Situation](#approche-par-situation)
4. [Architecture Technique](#architecture-technique)
5. [Environnement de Développement](#environnement-de-développement)
6. [Structure du Code](#structure-du-code)
7. [Bonnes Pratiques](#bonnes-pratiques)
8. [Débogage et Tests](#débogage-et-tests)
9. [Déploiement](#déploiement)
10. [Ressources Additionnelles](#ressources-additionnelles)

---

## 🎯 Introduction

Ce guide est conçu pour vous accompagner dans le développement et la maintenance du système de gestion du Collège Adora. Il adopte une approche pédagogique basée sur les compétences et les situations réelles pour faciliter l'apprentissage et la résolution de problèmes.

### Objectifs du Guide

- ✅ Maîtriser l'architecture Next.js 16 avec App Router
- ✅ Comprendre le système d'authentification NextAuth.js
- ✅ Gérer les opérations CRUD avec Prisma ORM
- ✅ Implémenter des composants UI avec shadcn/ui
- ✅ Sécuriser les routes et les API
- ✅ Déployer l'application en production

---

## 🎓 Approche par Compétences

### Compétence 1 : Configuration de l'Environnement

**Objectif** : Savoir configurer un environnement de développement Next.js avec toutes les dépendances nécessaires.

#### Situation d'Apprentissage
Vous êtes un nouveau développeur sur le projet. Vous devez configurer votre machine pour pouvoir travailler sur le système.

#### Étapes à Suivre

1. **Installation de Node.js**
   ```bash
   # Vérifier la version de Node.js (nécessite 18+)
   node --version
   
   # Si non installé, télécharger sur nodejs.org
   ```

2. **Clonage du Projet**
   ```bash
   git clone <repository-url>
   cd college-adora-system
   ```

3. **Installation des Dépendances**
   ```bash
   npm install
   # ou
   pnpm install
   ```

4. **Configuration de l'Environnement**
   ```bash
   cp .env.example .env
   # Éditer .env avec vos valeurs
   ```

5. **Initialisation de la Base de Données**
   ```bash
   npx prisma generate
   npx prisma db push
   npx prisma db seed
   ```

6. **Lancement du Serveur**
   ```bash
   npm run dev
   ```

#### Critères de Validation
- ✅ Le serveur démarre sur `http://localhost:3000`
- ✅ La base de données SQLite est créée
- ✅ Les données de seed sont injectées
- ✅ La page de login est accessible

---

### Compétence 2 : Compréhension de l'Architecture Next.js

**Objectif** : Comprendre le fonctionnement de l'App Router et la distinction entre Server et Client Components.

#### Concepts Clés

**Server Components (par défaut)**
- Exécutés sur le serveur
- Accès direct aux bases de données
- Pas de JavaScript envoyé au client
- Meilleures performances SEO

**Client Components**
- Marqués avec `"use client"`
- Exécutés dans le navigateur
- Gèrent l'interactivité (forms, events)
- Accès aux hooks React

#### Situation d'Apprentissage
Vous devez créer une nouvelle page de dashboard qui affiche des statistiques en temps réel.

#### Exemple de Code

```typescript
// app/dashboard/statistiques/page.tsx (Server Component)
import { prisma } from "@/lib/prisma"

export default async function StatistiquesPage() {
  const stats = await prisma.student.count()
  
  return (
    <div>
      <h1>Statistiques</h1>
      <p>Nombre d'élèves: {stats}</p>
      <StatistiquesChart /> {/* Client Component */}
    </div>
  )
}
```

```typescript
// components/statistiques-chart.tsx (Client Component)
"use client"

import { useState, useEffect } from "react"

export function StatistiquesChart() {
  const [data, setData] = useState([])
  
  useEffect(() => {
    // Fetch data client-side
    fetch('/api/statistiques')
      .then(res => res.json())
      .then(setData)
  }, [])
  
  return <div>Chart with {data.length} points</div>
}
```

#### Critères de Validation
- ✅ Comprendre quand utiliser Server vs Client Components
- ✅ Savoir passer des données entre Server et Client Components
- ✅ Optimiser les performances avec le bon type de composant

---

### Compétence 3 : Authentification et Autorisation

**Objectif** : Implémenter et gérer l'authentification avec NextAuth.js et le contrôle d'accès basé sur les rôles.

#### Situation d'Apprentissage
Un enseignant ne doit pouvoir accéder qu'à ses propres classes, tandis qu'un administrateur a accès à tout.

#### Architecture d'Authentification

```
┌─────────────┐
│  User Login │
└──────┬──────┘
       │
       ▼
┌──────────────┐
│ NextAuth.js  │
│ Credentials  │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ JWT Session  │
│ (HTTP-only)  │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ Middleware   │
│ Protection   │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ Dashboard    │
│ RBAC Check   │
└──────────────┘
```

#### Implémentation

```typescript
// lib/auth.ts
export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      async authorize(credentials) {
        const user = await prisma.user.findFirst({
          where: {
            OR: [
              { username: credentials?.identifier },
              { email: credentials?.identifier }
            ]
          }
        })
        
        if (!user || !user.passwordHash) {
          throw new Error("Identifiants invalides")
        }
        
        const isValid = await bcrypt.compare(
          credentials?.password || "",
          user.passwordHash
        )
        
        if (!isValid) {
          throw new Error("Mot de passe incorrect")
        }
        
        return {
          id: user.id,
          name: `${user.firstName} ${user.lastName}`,
          email: user.email,
          role: user.role.name
        }
      }
    })
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role as string
      }
      return session
    }
  }
}
```

#### Protection des Routes

```typescript
// middleware.ts
export default withAuth({
  pages: { signIn: '/login' }
})

export const config = {
  matcher: ['/dashboard/:path*']
}
```

#### Critères de Validation
- ✅ L'authentification fonctionne avec les comptes de démonstration
- ✅ Les sessions expirent après 30 jours
- ✅ Les routes non-authentifiées redirigent vers login
- ✅ Le RBAC fonctionne correctement

---

### Compétence 4 : Opérations CRUD avec Prisma

**Objectif** : Maîtriser les opérations de création, lecture, mise à jour et suppression avec Prisma ORM.

#### Situation d'Apprentissage
Vous devez créer une API pour gérer les inscriptions des élèves avec validation des données.

#### Exemple d'API Route

```typescript
// app/api/enrollments/route.ts
export async function GET(req: Request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  
  const enrollments = await prisma.enrollment.findMany({
    include: {
      student: true,
      schoolClass: true,
      academicYear: true
    }
  })
  
  return NextResponse.json(enrollments)
}

export async function POST(req: Request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  
  const body = await req.json()
  const { studentId, classId, academicYearId } = body
  
  // Validation
  const existing = await prisma.enrollment.findFirst({
    where: {
      studentId,
      academicYearId
    }
  })
  
  if (existing) {
    return NextResponse.json(
      { error: "Élève déjà inscrit pour cette année" },
      { status: 400 }
    )
  }
  
  const enrollment = await prisma.enrollment.create({
    data: {
      studentId,
      schoolClassId: classId,
      academicYearId,
      enrollmentNumber: generateEnrollmentNumber()
    }
  })
  
  return NextResponse.json(enrollment, { status: 201 })
}
```

#### Critères de Validation
- ✅ Les opérations CRUD fonctionnent correctement
- ✅ Les validations sont implémentées
- ✅ Les relations sont correctement gérées
- ✅ Les erreurs sont gérées proprement

---

### Compétence 5 : Développement de Composants UI

**Objectif** : Créer des composants UI réutilisables avec shadcn/ui et Tailwind CSS.

#### Situation d'Apprentissage
Vous devez créer un composant de tableau de données avec recherche et pagination.

#### Exemple de Composant

```typescript
// components/data-table.tsx
"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"

interface DataTableProps<T> {
  data: T[]
  columns: ColumnDef<T>[]
  searchKey?: string
}

export function DataTable<T>({ data, columns, searchKey }: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState("")
  
  const filteredData = searchTerm
    ? data.filter(item =>
        String(item[searchKey as keyof T])
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      )
    : data
  
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Search className="h-4 w-4" />
        <Input
          placeholder="Rechercher..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      
      <table className="w-full">
        <thead>
          <tr>
            {columns.map((col, i) => (
              <th key={i}>{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredData.map((row, i) => (
            <tr key={i}>
              {columns.map((col, j) => (
                <td key={j}>{row[col.accessor as keyof T]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
```

#### Critères de Validation
- ✅ Le composant est réutilisable
- ✅ Le typage TypeScript est correct
- ✅ Le design est responsive
- ✅ L'accessibilité est respectée

---

## 🎯 Approche par Situation

### Situation 1 : Premier Déploiement en Production

**Contexte** : Le système est prêt à être déployé sur Vercel pour la première fois.

**Problème** : Comment configurer l'environnement de production avec PostgreSQL ?

**Solution Étape par Étape**

1. **Configuration de la Base de Données**
   ```bash
   # Créer une base PostgreSQL sur Supabase ou Railway
   # Obtenir la DATABASE_URL
   ```

2. **Variables d'Environnement Vercel**
   ```
   DATABASE_URL=postgresql://...
   NEXTAUTH_URL=https://your-app.vercel.app
   NEXTAUTH_SECRET=your-secret-key
   ```

3. **Migration de la Base**
   ```bash
   DATABASE_URL="postgresql://..." npx prisma migrate deploy
   DATABASE_URL="postgresql://..." npx prisma db seed
   ```

4. **Configuration du Build**
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

---

### Situation 2 : Ajout d'une Nouvelle Fonctionnalité

**Contexte** : Le directeur souhaite pouvoir exporter les bulletins en PDF.

**Problème** : Comment implémenter l'export PDF sans bloquer l'interface ?

**Solution**

1. **Choix de la Librairie**
   - Utiliser `pdfkit` pour la génération
   - Ou `puppeteer` pour des PDF complexes

2. **Implémentation**
   ```typescript
   // app/api/bulletins/[id]/export/route.ts
   import PDFDocument from 'pdfkit'
   
   export async function GET(req: Request, { params }: { params: { id: string } }) {
     const bulletin = await prisma.bulletin.findUnique({
       where: { id: params.id },
       include: { student: true, grades: true }
     })
     
     const doc = new PDFDocument()
     // ... génération du PDF
     
     const pdfBytes = await doc.asBuffer()
     
     return new Response(pdfBytes, {
       headers: {
         'Content-Type': 'application/pdf',
         'Content-Disposition': `attachment; filename="bulletin-${params.id}.pdf"`
       }
     })
   }
   ```

---

### Situation 3 : Performance Lente sur Dashboard

**Contexte** : Le dashboard principal met 5 secondes à charger.

**Problème** : Trop de requêtes Prisma exécutées séquentiellement.

**Solution**

1. **Analyse des Requêtes**
   ```typescript
   // Avant (lent)
   const students = await prisma.student.findMany()
   const classes = await prisma.schoolClass.findMany()
   const enrollments = await prisma.enrollment.findMany()
   ```

2. **Optimisation avec Promise.all**
   ```typescript
   // Après (rapide)
   const [students, classes, enrollments] = await Promise.all([
     prisma.student.findMany(),
     prisma.schoolClass.findMany(),
     prisma.enrollment.findMany()
   ])
   ```

3. **Utilisation du Cache**
   ```typescript
   // app/dashboard/page.tsx
   export const revalidate = 60 // Revalider toutes les 60 secondes
   ```

---

## 🏗️ Architecture Technique

### Stack Technique Complet

| Couche | Technologie | Rôle |
|--------|-------------|------|
| **Frontend** | Next.js 16 | Framework React avec App Router |
| **Langage** | TypeScript 5.7 | Typage statique |
| **Styling** | Tailwind CSS v4 | CSS utility-first |
| **UI Components** | shadcn/ui | Composants accessibles |
| **ORM** | Prisma v6 | Mapping objet-relationnel |
| **Database** | SQLite (dev) / PostgreSQL (prod) | Base de données |
| **Auth** | NextAuth.js v4 | Authentification |
| **Icons** | Lucide React | Icônes vectorielles |
| **Forms** | React Hook Form + Zod | Validation de formulaires |
| **Notifications** | Sonner | Toast notifications |

### Flux de Données

```
User Action
    ↓
Client Component
    ↓
Server Action / API Route
    ↓
Prisma ORM
    ↓
Database (SQLite/PostgreSQL)
    ↓
Response
    ↓
UI Update
```

---

## 💻 Environnement de Développement

### Outils Recommandés

- **IDE** : VS Code avec extensions :
  - ESLint
  - Prettier
  - Prisma
  - Tailwind CSS IntelliSense

- **Navigation de Code** :
  - Utiliser `Ctrl+Click` pour aller à la définition
  - Utiliser `Ctrl+Shift+F` pour rechercher dans tout le projet

- **Debugging** :
  - Points d'arrêt dans VS Code
  - Console.log pour le debugging rapide
  - React DevTools pour les composants

### Scripts NPM Disponibles

```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint",
  "prisma:generate": "prisma generate",
  "prisma:push": "prisma db push",
  "prisma:seed": "prisma db seed"
}
```

---

## 📁 Structure du Code

### Organisation des Dossiers

```
college-adora-system/
├── app/                          # Application Next.js
│   ├── actions/                  # Server Actions
│   │   ├── auth.ts              # Authentification
│   │   └── students.ts          # CRUD étudiants
│   ├── api/                      # API Routes
│   │   ├── students/            # API étudiants
│   │   ├── enrollments/         # API inscriptions
│   │   └── documents/           # API documents
│   ├── dashboard/                # Dashboard protégé
│   │   ├── layout.tsx           # Layout dashboard
│   │   ├── page.tsx             # Page principale
│   │   ├── students/            # Gestion étudiants
│   │   ├── inscriptions/         # Gestion inscriptions
│   │   └── documents/           # Gestion documents
│   ├── students/                 # Portail élèves
│   │   ├── login/               # Login élèves
│   │   └── portal/              # Portail élève
│   ├── login/                    # Page login admin
│   ├── layout.tsx                # Layout racine
│   └── page.tsx                  # Page d'accueil
├── components/                   # Composants React
│   ├── ui/                       # Composants shadcn/ui
│   ├── dashboard-shell.tsx       # Shell dashboard
│   ├── login-view.tsx            # Formulaire login
│   └── *-client.tsx              # Composants clients
├── lib/                          # Utilitaires
│   ├── auth.ts                   # Config NextAuth
│   ├── prisma.ts                 # Client Prisma
│   └── utils.ts                  # Fonctions utilitaires
├── prisma/                       # Configuration Prisma
│   ├── schema.prisma             # Schéma BDD
│   └── seed.ts                   # Données de test
└── public/                       # Assets statiques
```

---

## ✨ Bonnes Pratiques

### 1. Conventions de Nommage

- **Composants** : PascalCase (`StudentCard.tsx`)
- **Fichiers** : kebab-case (`student-service.ts`)
- **Variables** : camelCase (`studentCount`)
- **Constantes** : UPPER_SNAKE_CASE (`MAX_STUDENTS`)

### 2. Gestion des Erreurs

```typescript
try {
  const result = await someOperation()
  return NextResponse.json(result)
} catch (error) {
  console.error("Error:", error)
  return NextResponse.json(
    { error: "Une erreur est survenue" },
    { status: 500 }
  )
}
```

### 3. Validation des Données

```typescript
import { z } from "zod"

const studentSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  dateOfBirth: z.coerce.date()
})

const validatedData = studentSchema.parse(rawData)
```

### 4. Sécurité

- Toujours valider les entrées utilisateur
- Utiliser des paramètres préparés (Prisma le fait automatiquement)
- Ne jamais exposer de secrets dans le code client
- Utiliser HTTPS en production
- Implémenter rate limiting sur les API

---

## 🐛 Débogage et Tests

### Débogage avec VS Code

1. **Configuration launch.json**
   ```json
   {
     "version": "0.2.0",
     "configurations": [
       {
         "name": "Next.js: debug server-side",
         "type": "node-terminal",
         "request": "launch",
         "command": "npm run dev"
       }
     ]
   }
   ```

2. **Points d'Arrêt**
   - Cliquer dans la marge gauche
   - Utiliser `debugger` dans le code

### Tests Manuel

```bash
# Test API
curl http://localhost:3000/api/students

# Test avec authentification
curl http://localhost:3000/api/students \
  -H "Cookie: session=your-session"
```

### Monitoring

```typescript
// Ajouter du logging
console.log("Student created:", student.id)
console.error("Error creating student:", error)
```

---

## 🚀 Déploiement

### Déploiement sur Vercel

1. **Préparation**
   ```bash
   npm run build
   ```

2. **Configuration Vercel**
   - Connecter le repository Git
   - Configurer les variables d'environnement
   - Déployer

3. **Post-Déploiement**
   - Tester toutes les fonctionnalités
   - Vérifier les logs
   - Monitorer les performances

### Déploiement Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 📚 Ressources Additionnelles

### Documentation Officielle

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth.js Documentation](https://next-auth.js.org)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)

### Guides du Projet

- [Guide d'Installation](README.md#guide-dinstallation--démarrage)
- [Démarrage Rapide](QUICKSTART.md)
- [Résumé du Projet](PROJECT_SUMMARY.md)
- [Guide d'Implémentation](IMPLEMENTATION.md)
- [Guide Utilisateur](GUIDE_UTILISATEUR_COLLEGE_ADORA.md)

### Communauté

- GitHub Issues
- Stack Overflow
- Discord Next.js

---

## 🎓 Checklist de Développement

Avant de soumettre du code :

- [ ] Le code respecte les conventions de style
- [ ] Les types TypeScript sont corrects
- [ ] Les erreurs sont gérées proprement
- [ ] Les tests passent
- [ ] La documentation est mise à jour
- [ ] Les variables d'environnement ne sont pas exposées
- [ ] Le code est sécurisé
- [ ] Les performances sont acceptables

---

**Version** : 1.0  
**Dernière Mise à Jour** : 2026  
**Mainteneur** : Équipe Technique Collège Adora
