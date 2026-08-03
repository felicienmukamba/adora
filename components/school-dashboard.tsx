'use client'

import { useMemo, useState } from 'react'
import {
  Archive,
  Bell,
  BookOpen,
  ChevronDown,
  ClipboardList,
  FileBarChart,
  FileCheck2,
  GraduationCap,
  LayoutDashboard,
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

const navGroups = [
  {
    label: 'PRINCIPAL',
    items: [
      { label: 'Vue d’ensemble', icon: LayoutDashboard },
      { label: 'Élèves', icon: Users },
      { label: 'Inscriptions', icon: ClipboardList },
      { label: 'Classes & cours', icon: BookOpen },
    ],
  },
  {
    label: 'SCOLARITÉ',
    items: [
      { label: 'Bulletins', icon: FileCheck2 },
      { label: 'Centre d’archives', icon: Archive },
      { label: 'Retraits de dossiers', icon: FileBarChart, count: 4 },
    ],
  },
  {
    label: 'ADMINISTRATION',
    items: [
      { label: 'Utilisateurs', icon: UserRound },
      { label: 'Rapports', icon: TrendingUp },
      { label: 'Journal d’audit', icon: ShieldCheck },
      { label: 'Paramètres', icon: Settings },
    ],
  },
]

const students = [
  { matricule: 'ADO-2026-041', name: 'Mwamba Grâce', classe: '4e A', sexe: 'F', status: 'Actif' },
  { matricule: 'ADO-2026-038', name: 'Kanku Jonathan', classe: '3e B', sexe: 'M', status: 'Actif' },
  { matricule: 'ADO-2026-026', name: 'Ilunga Sarah', classe: '5e A', sexe: 'F', status: 'Actif' },
  { matricule: 'ADO-2026-019', name: 'Kabeya David', classe: '2e C', sexe: 'M', status: 'Transféré' },
  { matricule: 'ADO-2026-012', name: 'Tshibangu Esther', classe: '6e B', sexe: 'F', status: 'Actif' },
]

const activities = [
  { initials: 'MK', title: 'Nouvelle inscription', detail: 'Mwamba Grâce · 4e A', time: 'Il y a 12 min' },
  { initials: 'JL', title: 'Bulletin validé', detail: 'Kanku Jonathan · 2e période', time: 'Il y a 48 min' },
  { initials: 'AM', title: 'Document archivé', detail: 'Acte de naissance · Ilunga Sarah', time: 'Il y a 2 h' },
  { initials: 'NK', title: 'Dossier retourné', detail: 'ADO-2026-008 · Bon état', time: 'Hier, 16:24' },
]

const docs = [
  { name: 'Acte de naissance', student: 'Ilunga Sarah', type: 'PDF', date: '19 juil. 2026' },
  { name: 'Bulletin annuel 2025', student: 'Mwamba Grâce', type: 'PDF', date: '19 juil. 2026' },
  { name: 'Certificat médical', student: 'Kanku Jonathan', type: 'JPG', date: '18 juil. 2026' },
]

const stats = [
  { label: 'Élèves actifs', value: '842', note: '+38 cette année', icon: Users },
  { label: 'Inscriptions 2025–2026', value: '817', note: '97% des élèves', icon: ClipboardList },
  { label: 'Documents archivés', value: '3 284', note: '+126 ce mois', icon: Archive },
  { label: 'Dossiers en retard', value: '4', note: 'Action requise', icon: FileBarChart, alert: true },
]

const classBars = [
  { label: '6e', value: 156, max: 180 },
  { label: '5e', value: 149, max: 180 },
  { label: '4e', value: 143, max: 180 },
  { label: '3e', value: 138, max: 180 },
  { label: '2e', value: 127, max: 180 },
  { label: '1re', value: 104, max: 180 },
]

const moduleCopy: Record<string, { title: string; description: string }> = {
  Élèves: { title: 'Répertoire des élèves', description: 'Consultez, recherchez et gérez les dossiers individuels.' },
  Inscriptions: { title: 'Registre des inscriptions', description: 'Année scolaire 2025–2026 · 817 inscriptions actives.' },
  'Classes & cours': { title: 'Classes et enseignements', description: 'Organisation pédagogique, capacités et affectations.' },
  Bulletins: { title: 'Bulletins scolaires', description: 'Préparation, validation et publication des résultats.' },
  'Centre d’archives': { title: 'Centre d’archives', description: 'Pièces scolaires numérisées et classées par élève.' },
  'Retraits de dossiers': { title: 'Cahier de retrait', description: 'Suivi des dossiers sortis, retournés et en retard.' },
  Utilisateurs: { title: 'Utilisateurs et accès', description: 'Comptes, rôles et autorisations du personnel.' },
  Rapports: { title: 'Rapports et statistiques', description: 'Indicateurs de scolarité et rapports administratifs.' },
  'Journal d’audit': { title: 'Journal d’audit', description: 'Historique des actions sensibles effectuées dans le système.' },
  Paramètres: { title: 'Paramètres de l’établissement', description: 'Identité, année courante et préférences de gestion.' },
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
              const selected = active === item.label
              return (
                <button
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${selected ? 'bg-sidebar-accent text-sidebar-accent-foreground' : 'text-sidebar-foreground/65 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground'}`}
                  key={item.label}
                  onClick={() => onNavigate(item.label)}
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

function DashboardView({ onNavigate }: { onNavigate: (value: string) => void }) {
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

      <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Card>
          <CardHeader className="flex-row items-start justify-between">
            <div><CardTitle>Évolution des inscriptions</CardTitle><CardDescription>Progression sur les six dernières années</CardDescription></div>
            <Badge variant="secondary">+5,1%</Badge>
          </CardHeader>
          <CardContent>
            <div className="flex h-56 items-end gap-3 border-b border-border pt-8">
              {[64, 69, 72, 77, 86, 95].map((height, index) => (
                <div className="flex h-full flex-1 flex-col justify-end gap-2" key={height}>
                  <div className="rounded-t-md bg-primary/15 p-1 transition-colors hover:bg-primary" style={{ height: `${height}%` }}><span className="sr-only">{680 + index * 27} inscriptions</span></div>
                  <span className="text-center text-[11px] text-muted-foreground">{2020 + index}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Effectifs par niveau</CardTitle><CardDescription>Capacité utilisée cette année</CardDescription></CardHeader>
          <CardContent className="flex flex-col gap-4">
            {classBars.map((item) => (
              <div className="flex flex-col gap-2" key={item.label}>
                <div className="flex items-center justify-between text-sm"><span className="font-medium">{item.label}</span><span className="text-muted-foreground">{item.value} élèves</span></div>
                <Progress value={(item.value / item.max) * 100} />
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
        <Card>
          <CardHeader className="flex-row items-start justify-between"><div><CardTitle>Activité récente</CardTitle><CardDescription>Dernières opérations enregistrées</CardDescription></div><Button variant="ghost" size="sm" onClick={() => onNavigate('Journal d’audit')}>Tout voir</Button></CardHeader>
          <CardContent className="flex flex-col gap-1">
            {activities.map((activity) => (
              <div className="flex items-center gap-3 rounded-lg px-2 py-3 hover:bg-muted/60" key={activity.title + activity.detail}>
                <Avatar className="size-9"><AvatarFallback>{activity.initials}</AvatarFallback></Avatar>
                <div className="min-w-0 flex-1"><p className="text-sm font-medium">{activity.title}</p><p className="truncate text-xs text-muted-foreground">{activity.detail}</p></div>
                <span className="text-[11px] text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>À traiter aujourd’hui</CardTitle><CardDescription>Éléments qui demandent votre attention</CardDescription></CardHeader>
          <CardContent className="flex flex-col gap-3">
            <button className="flex items-center gap-3 rounded-lg border border-destructive/20 bg-destructive/5 p-3 text-left" onClick={() => onNavigate('Retraits de dossiers')} type="button"><div className="flex size-9 items-center justify-center rounded-lg bg-destructive/10 text-destructive"><FileBarChart className="size-4" /></div><div className="flex-1"><p className="text-sm font-medium">4 dossiers en retard</p><p className="text-xs text-muted-foreground">Le plus ancien depuis 8 jours</p></div><span className="text-sm">→</span></button>
            <button className="flex items-center gap-3 rounded-lg border p-3 text-left" onClick={() => onNavigate('Bulletins')} type="button"><div className="flex size-9 items-center justify-center rounded-lg bg-primary/8 text-primary"><FileCheck2 className="size-4" /></div><div className="flex-1"><p className="text-sm font-medium">26 bulletins à valider</p><p className="text-xs text-muted-foreground">Deuxième période · 3e A</p></div><span className="text-sm">→</span></button>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader className="flex-row items-start justify-between"><div><CardTitle>Derniers documents archivés</CardTitle><CardDescription>Fichiers ajoutés récemment au centre d’archives</CardDescription></div><Button variant="outline" size="sm" onClick={() => onNavigate('Centre d’archives')}>Ouvrir les archives</Button></CardHeader>
        <CardContent className="overflow-x-auto">
          <Table><TableHeader><TableRow><TableHead>Document</TableHead><TableHead>Élève</TableHead><TableHead>Format</TableHead><TableHead>Date d’ajout</TableHead></TableRow></TableHeader><TableBody>{docs.map((doc) => <TableRow key={doc.name + doc.student}><TableCell className="font-medium">{doc.name}</TableCell><TableCell>{doc.student}</TableCell><TableCell><Badge variant="secondary">{doc.type}</Badge></TableCell><TableCell className="text-muted-foreground">{doc.date}</TableCell></TableRow>)}</TableBody></Table>
        </CardContent>
      </Card>
    </div>
  )
}

function ModuleView({ active, search }: { active: string; search: string }) {
  const copy = moduleCopy[active] ?? moduleCopy['Élèves']
  const filtered = useMemo(() => students.filter((student) => `${student.name} ${student.matricule} ${student.classe}`.toLowerCase().includes(search.toLowerCase())), [search])
  const isStudents = ['Élèves', 'Inscriptions'].includes(active)
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div><h2 className="font-serif text-2xl font-semibold text-balance">{copy.title}</h2><p className="mt-1 text-sm text-muted-foreground">{copy.description}</p></div>
        <Button onClick={() => window.alert('Mode démonstration : cette action sera disponible après connexion de la base de données.')}><Plus data-icon="inline-start" />Ajouter</Button>
      </div>
      <Card>
        <CardHeader className="flex-row items-center justify-between"><div><CardTitle>{isStudents ? 'Élèves enregistrés' : 'Aperçu du module'}</CardTitle><CardDescription>{isStudents ? `${filtered.length} résultats visibles` : 'Données de démonstration'}</CardDescription></div><Badge variant="outline">2025–2026</Badge></CardHeader>
        <CardContent>
          {isStudents ? (
            <div className="overflow-x-auto"><Table><TableHeader><TableRow><TableHead>Matricule</TableHead><TableHead>Nom complet</TableHead><TableHead>Classe</TableHead><TableHead>Sexe</TableHead><TableHead>Statut</TableHead></TableRow></TableHeader><TableBody>{filtered.map((student) => <TableRow key={student.matricule}><TableCell className="font-mono text-xs">{student.matricule}</TableCell><TableCell className="font-medium">{student.name}</TableCell><TableCell>{student.classe}</TableCell><TableCell>{student.sexe}</TableCell><TableCell><Badge variant={student.status === 'Actif' ? 'secondary' : 'outline'}>{student.status}</Badge></TableCell></TableRow>)}</TableBody></Table></div>
          ) : (
            <div className="flex min-h-72 flex-col items-center justify-center gap-4 text-center"><div className="flex size-14 items-center justify-center rounded-2xl bg-primary/8 text-primary"><BookOpen /></div><div><p className="font-medium">Module prêt à être connecté</p><p className="mt-1 max-w-md text-sm leading-relaxed text-muted-foreground">L’interface et les parcours sont disponibles en démonstration. La persistance sécurisée nécessite une base de données et un stockage privé.</p></div><Button variant="outline" onClick={() => window.alert('Démonstration uniquement — aucune donnée ne sera enregistrée.')}>Explorer la démonstration</Button></div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export function SchoolDashboard() {
  const [active, setActive] = useState('Vue d’ensemble')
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
            <button className="hidden items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium sm:flex" type="button">2025–2026 <ChevronDown className="size-4 text-muted-foreground" /></button>
            <div className="relative"><Button aria-label="Notifications" onClick={() => setNotificationsOpen((value) => !value)} size="icon" variant="ghost"><Bell /></Button><span className="absolute right-2 top-2 size-2 rounded-full bg-destructive" />{notificationsOpen ? <Card className="absolute right-0 top-12 w-80 shadow-xl"><CardHeader><CardTitle>Notifications</CardTitle><CardDescription>3 nouvelles alertes</CardDescription></CardHeader><CardContent className="flex flex-col gap-3 text-sm"><p><strong>4 dossiers</strong> ont dépassé leur date de retour.</p><p><strong>26 bulletins</strong> attendent une validation.</p><p>La période de saisie ferme dans 3 jours.</p></CardContent></Card> : null}</div>
            <Avatar className="size-9"><AvatarFallback>JM</AvatarFallback></Avatar>
          </div>
        </header>
        <div className="px-4 py-6 md:px-8 md:py-8">
          <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Dimanche 19 juillet 2026</p><h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-balance md:text-4xl">{active === 'Vue d’ensemble' ? 'Bonjour, Jean.' : active}</h1><p className="mt-2 text-sm text-muted-foreground">{active === 'Vue d’ensemble' ? 'Voici l’essentiel de la vie scolaire aujourd’hui.' : moduleCopy[active]?.description}</p></div>
            {active === 'Vue d’ensemble' ? <div className="flex gap-2"><Button variant="outline" onClick={() => navigate('Centre d’archives')}><Archive data-icon="inline-start" />Archiver</Button><Button onClick={() => navigate('Élèves')}><Plus data-icon="inline-start" />Nouvel élève</Button></div> : null}
          </div>
          <div className="relative mb-6 md:hidden"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input aria-label="Recherche globale" className="pl-9" onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher…" value={search} /></div>
          {active === 'Vue d’ensemble' ? <DashboardView onNavigate={navigate} /> : <ModuleView active={active} search={search} />}
          <p className="mt-8 text-center text-xs text-muted-foreground">Prototype de démonstration · Les données affichées ne sont pas persistées.</p>
        </div>
      </div>
    </main>
  )
}
