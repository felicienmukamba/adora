'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Archive, Bell, BookOpen, Calendar, ClipboardList, FileBarChart, FileCheck2, GraduationCap, LayoutDashboard, LogOut, Menu, Pencil, Search, Settings, ShieldCheck, TrendingUp, UserRound, Users, X, Layers, BookOpenCheck } from 'lucide-react'
import { useState } from 'react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { signOut } from 'next-auth/react'

const navGroups = [
  {
    label: 'PRINCIPAL',
    items: [
      { label: 'Vue d’ensemble', icon: LayoutDashboard, href: '/dashboard' },
      { label: 'Élèves', icon: Users, href: '/dashboard/eleves' },
      { label: 'Inscriptions', icon: ClipboardList, href: '/dashboard/inscriptions' },
      { label: 'Bulletins', icon: FileCheck2, href: '/dashboard/bulletins' },
    ],
  },
  {
    label: 'SCOLARITÉ',
    items: [
      { label: 'Années scolaires', icon: Calendar, href: '/dashboard/annees-scolaires' },
      { label: 'Sections', icon: Layers, href: '/dashboard/sections' },
      { label: 'Classes', icon: BookOpen, href: '/dashboard/classes' },
      { label: 'Cours', icon: BookOpenCheck, href: '/dashboard/cours' },
      { label: 'Périodes', icon: Calendar, href: '/dashboard/periodes' },
      { label: 'Affectations', icon: UserRound, href: '/dashboard/affectations' },
      { label: 'Saisie des notes', icon: Pencil, href: '/dashboard/notes' },
    ],
  },
  {
    label: 'ARCHIVES',
    items: [
      { label: 'Documents', icon: Archive, href: '/dashboard/documents' },
      { label: 'Retraits', icon: FileBarChart, href: '/dashboard/retraits' },
      { label: 'Journal d’audit', icon: ShieldCheck, href: '/dashboard/audit' },
    ],
  },
  {
    label: 'ADMIN',
    items: [
      { label: 'Utilisateurs', icon: UserRound, href: '/dashboard/utilisateurs' },
      { label: 'Rôles', icon: BookOpen, href: '/dashboard/roles' },
      { label: 'Rapports', icon: TrendingUp, href: '/dashboard/rapports' },
      { label: 'Paramètres', icon: Settings, href: '/dashboard/parametres' },
      { label: 'Profil', icon: UserRound, href: '/dashboard/profil' },
    ],
  },
]

function Sidebar({ active, mobile = false, userName, userRole }: { active: string; mobile?: boolean; userName: string; userRole: string }) {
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
                <Link
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${selected ? 'bg-sidebar-accent text-sidebar-accent-foreground' : 'text-sidebar-foreground/65 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground'}`}
                  href={item.href}
                  key={item.href}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  <span className="flex-1">{item.label}</span>
                  {item.count ? <span className="rounded-full bg-destructive px-2 py-0.5 text-[10px] font-semibold text-destructive-foreground">{item.count}</span> : null}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>
      <div className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3 rounded-lg bg-sidebar-accent/50 p-3">
          <Avatar className="size-9"><AvatarFallback>{userName.slice(0, 2).toUpperCase()}</AvatarFallback></Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{userName}</p>
            <p className="truncate text-xs text-sidebar-foreground/50">{userRole}</p>
          </div>
        </div>
      </div>
    </aside>
  )
}

export function DashboardShell({ children, title, description, actions, user }: { children: React.ReactNode; title: string; description: string; actions?: React.ReactNode; user: any }) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const userName = user?.name || 'Utilisateur'
  const userRole = user?.role === 'admin' ? 'Super administrateur' : user?.role === 'teacher' ? 'Professeur' : 'Utilisateur'

  return (
    <main className="flex min-h-screen bg-background">
      <Sidebar active={pathname} userName={userName} userRole={userRole} />
      {mobileOpen ? <div className="fixed inset-0 z-50 md:hidden"><button aria-label="Fermer le menu" className="absolute inset-0 bg-foreground/35" onClick={() => setMobileOpen(false)} type="button" /><div className="relative h-full w-72"><button aria-label="Fermer" className="absolute right-3 top-3 z-10 rounded-md p-2 text-sidebar-foreground" onClick={() => setMobileOpen(false)} type="button"><X className="size-5" /></button><Sidebar active={pathname} mobile userName={userName} userRole={userRole} /></div></div> : null}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-20 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur md:px-8">
          <Button aria-label="Ouvrir le menu" className="md:hidden" onClick={() => setMobileOpen(true)} size="icon" variant="ghost"><Menu /></Button>
          <div className="relative hidden max-w-md flex-1 md:block"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input aria-label="Recherche globale" className="pl-9" placeholder="Rechercher un élève, document…" /></div>
          <div className="ml-auto flex items-center gap-2">
            <button className="hidden items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium sm:flex" type="button">2025–2026 <span className="text-muted-foreground">▼</span></button>
            <div className="relative"><Button aria-label="Notifications" onClick={() => setNotificationsOpen((value) => !value)} size="icon" variant="ghost"><Bell /></Button>{notificationsOpen ? <Card className="absolute right-0 top-12 w-80 shadow-xl"><CardHeader><CardTitle>Notifications</CardTitle><CardDescription>3 alertes</CardDescription></CardHeader><CardContent className="flex flex-col gap-3 text-sm"><p><strong>2 dossiers</strong> ont dépassé leur date de retour.</p><p><strong>4 bulletins</strong> attendent validation.</p><p>Les archives sont à jour.</p></CardContent></Card> : null}</div>
            <div className="relative">
              <button className="rounded-lg border p-2" onClick={() => setUserMenuOpen(!userMenuOpen)} type="button"><Avatar className="size-9"><AvatarFallback>{userName.slice(0, 2).toUpperCase()}</AvatarFallback></Avatar></button>
              {userMenuOpen && (
                <Card className="absolute right-0 top-12 w-48 shadow-xl">
                  <CardContent className="p-0">
                    <Link href="/dashboard/profil" className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-muted rounded-t-lg"><UserRound className="size-4" /> Mon profil</Link>
                    <div className="w-full">
                      <button onClick={() => signOut({ callbackUrl: '/login' })} className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-destructive hover:bg-destructive/10 rounded-b-lg"><LogOut className="size-4" /> Déconnexion</button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </header>
        <div className="px-4 py-6 md:px-8 md:py-8">
          <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Collège Adora</p>
              <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-balance md:text-4xl">{title}</h1>
              <p className="mt-2 text-sm text-muted-foreground">{description}</p>
            </div>
            {actions ? <div className="flex gap-2">{actions}</div> : null}
          </div>
          {children}
          <p className="mt-8 text-center text-xs text-muted-foreground">Prototype complet · Backend avec Prisma et PostgreSQL.</p>
        </div>
      </div>
    </main>
  )
}
