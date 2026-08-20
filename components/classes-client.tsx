"use client"

import { useState, useEffect } from "react"
import { DataTable } from "@/components/ui/data-table"
import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { toast } from "sonner"

type ClassRow = {
  id: string; name: string; level: string; section: string;
  academicYear: string; capacity: number; enrolled: number
}

export function ClassesClient() {
  const [data, setData] = useState<ClassRow[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchClasses()
  }, [])

  const fetchClasses = async () => {
    try {
      const res = await fetch('/api/classes')
      if (!res.ok) throw new Error('Erreur lors du chargement')
      const classes = await res.json()
      
      const formattedData: ClassRow[] = classes.map((c: any) => ({
        id: c.id,
        name: c.name,
        level: c.level,
        section: c.section?.name || '—',
        academicYear: c.academicYear?.name || '—',
        capacity: c.capacity,
        enrolled: c._count?.enrollments || 0,
      }))
      
      setData(formattedData)
    } catch (error) {
      toast.error('Erreur lors du chargement des classes')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette classe ?')) return
    
    try {
      const res = await fetch(`/api/classes?id=${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Erreur lors de la suppression')
      toast.success('Classe supprimée avec succès')
      fetchClasses()
    } catch (error) {
      toast.error('Erreur lors de la suppression')
    }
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
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const classData = row.original
        return (
          <Button
            variant="destructive"
            size="sm"
            onClick={() => handleDelete(classData.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        )
      }
    },
  ]

  if (isLoading) {
    return <div className="text-center py-12">Chargement...</div>
  }

  return (
    <DataTable 
      columns={columns} 
      data={data} 
      searchKey="name" 
      searchPlaceholder="Rechercher une classe..." 
    />
  )
}
