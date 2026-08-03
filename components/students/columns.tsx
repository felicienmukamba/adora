"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Eye, Edit, Trash } from "lucide-react"
import Link from "next/link"

export type StudentDto = {
  id: string
  registrationNumber: string
  firstName: string
  lastName: string
  gender: string
  status: string
}

export const columns: ColumnDef<StudentDto>[] = [
  {
    accessorKey: "registrationNumber",
    header: "Matricule",
  },
  {
    accessorKey: "lastName",
    header: "Nom",
  },
  {
    accessorKey: "firstName",
    header: "Prénom",
  },
  {
    accessorKey: "gender",
    header: "Sexe",
  },
  {
    accessorKey: "status",
    header: "Statut",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      return (
        <Badge variant={status === "ACTIVE" ? "default" : "secondary"}>
          {status === "ACTIVE" ? "Actif" : "Inactif"}
        </Badge>
      )
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const student = row.original
      return (
        <div className="flex gap-2 justify-end">
          <Link href={`/dashboard/students/${student.id}`}>
            <Button variant="ghost" size="icon" title="Voir le profil">
              <Eye className="h-4 w-4" />
            </Button>
          </Link>
          <Link href={`/dashboard/students/${student.id}/edit`}>
            <Button variant="ghost" size="icon" title="Modifier">
              <Edit className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      )
    },
  },
]
