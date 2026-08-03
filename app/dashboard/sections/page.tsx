import { getServerSession } from "next-auth/next"
import { authOptions, getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { DashboardShell } from "@/components/dashboard-shell"
import { DataTable } from "@/components/ui/data-table"
import { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"

type SectionRow = { id: string; name: string; code: string; description: string; classCount: number }

const columns: ColumnDef<SectionRow>[] = [
  { accessorKey: "name", header: "Section" },
  { accessorKey: "code", header: "Code" },
  { accessorKey: "description", header: "Description" },
  { accessorKey: "classCount", header: "Classes" },
]

export default async function SectionsPage() {
  const session = await getSession()
  const user = session?.user

  const sections = await prisma.schoolSection.findMany({
    include: { _count: { select: { classes: true } } },
    orderBy: { name: 'asc' }
  })

  const data: SectionRow[] = sections.map((s: { id: any; name: any; code: any; description: any; _count: { classes: any } }) => ({
    id: s.id, name: s.name, code: s.code,
    description: s.description || '', classCount: s._count.classes,
  }))

  return (
    <DashboardShell user={user} title="Sections" description="Gérez les sections de l'établissement."
      actions={<Link href="/dashboard/sections/new"><Button className="bg-blue-700 hover:bg-blue-800"><PlusCircle className="mr-2 h-4 w-4" /> Nouvelle section</Button></Link>}
    >
      <DataTable columns={columns} data={data} searchKey="name" searchPlaceholder="Rechercher une section..." />
    </DashboardShell>
  )
}
