import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { DashboardShell } from "@/components/dashboard-shell"
import { DataTable } from "@/components/ui/data-table"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"

export default async function BulletinsPage() {
  const session = await getSession()
  const user = session?.user

  const reportCards = await prisma.reportCard.findMany({
    include: {
      student: true,
      enrollment: { include: { schoolClass: true } },
      period: true,
    },
    orderBy: { createdAt: 'desc' }
  })

  const data = reportCards.map((rc) => ({
    id: rc.id,
    studentName: `${rc.student.lastName} ${rc.student.firstName}`,
    className: rc.enrollment.schoolClass.name,
    period: rc.period.name,
    average: rc.average,
    percentage: rc.percentage,
    rank: rc.rank,
    status: rc.status,
  }))

  return (
    <DashboardShell
      user={user}
      title="Gestion des bulletins"
      description="Consultez, validez et publiez les bulletins scolaires."
      actions={
        <Link href="/dashboard/bulletins/generate">
          <Button className="bg-blue-700 hover:bg-blue-800">
            <PlusCircle className="mr-2 h-4 w-4" /> Générer les bulletins
          </Button>
        </Link>
      }
    >
      <DataTable
        columns={[]}
        data={data}
        searchKey=""
        searchPlaceholder="Rechercher par nom d'élève..."
      />
    </DashboardShell>
  )
}
