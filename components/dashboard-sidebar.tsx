"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import { toast } from "sonner"
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  Calendar,
  Settings,
  LogOut,
  Home,
  UserPlus,
  Building2,
  FolderOpen,
  Archive,
  ClipboardList,
  Receipt,
  User,
  LayoutDashboard,
  FileCheck2,
  Layers,
  BookOpenCheck,
  UserRound,
  Pencil,
  FileBarChart,
  ShieldCheck,
  TrendingUp,
  Search,
  Bell
} from "lucide-react"
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarGroupLabel, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem, 
  SidebarProvider,
  SidebarTrigger,
  SidebarInset
} from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"

interface DashboardSidebarProps {
  user: {
    name: string
    email: string
    role: string
  }
}

const getMenuItemsByRole = (role: string) => {
  const principalItems = [
    { title: "Vue d'ensemble", url: "/dashboard", icon: LayoutDashboard },
    { title: "Élèves", url: "/dashboard/eleves", icon: Users },
    { title: "Inscriptions", url: "/dashboard/inscriptions", icon: ClipboardList },
    { title: "Bulletins", url: "/dashboard/bulletins", icon: FileCheck2 },
  ]

  const scolariteItems = [
    { title: "Années scolaires", url: "/dashboard/annees-scolaires", icon: Calendar },
    { title: "Sections", url: "/dashboard/sections", icon: Layers },
    { title: "Classes", url: "/dashboard/classes", icon: BookOpen },
    { title: "Cours", url: "/dashboard/cours", icon: BookOpenCheck },
    { title: "Périodes", url: "/dashboard/periodes", icon: Calendar },
    { title: "Affectations", url: "/dashboard/affectations", icon: UserRound },
    { title: "Saisie des notes", url: "/dashboard/notes", icon: Pencil },
  ]

  const archiveItems = [
    { title: "Documents", url: "/dashboard/documents", icon: Archive },
    { title: "Retraits", url: "/dashboard/retraits", icon: FileBarChart },
    { title: "Journal d'audit", url: "/dashboard/audit", icon: ShieldCheck },
  ]

  const adminItems = [
    { title: "Utilisateurs", url: "/dashboard/utilisateurs", icon: UserRound },
    { title: "Rôles", url: "/dashboard/roles", icon: BookOpen },
    { title: "Rapports", url: "/dashboard/rapports", icon: TrendingUp },
    { title: "Paramètres", url: "/dashboard/parametres", icon: Settings },
    { title: "Profil", url: "/dashboard/profil", icon: UserRound },
  ]

  const menuItems = [
    {
      title: "PRINCIPAL",
      items: principalItems,
      roles: ['SUPER_ADMIN', 'ADMIN', 'DIRECTOR', 'TEACHER']
    },
    {
      title: "SCOLARITÉ",
      items: scolariteItems,
      roles: ['SUPER_ADMIN', 'ADMIN', 'DIRECTOR', 'TEACHER']
    },
    {
      title: "ARCHIVES",
      items: archiveItems,
      roles: ['SUPER_ADMIN', 'ADMIN', 'ARCHIVE_AGENT']
    },
    {
      title: "ADMIN",
      items: adminItems,
      roles: ['SUPER_ADMIN', 'ADMIN']
    }
  ]

  return menuItems.filter(group => !group.roles || group.roles.includes(role))
}

export function DashboardSidebar({ user }: DashboardSidebarProps) {
  const pathname = usePathname()
  const menuItems = getMenuItemsByRole(user.role)

  const handleLogout = async () => {
    try {
      await signOut({ callbackUrl: '/login' })
      toast.success('Déconnexion réussie')
    } catch (error) {
      toast.error('Erreur lors de la déconnexion')
    }
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-2 font-bold text-lg p-2">
          <GraduationCap className="h-6 w-6" />
          <span>Collège Adora</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {menuItems.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton 
                      isActive={pathname === item.url}
                      tooltip={item.title}
                      render={<Link href={item.url} />}
                    >
                      <div className="flex items-center gap-2">
                        <item.icon />
                        <span>{item.title}</span>
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center gap-2 px-2 py-1">
              <Avatar className="h-8 w-8">
                <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium truncate max-w-[150px]">{user.name}</span>
                <span className="text-xs text-muted-foreground truncate max-w-[150px]">{user.role}</span>
              </div>
            </div>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Button
              variant="ghost"
              className="w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span>Déconnexion</span>
            </Button>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}

export function DashboardLayoutWrapper({ children, user }: { children: React.ReactNode, user: DashboardSidebarProps['user'] }) {
  return (
    <SidebarProvider>
      <DashboardSidebar user={user} />
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur md:px-8">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <div className="relative hidden max-w-md flex-1 md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input aria-label="Recherche globale" className="pl-9 h-9" placeholder="Rechercher un élève, document…" />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button className="hidden items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium sm:flex" type="button">2025–2026 <span className="text-muted-foreground text-xs">▼</span></button>
            <Button aria-label="Notifications" size="icon" variant="ghost" className="h-9 w-9">
              <Bell className="size-4" />
            </Button>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 md:p-8">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
