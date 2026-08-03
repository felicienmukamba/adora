import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { DashboardShell } from "@/components/dashboard-shell"
import { DataTable } from "@/components/ui/data-table"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"

export default async function AnneesScolairesPage() {
  const session = await getSession()
  const user = session?.user

  const years = await prisma.academicYear.findMany({ orderBy: { startDate: 'desc' } })

  const data = years.map(y => ({
    id: y.id,
    name: y.name,
    startDate: y.startDate.toLocaleDateString('fr-FR'),
    endDate: y.endDate.toLocaleDateString('fr-FR'),
    isCurrent: y.isCurrent,
    status: y.status,
  }))

  return (
    <DashboardShell
      user={user}
      title="Années scolaires"
      description="Gérez les années scolaires du Collège Adora."
      actions={
        <Link href="/dashboard/annees-scolaires/new">
          <Button className="bg-blue-700 hover:bg-blue-800">
            <PlusCircle className="mr-2 h-4 w-4" /> Nouvelle année
          </Button>
        </Link>
      }
    >
      <DataTable columns={[]} data={data} searchKey="" searchPlaceholder="Rechercher une année..." />
    </DashboardShell>
  )
}
