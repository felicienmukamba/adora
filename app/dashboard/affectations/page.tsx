import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { DashboardShell } from "@/components/dashboard-shell"
import { DataTable } from "@/components/ui/data-table"
import { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"

type CSRow = {
  id: string; className: string; subjectName: string;
  teacherName: string; coefficient: number; maximumScore: number
}

const columns: ColumnDef<CSRow>[] = [
  { accessorKey: "className", header: "Classe" },
  { accessorKey: "subjectName", header: "Cours" },
  { accessorKey: "teacherName", header: "Enseignant" },
  { accessorKey: "coefficient", header: "Coefficient" },
  { accessorKey: "maximumScore", header: "Max" },
]

export default async function AffectationsPage() {
  const session = await getServerSession(authOptions)
  const user = session?.user

  const classSubjects = await prisma.classSubject.findMany({
    include: {
      schoolClass: true,
      subject: true,
      teacher: { select: { firstName: true, lastName: true } },
    },
    orderBy: { createdAt: 'desc' }
  })

  const data: CSRow[] = classSubjects.map(cs => ({
    id: cs.id,
    className: cs.schoolClass.name,
    subjectName: cs.subject.name,
    teacherName: cs.teacher ? `${cs.teacher.firstName} ${cs.teacher.lastName}` : 'Non assigné',
    coefficient: cs.coefficient,
    maximumScore: cs.maximumScore,
  }))

  return (
    <DashboardShell user={user} title="Affectation des enseignants" description="Attribuez les cours aux classes et enseignants."
      actions={<Link href="/dashboard/affectations/new"><Button className="bg-blue-700 hover:bg-blue-800"><PlusCircle className="mr-2 h-4 w-4" /> Nouvelle affectation</Button></Link>}
    >
      <DataTable columns={columns} data={data} searchKey="subjectName" searchPlaceholder="Rechercher un cours..." />
    </DashboardShell>
  )
}
