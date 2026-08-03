"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Edit } from "lucide-react"

export type UserRow = {
  id: string
  fullName: string
  username: string
  email: string
  roleName: string
  isActive: boolean
  lastLoginAt: string
}

export const columns: ColumnDef<UserRow>[] = [
  { accessorKey: "fullName", header: "Nom complet" },
  { accessorKey: "username", header: "Nom d'utilisateur" },
  { accessorKey: "email", header: "Email" },
  { 
    accessorKey: "roleName", 
    header: "Rôle",
    cell: ({ row }) => {
      const role = row.getValue("roleName") as string
      const roleLabels: Record<string, string> = {
        SUPER_ADMIN: "Super Admin",
        ADMIN: "Secrétaire",
        DIRECTOR: "Directeur",
        TEACHER: "Enseignant",
      }
      return <Badge variant="outline">{roleLabels[role] || role}</Badge>
    }
  },
  {
    accessorKey: "isActive",
    header: "Statut",
    cell: ({ row }) => {
      const active = row.getValue("isActive") as boolean
      return <Badge variant={active ? "default" : "secondary"}>{active ? "Actif" : "Inactif"}</Badge>
    }
  },
  { accessorKey: "lastLoginAt", header: "Dernière connexion" },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const user = row.original
      return (
        <div className="flex gap-2">
          <Link href={`/dashboard/utilisateurs/${user.id}`}>
            <Button variant="ghost" size="icon">
              <Edit className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      )
    }
  }
]
