import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { DashboardShell } from "@/components/dashboard-shell"
import { DataTable } from "@/components/ui/data-table"
import { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"

type SubjectRow = { id: string; code: string; name: string; defaultMaximum: number; description: string }

const columns: ColumnDef<SubjectRow>[] = [
  { accessorKey: "code", header: "Code" },
  { accessorKey: "name", header: "Intitulé" },
  { accessorKey: "defaultMaximum", header: "Max par défaut" },
  { accessorKey: "description", header: "Description" },
]

export default async function CoursPage() {
  const session = await getSession()
  const user = session?.user

  try {
    const subjects = await prisma.subject.findMany({ orderBy: { name: 'asc' } })
    const data: SubjectRow[] = subjects.map(s => ({
      id: s.id, code: s.code, name: s.name,
      defaultMaximum: s.defaultMaximum, description: s.description || '',
    }))

    return (
      <DashboardShell user={user} title="Gestion des cours" description="Gérez les matières enseignées."
        actions={<Link href="/dashboard/cours/new"><Button className="bg-blue-700 hover:bg-blue-800"><PlusCircle className="mr-2 h-4 w-4" /> Nouveau cours</Button></Link>}
      >
        <DataTable columns={columns} data={data} searchKey="name" searchPlaceholder="Rechercher un cours..." />
      </DashboardShell>
    )
  } catch (error) {
    console.error("Error fetching subjects:", error)
    return (
      <DashboardShell user={user} title="Gestion des cours" description="Gérez les matières enseignées.">
        <div className="text-center py-12 text-red-600">
          Erreur lors du chargement des cours. Veuillez réessayer.
        </div>
      </DashboardShell>
    )
  }
}
