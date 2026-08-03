"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import { toast } from "sonner"
import { 
  Users, 
  GraduationCap, 
  FileText, 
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
  FileCheck,
  Receipt,
  User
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

interface DashboardSidebarProps {
  user: {
    name: string
    email: string
    role: string
  }
}

const getMenuItemsByRole = (role: string) => {
  const commonItems = [
    { title: "Tableau de bord", url: "/dashboard", icon: Home },
  ]

  const adminItems = [
    { title: "Utilisateurs", url: "/dashboard/utilisateurs", icon: Users },
    { title: "Rôles", url: "/dashboard/roles", icon: User },
    { title: "Paramètres", url: "/dashboard/parametres", icon: Settings },
  ]

  const studentItems = [
    { title: "Élèves", url: "/dashboard/eleves", icon: GraduationCap },
    { title: "Inscriptions", url: "/dashboard/inscriptions", icon: UserPlus },
    { title: "Classes", url: "/dashboard/classes", icon: Building2 },
    { title: "Sections", url: "/dashboard/sections", icon: FolderOpen },
  ]

  const academicItems = [
    { title: "Cours", url: "/dashboard/cours", icon: BookOpen },
    { title: "Affectations", url: "/dashboard/affectations", icon: ClipboardList },
    { title: "Notes", url: "/dashboard/notes", icon: FileCheck },
    { title: "Bulletins", url: "/dashboard/bulletins", icon: FileText },
    { title: "Périodes", url: "/dashboard/periodes", icon: Calendar },
  ]

  const archiveItems = [
    { title: "Documents", url: "/dashboard/documents", icon: FolderOpen },
    { title: "Retraits", url: "/dashboard/retraits", icon: Archive },
    { title: "Audit", url: "/dashboard/audit", icon: Receipt },
  ]

  const menuItems = [
    {
      title: "Général",
      items: [...commonItems, ...(role === 'SUPER_ADMIN' || role === 'ADMIN' ? adminItems : [])]
    },
    {
      title: "Étudiants",
      items: studentItems,
      roles: ['SUPER_ADMIN', 'ADMIN', 'DIRECTOR', 'TEACHER']
    },
    {
      title: "Académique",
      items: academicItems,
      roles: ['SUPER_ADMIN', 'ADMIN', 'DIRECTOR', 'TEACHER']
    },
    {
      title: "Archives",
      items: archiveItems,
      roles: ['SUPER_ADMIN', 'ADMIN', 'ARCHIVE_AGENT']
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
        <div className="flex items-center gap-2 font-bold text-lg">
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
                    >
                      <Link href={item.url} className="flex items-center gap-2">
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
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
                <span className="text-sm font-medium">{user.name}</span>
                <span className="text-xs text-muted-foreground">{user.role}</span>
              </div>
            </div>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Button
              variant="ghost"
              className="w-full justify-start"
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
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{user.name}</span>
            <span className="text-xs text-muted-foreground">({user.role})</span>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
