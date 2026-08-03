'use client'

import { useMemo, useState } from 'react'
import {
  Archive,
  Bell,
  BookOpen,
  ClipboardList,
  FileBarChart,
  FileCheck2,
  GraduationCap,
  LayoutDashboard,
  LogIn,
  Menu,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  TrendingUp,
  UserRound,
  Users,
  X,
} from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { archives, auditLogs, bulletins, documents, enrollments, students, users, withdrawals } from '@/lib/mock-data'

const navGroups = [
  {
    label: 'PRINCIPAL',
    items: [
      { label: 'Vue d’ensemble', icon: LayoutDashboard, href: 'overview' },
      { label: 'Élèves', icon: Users, href: 'students' },
      { label: 'Inscriptions', icon: ClipboardList, href: 'enrollments' },
      { label: 'Bulletins', icon: FileCheck2, href: 'bulletins' },
    ],
  },
  {
    label: 'ARCHIVES',
    items: [
      { label: 'Documents', icon: Archive, href: 'documents' },
      { label: 'Retraits de dossiers', icon: FileBarChart, href: 'withdrawals', count: 2 },
      { label: 'Journal d’audit', icon: ShieldCheck, href: 'audit' },
    ],
  },
  {
    label: 'ADMINISTRATION',
    items: [
      { label: 'Utilisateurs', icon: UserRound, href: 'users' },
      { label: 'Rapports', icon: TrendingUp, href: 'reports' },
      { label: 'Paramètres', icon: Settings, href: 'settings' },
    ],
  },
]

const moduleCopy: Record<string, { title: string; description: string }> = {
  overview: { title: 'Vue d’ensemble', description: 'Suivi global de la scolarité et des archives du Collège Adora.' },
  students: { title: 'Gestion des élèves', description: 'Consultez, recherchez et gérez les dossiers des élèves.' },
  enrollments: { title: 'Registre des inscriptions', description: 'Suivi des inscriptions et des statuts académiques.' },
  bulletins: { title: 'Gestion des bulletins', description: 'Préparation, validation et publication des résultats.' },
  documents: { title: 'Centre d’archives', description: 'Pièces scolaires numérisées et classées par élève.' },
  withdrawals: { title: 'Cahier de retrait', description: 'Suivi des dossiers sortis, retournés et en retard.' },
  audit: { title: 'Journal d’audit', description: 'Historique des actions sensibles effectuées dans le système.' },
  users: { title: 'Utilisateurs et accès', description: 'Gestion des comptes et des permissions.' },
  reports: { title: 'Rapports et statistiques', description: 'Indicateurs clés de l’établissement.' },
  settings: { title: 'Paramètres de l’établissement', description: 'Année scolaire, préférences et organisation générale.' },
}

function Sidebar({ active, onNavigate, mobile = false }: { active: string; onNavigate: (value: string) => void; mobile?: boolean }) {
  return (
    <aside className={mobile ? 'flex h-full flex-col bg-sidebar text-sidebar-foreground' : 'hidden h-screen w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground md:flex'}>
      <div className="flex h-20 items-center gap-3 border-b border-sidebar-border px-6">
        <div className="flex size-10 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
          <GraduationCap aria-hidden="true" />
        </div>
        <div>
          <p className="font-serif text-lg font-semibold leading-none">Collège Adora</p>
          <p className="mt-1 text-xs text-sidebar-foreground/60">Administration scolaire</p>
        </div>
      </div>
      <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-6" aria-label="Navigation principale">
        {navGroups.map((group) => (
          <div className="flex flex-col gap-1" key={group.label}>
            <p className="px-3 pb-2 text-[10px] font-semibold tracking-[0.16em] text-sidebar-foreground/40">{group.label}</p>
            {group.items.map((item) => {
              const Icon = item.icon
              const selected = active === item.href
              return (
                <button
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${selected ? 'bg-sidebar-accent text-sidebar-accent-foreground' : 'text-sidebar-foreground/65 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground'}`}
                  key={item.href}
                  onClick={() => onNavigate(item.href)}
                  type="button"
                >
                  <Icon className="size-4" aria-hidden="true" />
                  <span className="flex-1">{item.label}</span>
                  {item.count ? <span className="rounded-full bg-destructive px-2 py-0.5 text-[10px] font-semibold text-destructive-foreground">{item.count}</span> : null}
                </button>
              )
            })}
          </div>
        ))}
      </nav>
      <div className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3 rounded-lg bg-sidebar-accent/50 p-3">
          <Avatar className="size-9"><AvatarFallback>JM</AvatarFallback></Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">Jean Mukendi</p>
            <p className="truncate text-xs text-sidebar-foreground/50">Super administrateur</p>
          </div>
          <MoreHorizontal className="size-4 text-sidebar-foreground/50" aria-hidden="true" />
        </div>
      </div>
    </aside>
  )
}

function OverviewView({ onNavigate }: { onNavigate: (value: string) => void }) {
  const stats = [
    { label: 'Élèves actifs', value: students.length.toString(), note: '+38 cette année', icon: Users },
    { label: 'Inscriptions 2025–2026', value: enrollments.filter((item) => item.academicYear === '2025-2026').length.toString(), note: '97% des élèves', icon: ClipboardList },
    { label: 'Documents archivés', value: documents.filter((item) => item.status === 'Archivé').length.toString(), note: '+126 ce mois', icon: Archive },
    { label: 'Dossiers en retard', value: withdrawals.filter((item) => item.status === 'En retard').length.toString(), note: 'Action requise', icon: FileBarChart, alert: true },
  ]

  return (
    <div className="flex flex-col gap-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Indicateurs clés">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label} className={stat.alert ? 'border-destructive/30' : ''}>
              <CardHeader className="flex-row items-start justify-between pb-1">
                <div className="flex flex-col gap-1"><CardDescription>{stat.label}</CardDescription><CardTitle className="font-serif text-3xl">{stat.value}</CardTitle></div>
                <div className={`flex size-9 items-center justify-center rounded-lg ${stat.alert ? 'bg-destructive/10 text-destructive' : 'bg-primary/8 text-primary'}`}><Icon className="size-4" aria-hidden="true" /></div>
              </CardHeader>
              <CardContent><p className={`text-xs ${stat.alert ? 'font-medium text-destructive' : 'text-muted-foreground'}`}>{stat.note}</p></CardContent>
            </Card>
          )
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader className="flex-row items-start justify-between">
            <div><CardTitle>Évolution des inscriptions</CardTitle><CardDescription>Progression sur les dernières années</CardDescription></div>
            <Badge variant="secondary">+5,1%</Badge>
          </CardHeader>
          <CardContent>
            <div className="flex h-56 items-end gap-3 border-b border-border pt-8">
              {[64, 69, 72, 77, 86, 95].map((height, index) => (
                <div className="flex h-full flex-1 flex-col justify-end gap-2" key={height}>
                  <div className="rounded-t-md bg-primary/15 p-1 transition-colors hover:bg-primary" style={{ height: `${height}%` }} />
                  <span className="text-center text-[11px] text-muted-foreground">{2020 + index}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>À traiter aujourd’hui</CardTitle><CardDescription>Éléments qui demandent votre attention</CardDescription></CardHeader>
          <CardContent className="flex flex-col gap-3">
            <button className="flex items-center gap-3 rounded-lg border border-destructive/20 bg-destructive/5 p-3 text-left" onClick={() => onNavigate('withdrawals')} type="button"><div className="flex size-9 items-center justify-center rounded-lg bg-destructive/10 text-destructive"><FileBarChart className="size-4" /></div><div className="flex-1"><p className="text-sm font-medium">{withdrawals.filter((item) => item.status === 'En retard').length} dossiers en retard</p><p className="text-xs text-muted-foreground">Le plus ancien depuis 8 jours</p></div><span className="text-sm">→</span></button>
            <button className="flex items-center gap-3 rounded-lg border p-3 text-left" onClick={() => onNavigate('bulletins')} type="button"><div className="flex size-9 items-center justify-center rounded-lg bg-primary/8 text-primary"><FileCheck2 className="size-4" /></div><div className="flex-1"><p className="text-sm font-medium">{bulletins.filter((item) => item.status === 'En attente').length} bulletins à valider</p><p className="text-xs text-muted-foreground">Deuxième période · 3e A</p></div><span className="text-sm">→</span></button>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader className="flex-row items-start justify-between"><div><CardTitle>Derniers documents archivés</CardTitle><CardDescription>Fichiers ajoutés récemment au centre d’archives</CardDescription></div><Button variant="outline" size="sm" onClick={() => onNavigate('documents')}>Ouvrir les archives</Button></CardHeader>
        <CardContent className="overflow-x-auto">
          <Table><TableHeader><TableRow><TableHead>Document</TableHead><TableHead>Élève</TableHead><TableHead>Format</TableHead><TableHead>Date d’ajout</TableHead></TableRow></TableHeader><TableBody>{documents.slice(0, 3).map((doc) => {
            const student = students.find((item) => item.id === doc.studentId)
            return (
              <TableRow key={doc.id}>
                <TableCell className="font-medium">{doc.title}</TableCell>
                <TableCell>{student?.fullName}</TableCell>
                <TableCell><Badge variant="secondary">{doc.type}</Badge></TableCell>
                <TableCell className="text-muted-foreground">{doc.uploadDate}</TableCell>
              </TableRow>
            )
          })}</TableBody></Table>
        </CardContent>
      </Card>
    </div>
  )
}

function StudentsView({ search }: { search: string }) {
  const filtered = useMemo(() => students.filter((student) => `${student.fullName} ${student.matricule} ${student.className}`.toLowerCase().includes(search.toLowerCase())), [search])
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between"><div><CardTitle>Élèves enregistrés</CardTitle><CardDescription>{filtered.length} résultats visibles</CardDescription></div><Badge variant="outline">2025–2026</Badge></CardHeader>
      <CardContent className="overflow-x-auto">
        <Table><TableHeader><TableRow><TableHead>Matricule</TableHead><TableHead>Nom complet</TableHead><TableHead>Classe</TableHead><TableHead>Sexe</TableHead><TableHead>Statut</TableHead></TableRow></TableHeader><TableBody>{filtered.map((student) => <TableRow key={student.id}><TableCell className="font-mono text-xs">{student.matricule}</TableCell><TableCell className="font-medium">{student.fullName}</TableCell><TableCell>{student.className}</TableCell><TableCell>{student.gender}</TableCell><TableCell><Badge variant={student.status === 'Actif' ? 'secondary' : 'outline'}>{student.status}</Badge></TableCell></TableRow>)}</TableBody></Table>
      </CardContent>
    </Card>
  )
}

function EnrollmentsView() {
  return (
    <Card>
      <CardHeader><CardTitle>Inscriptions</CardTitle><CardDescription>Historique des inscriptions et statuts</CardDescription></CardHeader>
      <CardContent className="overflow-x-auto">
        <Table><TableHeader><TableRow><TableHead>Élève</TableHead><TableHead>Année</TableHead><TableHead>Date</TableHead><TableHead>Classe</TableHead><TableHead>Statut</TableHead></TableRow></TableHeader><TableBody>{enrollments.map((item) => {
          const student = students.find((s) => s.id === item.studentId)
          return (
            <TableRow key={item.id}>
              <TableCell>{student?.fullName}</TableCell>
              <TableCell>{item.academicYear}</TableCell>
              <TableCell>{item.enrollmentDate}</TableCell>
              <TableCell>{item.className}</TableCell>
              <TableCell><Badge variant="secondary">{item.status}</Badge></TableCell>
            </TableRow>
          )
        })}</TableBody></Table>
      </CardContent>
    </Card>
  )
}

function BulletinsView() {
  return (
    <Card>
      <CardHeader><CardTitle>Bulletins</CardTitle><CardDescription>Résultats et état de publication</CardDescription></CardHeader>
      <CardContent className="overflow-x-auto">
        <Table><TableHeader><TableRow><TableHead>Élève</TableHead><TableHead>Période</TableHead><TableHead>Matières</TableHead><TableHead>Moyenne</TableHead><TableHead>Statut</TableHead></TableRow></TableHeader><TableBody>{bulletins.map((item) => {
          const student = students.find((s) => s.id === item.studentId)
          return (
            <TableRow key={item.id}>
              <TableCell>{student?.fullName}</TableCell>
              <TableCell>{item.period}</TableCell>
              <TableCell>{item.subjects}</TableCell>
              <TableCell>{item.average}/100</TableCell>
              <TableCell><Badge variant="outline">{item.status}</Badge></TableCell>
            </TableRow>
          )
        })}</TableBody></Table>
      </CardContent>
    </Card>
  )
}

function DocumentsView() {
  return (
    <Card>
      <CardHeader><CardTitle>Documents et archives</CardTitle><CardDescription>Pièces scolaires déposées et archivées</CardDescription></CardHeader>
      <CardContent className="overflow-x-auto">
        <Table><TableHeader><TableRow><TableHead>Titre</TableHead><TableHead>Catégorie</TableHead><TableHead>Élève</TableHead><TableHead>Statut</TableHead><TableHead>Date</TableHead></TableRow></TableHeader><TableBody>{documents.map((document) => {
          const student = students.find((item) => item.id === document.studentId)
          return (
            <TableRow key={document.id}>
              <TableCell>{document.title}</TableCell>
              <TableCell>{document.category}</TableCell>
              <TableCell>{student?.fullName}</TableCell>
              <TableCell><Badge variant={document.status === 'Archivé' ? 'secondary' : 'outline'}>{document.status}</Badge></TableCell>
              <TableCell>{document.uploadDate}</TableCell>
            </TableRow>
          )
        })}</TableBody></Table>
      </CardContent>
    </Card>
  )
}

function WithdrawalsView() {
  return (
    <Card>
      <CardHeader><CardTitle>Cahier de retrait</CardTitle><CardDescription>Suivi des dossiers sortis et retournés</CardDescription></CardHeader>
      <CardContent className="overflow-x-auto">
        <Table><TableHeader><TableRow><TableHead>Élève</TableHead><TableHead>Document</TableHead><TableHead>Emprunt</TableHead><TableHead>Retour</TableHead><TableHead>Statut</TableHead></TableRow></TableHeader><TableBody>{withdrawals.map((item) => {
          const student = students.find((s) => s.id === item.studentId)
          const document = documents.find((doc) => doc.id === item.documentId)
          return (
            <TableRow key={item.id}>
              <TableCell>{student?.fullName}</TableCell>
              <TableCell>{document?.title}</TableCell>
              <TableCell>{item.borrowDate}</TableCell>
              <TableCell>{item.returnDate}</TableCell>
              <TableCell><Badge variant={item.status === 'En retard' ? 'destructive' : 'secondary'}>{item.status}</Badge></TableCell>
            </TableRow>
          )
        })}</TableBody></Table>
      </CardContent>
    </Card>
  )
}

function AuditView() {
  return (
    <Card>
      <CardHeader><CardTitle>Journal d’audit</CardTitle><CardDescription>Historique des actions enregistrées</CardDescription></CardHeader>
      <CardContent className="overflow-x-auto">
        <Table><TableHeader><TableRow><TableHead>Utilisateur</TableHead><TableHead>Action</TableHead><TableHead>Entité</TableHead><TableHead>Date</TableHead></TableRow></TableHeader><TableBody>{auditLogs.map((item) => {
          const user = users.find((u) => u.id === item.userId)
          return (
            <TableRow key={item.id}>
              <TableCell>{user?.name}</TableCell>
              <TableCell>{item.action}</TableCell>
              <TableCell>{item.entityType}</TableCell>
              <TableCell>{item.createdAt}</TableCell>
            </TableRow>
          )
        })}</TableBody></Table>
      </CardContent>
    </Card>
  )
}

function UsersView() {
  return (
    <Card>
      <CardHeader><CardTitle>Utilisateurs</CardTitle><CardDescription>Comptes et rôles du personnel</CardDescription></CardHeader>
      <CardContent className="overflow-x-auto">
        <Table><TableHeader><TableRow><TableHead>Nom</TableHead><TableHead>Email</TableHead><TableHead>Rôle</TableHead></TableRow></TableHeader><TableBody>{users.map((user) => <TableRow key={user.id}><TableCell>{user.name}</TableCell><TableCell>{user.email}</TableCell><TableCell><Badge>{user.role}</Badge></TableCell></TableRow>)}</TableBody></Table>
      </CardContent>
    </Card>
  )
}

function ReportsView() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Rapports de scolarité</CardTitle><CardDescription>Vue synthétique des indicateurs</CardDescription></CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="rounded-lg border p-4"><p className="text-sm text-muted-foreground">Taux de validation des bulletins</p><div className="mt-2 flex items-center gap-3"><Progress value={82} /><span className="text-sm font-semibold">82%</span></div></div>
          <div className="rounded-lg border p-4"><p className="text-sm text-muted-foreground">Archivage des documents</p><div className="mt-2 flex items-center gap-3"><Progress value={74} /><span className="text-sm font-semibold">74%</span></div></div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Alertes</CardTitle><CardDescription>Éléments nécessitant une action</CardDescription></CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="rounded-lg border p-3 text-sm">2 dossiers attendent encore un retour.</div>
          <div className="rounded-lg border p-3 text-sm">4 inscriptions sont en attente de validation.</div>
          <div className="rounded-lg border p-3 text-sm">1 bulletin n’a pas encore été publié.</div>
        </CardContent>
      </Card>
    </div>
  )
}

function SettingsView() {
  return (
    <Card>
      <CardHeader><CardTitle>Paramètres</CardTitle><CardDescription>Configuration de la plateforme</CardDescription></CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="rounded-lg border p-4"><p className="font-medium">Année scolaire</p><p className="mt-1 text-sm text-muted-foreground">2025–2026</p></div>
        <div className="rounded-lg border p-4"><p className="font-medium">Mode de sauvegarde</p><p className="mt-1 text-sm text-muted-foreground">Sauvegarde locale et archivage sécurisé</p></div>
        <div className="rounded-lg border p-4"><p className="font-medium">Accès</p><p className="mt-1 text-sm text-muted-foreground">Rôles administrateur, secrétaire, enseignant et directeur</p></div>
      </CardContent>
    </Card>
  )
}

export function DashboardApp() {
  const [active, setActive] = useState('overview')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [search, setSearch] = useState('')
  const navigate = (value: string) => { setActive(value); setMobileOpen(false) }

  return (
    <main className="flex min-h-screen bg-background">
      <Sidebar active={active} onNavigate={navigate} />
      {mobileOpen ? <div className="fixed inset-0 z-50 md:hidden"><button aria-label="Fermer le menu" className="absolute inset-0 bg-foreground/35" onClick={() => setMobileOpen(false)} type="button" /><div className="relative h-full w-72"><button aria-label="Fermer" className="absolute right-3 top-3 z-10 rounded-md p-2 text-sidebar-foreground" onClick={() => setMobileOpen(false)} type="button"><X className="size-5" /></button><Sidebar active={active} mobile onNavigate={navigate} /></div></div> : null}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-20 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur md:px-8">
          <Button aria-label="Ouvrir le menu" className="md:hidden" onClick={() => setMobileOpen(true)} size="icon" variant="ghost"><Menu /></Button>
          <div className="relative hidden max-w-md flex-1 md:block"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input aria-label="Recherche globale" className="pl-9" onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher un élève, un document…" value={search} /></div>
          <div className="ml-auto flex items-center gap-2">
            <button className="hidden items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium sm:flex" type="button">2025–2026 <span className="text-muted-foreground">▼</span></button>
            <div className="relative"><Button aria-label="Notifications" onClick={() => setNotificationsOpen((value) => !value)} size="icon" variant="ghost"><Bell /></Button><span className="absolute right-2 top-2 size-2 rounded-full bg-destructive" />{notificationsOpen ? <Card className="absolute right-0 top-12 w-80 shadow-xl"><CardHeader><CardTitle>Notifications</CardTitle><CardDescription>3 nouvelles alertes</CardDescription></CardHeader><CardContent className="flex flex-col gap-3 text-sm"><p><strong>2 dossiers</strong> ont dépassé leur date de retour.</p><p><strong>4 bulletins</strong> attendent une validation.</p><p>La période de saisie ferme dans 3 jours.</p></CardContent></Card> : null}</div>
            <Avatar className="size-9"><AvatarFallback>JM</AvatarFallback></Avatar>
          </div>
        </header>
        <div className="px-4 py-6 md:px-8 md:py-8">
          <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Dimanche 19 juillet 2026</p><h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-balance md:text-4xl">{moduleCopy[active]?.title}</h1><p className="mt-2 text-sm text-muted-foreground">{moduleCopy[active]?.description}</p></div>
            {active === 'overview' ? <div className="flex gap-2"><Button variant="outline" onClick={() => navigate('documents')}><Archive data-icon="inline-start" />Archiver</Button><Button onClick={() => navigate('students')}><Plus data-icon="inline-start" />Nouvel élève</Button></div> : null}
          </div>
          <div className="relative mb-6 md:hidden"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input aria-label="Recherche globale" className="pl-9" onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher…" value={search} /></div>
          {active === 'overview' && <OverviewView onNavigate={navigate} />}
          {active === 'students' && <StudentsView search={search} />}
          {active === 'enrollments' && <EnrollmentsView />}
          {active === 'bulletins' && <BulletinsView />}
          {active === 'documents' && <DocumentsView />}
          {active === 'withdrawals' && <WithdrawalsView />}
          {active === 'audit' && <AuditView />}
          {active === 'users' && <UsersView />}
          {active === 'reports' && <ReportsView />}
          {active === 'settings' && <SettingsView />}
          <p className="mt-8 text-center text-xs text-muted-foreground">Prototype de démonstration · Les données affichées ne sont pas encore persistées en base de données.</p>
        </div>
      </div>
    </main>
  )
}
