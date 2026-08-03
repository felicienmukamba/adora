import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { DashboardShell } from "@/components/dashboard-shell"
import { DataTable } from "@/components/ui/data-table"
import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"

type PeriodRow = {
  id: string; name: string; code: string; academicYear: string;
  startDate: string; endDate: string; isOpen: boolean
}

const columns: ColumnDef<PeriodRow>[] = [
  { accessorKey: "name", header: "Période" },
  { accessorKey: "code", header: "Code" },
  { accessorKey: "academicYear", header: "Année scolaire" },
  { accessorKey: "startDate", header: "Début" },
  { accessorKey: "endDate", header: "Fin" },
  {
    accessorKey: "isOpen",
    header: "État",
    cell: ({ row }) => {
      const open = row.getValue("isOpen") as boolean
      return <Badge variant={open ? "default" : "secondary"}>{open ? "Ouverte" : "Fermée"}</Badge>
    }
  },
]

export default async function PeriodesPage() {
  const session = await getSession()
  const user = session?.user

  try {
    const periods = await prisma.evaluationPeriod.findMany({
      include: { academicYear: true },
      orderBy: { startDate: 'desc' }
    })

    const data: PeriodRow[] = periods.map(p => ({
      id: p.id, name: p.name, code: p.code,
      academicYear: p.academicYear.name,
      startDate: p.startDate.toLocaleDateString('fr-FR'),
      endDate: p.endDate.toLocaleDateString('fr-FR'),
      isOpen: p.isOpen,
    }))

    return (
      <DashboardShell user={user} title="Périodes d'évaluation" description="Gérez les trimestres et semestres."
        actions={<Link href="/dashboard/periodes/new"><Button className="bg-blue-700 hover:bg-blue-800"><PlusCircle className="mr-2 h-4 w-4" /> Nouvelle période</Button></Link>}
      >
        <DataTable columns={columns} data={data} searchKey="name" searchPlaceholder="Rechercher une période..." />
      </DashboardShell>
    )
  } catch (error) {
    console.error("Error fetching periods:", error)
    return (
      <DashboardShell user={user} title="Périodes d'évaluation" description="Gérez les trimestres et semestres.">
        <div className="text-center py-12 text-red-600">
          Erreur lors du chargement des périodes. Veuillez réessayer.
        </div>
      </DashboardShell>
    )
  }
}
