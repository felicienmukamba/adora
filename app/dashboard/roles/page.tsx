import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { DashboardShell } from "@/components/dashboard-shell"
import { DataTable } from "@/components/ui/data-table"
import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"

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

export default async function RolesPage() {
  const session = await getSession()
  const user = session?.user

  try {
    const roles = await prisma.role.findMany({
      include: {
        _count: { select: { users: true, permissions: true } }
      },
      orderBy: { name: 'asc' }
    })

    const data: RoleRow[] = roles.map(r => ({
      id: r.id,
      name: r.name,
      description: r.description || '',
      userCount: r._count.users,
      permissionCount: r._count.permissions,
    }))

    return (
      <DashboardShell user={user} title="Gestion des rôles" description="Consultez les rôles et permissions du système.">
        <DataTable columns={columns} data={data} searchKey="name" searchPlaceholder="Rechercher un rôle..." />
      </DashboardShell>
    )
  } catch (error) {
    console.error("Error fetching roles:", error)
    return (
      <DashboardShell user={user} title="Gestion des rôles" description="Consultez les rôles et permissions du système.">
        <div className="text-center py-12 text-red-600">
          Erreur lors du chargement des rôles. Veuillez réessayer.
        </div>
      </DashboardShell>
    )
  }
}
