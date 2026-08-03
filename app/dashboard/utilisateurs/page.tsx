import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { DashboardShell } from "@/components/dashboard-shell"
import { DataTable } from "@/components/ui/data-table"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"
import { columns, type UserRow } from "@/components/users/columns"

export default async function UtilisateursPage() {
  const session = await getSession()
  const user = session?.user

  try {
    const users = await prisma.user.findMany({
      include: { role: true },
      orderBy: { createdAt: 'desc' }
    })

    const data: UserRow[] = users.map((u) => ({
      id: u.id,
      fullName: `${u.firstName} ${u.lastName}`,
      username: u.username,
      email: u.email,
      roleName: u.role.name,
      isActive: u.isActive,
      lastLoginAt: u.lastLoginAt ? u.lastLoginAt.toLocaleDateString('fr-FR') : 'Jamais',
    }))

    return (
      <DashboardShell
        user={user}
        title="Gestion des utilisateurs"
        description="Gestion des comptes, rôles et accès au système."
        actions={
          <Link href="/dashboard/utilisateurs/new">
            <Button className="bg-blue-700 hover:bg-blue-800">
              <PlusCircle className="mr-2 h-4 w-4" /> Créer un utilisateur
            </Button>
          </Link>
        }
      >
        <DataTable
          columns={columns}
          data={data}
          searchKey="fullName"
          searchPlaceholder="Rechercher par nom..."
        />
      </DashboardShell>
    )
  } catch (error) {
    console.error("Error fetching users:", error)
    return (
      <DashboardShell
        user={user}
        title="Gestion des utilisateurs"
        description="Gestion des comptes, rôles et accès au système."
      >
        <div className="text-center py-12 text-red-600">
          Erreur lors du chargement des utilisateurs. Veuillez réessayer.
        </div>
      </DashboardShell>
    )
  }
}
