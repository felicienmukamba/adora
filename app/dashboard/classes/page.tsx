"use client"

import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { DashboardShell } from "@/components/dashboard-shell"
import { DataTable } from "@/components/ui/data-table"
import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"

type ClassRow = {
  id: string; name: string; level: string; section: string;
  academicYear: string; capacity: number; enrolled: number
}

const columns: ColumnDef<ClassRow>[] = [
  { accessorKey: "name", header: "Classe" },
  { accessorKey: "level", header: "Niveau" },
  { accessorKey: "section", header: "Section" },
  { accessorKey: "academicYear", header: "Année" },
  { accessorKey: "capacity", header: "Capacité" },
  {
    accessorKey: "enrolled",
    header: "Inscrits",
    cell: ({ row }) => {
      const enrolled = row.getValue("enrolled") as number
      const capacity = row.original.capacity
      const pct = capacity > 0 ? Math.round((enrolled / capacity) * 100) : 0
      return (
        <div className="flex items-center gap-2">
          <span>{enrolled}/{capacity}</span>
          <Badge variant={pct >= 90 ? "destructive" : pct >= 70 ? "secondary" : "outline"}>{pct}%</Badge>
        </div>
      )
    }
  },
]

export default async function ClassesPage() {
  const session = await getSession()
  const user = session?.user

  try {
    const classes = await prisma.schoolClass.findMany({
      include: {
        section: true,
        academicYear: true,
        _count: { select: { enrollments: true } }
      },
      orderBy: { name: 'asc' }
    })

    const data: ClassRow[] = classes.map(c => ({
      id: c.id, name: c.name, level: c.level,
      section: c.section?.name || '—',
      academicYear: c.academicYear.name,
      capacity: c.capacity, enrolled: c._count.enrollments,
    }))

    return (
      <DashboardShell user={user} title="Gestion des classes" description="Gérez les classes et effectifs."
        actions={<Link href="/dashboard/classes/new"><Button className="bg-blue-700 hover:bg-blue-800"><PlusCircle className="mr-2 h-4 w-4" /> Nouvelle classe</Button></Link>}
      >
        <DataTable columns={columns} data={data} searchKey="name" searchPlaceholder="Rechercher une classe..." />
      </DashboardShell>
    )
  } catch (error) {
    console.error("Error fetching classes:", error)
    return (
      <DashboardShell user={user} title="Gestion des classes" description="Gérez les classes et effectifs.">
        <div className="text-center py-12 text-red-600">
          Erreur lors du chargement des classes. Veuillez réessayer.
        </div>
      </DashboardShell>
    )
  }
}
