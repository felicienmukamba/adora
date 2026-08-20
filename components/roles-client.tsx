"use client"

import { useState, useEffect } from "react"
import { DataTable } from "@/components/ui/data-table"
import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

type RoleRow = {
  id: string
  name: string
  description: string
  userCount: number
  permissionCount: number
}

const roleLabels: Record<string, string> = {
  SUPER_ADMIN: "Super Administrateur",
  ADMIN: "Secrétaire",
  DIRECTOR: "Directeur",
  TEACHER: "Enseignant",
  ARCHIVE_AGENT: "Agent des archives",
}

export function RolesClient() {
  const [data, setData] = useState<RoleRow[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchRoles()
  }, [])

  const fetchRoles = async () => {
    try {
      const res = await fetch('/api/roles')
      if (!res.ok) throw new Error('Erreur lors du chargement')
      const roles = await res.json()
      
      const formattedData: RoleRow[] = roles.map((r: any) => ({
        id: r.id,
        name: r.name,
        description: r.description || '',
        userCount: r._count?.users || 0,
        permissionCount: r._count?.permissions || 0,
      }))
      
      setData(formattedData)
    } catch (error) {
      toast.error('Erreur lors du chargement des rôles')
    } finally {
      setIsLoading(false)
    }
  }

  const columns: ColumnDef<RoleRow>[] = [
    {
      accessorKey: "name",
      header: "Rôle",
      cell: ({ row }) => {
        const n = row.getValue("name") as string
        return <Badge variant="outline">{roleLabels[n] || n}</Badge>
      }
    },
    { accessorKey: "description", header: "Description" },
    { accessorKey: "userCount", header: "Utilisateurs" },
    { accessorKey: "permissionCount", header: "Permissions" },
  ]

  if (isLoading) {
    return <div className="text-center py-12">Chargement...</div>
  }

  return (
    <DataTable 
      columns={columns} 
      data={data} 
      searchKey="name" 
      searchPlaceholder="Rechercher un rôle..." 
    />
  )
}
