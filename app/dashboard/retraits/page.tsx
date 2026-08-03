import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { DashboardShell } from "@/components/dashboard-shell"
import { DataTable } from "@/components/ui/data-table"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"

export default async function RetraitsPage() {
  const session = await getSession()
  const user = session?.user

  // RG11: Marquer automatiquement les dossiers en retard
  await prisma.fileWithdrawal.updateMany({
    where: {
      status: 'WITHDRAWN',
      expectedReturnDate: { lt: new Date() }
    },
    data: { status: 'OVERDUE' }
  })

  const withdrawals = await prisma.fileWithdrawal.findMany({
    include: {
      student: true,
      document: true,
      authorizedBy: { select: { firstName: true, lastName: true } },
    },
    orderBy: { withdrawalDate: 'desc' }
  })

  const data = withdrawals.map(w => ({
    id: w.id,
    studentName: `${w.student.lastName} ${w.student.firstName}`,
    requesterName: w.requesterName,
    requesterType: w.requesterType,
    reason: w.reason,
    withdrawalDate: w.withdrawalDate.toLocaleDateString('fr-FR'),
    expectedReturnDate: w.expectedReturnDate?.toLocaleDateString('fr-FR') || '-',
    status: w.status,
  }))

  return (
    <DashboardShell
      user={user}
      title="Cahier de retrait"
      description="Suivi des dossiers sortis, retournés et en retard."
      actions={
        <Link href="/dashboard/retraits/new">
          <Button className="bg-blue-700 hover:bg-blue-800">
            <PlusCircle className="mr-2 h-4 w-4" /> Enregistrer un retrait
          </Button>
        </Link>
      }
    >
      <DataTable
        columns={[]}
        data={data}
        searchKey=""
        searchPlaceholder="Rechercher par élève ou demandeur..."
      />
    </DashboardShell>
  )
}
