import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { DashboardShell } from "@/components/dashboard-shell"
import { DataTable } from "@/components/ui/data-table"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"
import { columns } from "@/components/students/columns"

export default async function ElevesPage() {
  const session = await getSession()
  const user = session?.user

  try {
    const students = await prisma.student.findMany({
      orderBy: { lastName: 'asc' },
      select: {
        id: true,
        registrationNumber: true,
        firstName: true,
        lastName: true,
        gender: true,
        status: true,
      }
    })

    return (
      <DashboardShell
        user={user}
        title="Registre des élèves"
        description="Gérez la liste complète des élèves du Collège Adora."
        actions={
          <Link href="/dashboard/eleves/new">
            <Button className="bg-blue-700 hover:bg-blue-800">
              <PlusCircle className="mr-2 h-4 w-4" /> Nouvel élève
            </Button>
          </Link>
        }
      >
        <DataTable
          columns={columns}
          data={students}
          searchKey="lastName"
          searchPlaceholder="Rechercher par nom..."
        />
      </DashboardShell>
    )
  } catch (error) {
    console.error("Error fetching students:", error)
    return (
      <DashboardShell
        user={user}
        title="Registre des élèves"
        description="Gérez la liste complète des élèves du Collège Adora."
      >
        <div className="text-center py-12 text-red-600">
          Erreur lors du chargement des élèves. Veuillez réessayer.
        </div>
      </DashboardShell>
    )
  }
}
