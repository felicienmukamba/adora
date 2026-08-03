import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { DashboardShell } from "@/components/dashboard-shell"
import { DataTable } from "@/components/ui/data-table"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"

export default async function DocumentsPage() {
  const session = await getSession()
  const user = session?.user

  const docs = await prisma.schoolDocument.findMany({
    include: {
      student: true,
      documentType: true,
      uploadedBy: { select: { firstName: true, lastName: true } },
    },
    orderBy: { createdAt: 'desc' }
  })

  const data = docs.map(d => ({
    id: d.id,
    title: d.title,
    typeName: d.documentType.name,
    studentName: `${d.student.lastName} ${d.student.firstName}`,
    archiveStatus: d.archiveStatus,
    createdAt: d.createdAt.toLocaleDateString('fr-FR'),
    uploaderName: `${d.uploadedBy.firstName} ${d.uploadedBy.lastName}`,
  }))

  return (
    <DashboardShell
      user={user}
      title="Centre d'archives"
      description="Consultez et gérez les pièces scolaires numérisées."
      actions={
        <Link href="/dashboard/documents/new">
          <Button className="bg-blue-700 hover:bg-blue-800">
            <PlusCircle className="mr-2 h-4 w-4" /> Ajouter une pièce
          </Button>
        </Link>
      }
    >
      <DataTable
        columns={[]}
        data={data}
        searchKey=""
        searchPlaceholder="Rechercher par élève..."
      />
    </DashboardShell>
  )
}
