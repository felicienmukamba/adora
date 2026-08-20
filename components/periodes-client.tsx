"use client"

import { useState, useEffect } from "react"
import { DataTable } from "@/components/ui/data-table"
import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { toast } from "sonner"

type PeriodRow = {
  id: string; name: string; code: string; academicYear: string;
  startDate: string; endDate: string; isOpen: boolean
}

export function PeriodesClient() {
  const [data, setData] = useState<PeriodRow[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchPeriods()
  }, [])

  const fetchPeriods = async () => {
    try {
      const res = await fetch('/api/evaluation-periods')
      if (!res.ok) throw new Error('Erreur lors du chargement')
      const periods = await res.json()
      
      const formattedData: PeriodRow[] = periods.map((p: any) => ({
        id: p.id,
        name: p.name,
        code: p.code,
        academicYear: p.academicYear?.name || '—',
        startDate: new Date(p.startDate).toLocaleDateString('fr-FR'),
        endDate: new Date(p.endDate).toLocaleDateString('fr-FR'),
        isOpen: p.isOpen,
      }))
      
      setData(formattedData)
    } catch (error) {
      toast.error('Erreur lors du chargement des périodes')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette période ?')) return
    
    try {
      const res = await fetch(`/api/evaluation-periods?id=${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Erreur lors de la suppression')
      toast.success('Période supprimée avec succès')
      fetchPeriods()
    } catch (error) {
      toast.error('Erreur lors de la suppression')
    }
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
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const period = row.original
        return (
          <Button
            variant="destructive"
            size="sm"
            onClick={() => handleDelete(period.id)}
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
      searchPlaceholder="Rechercher une période..." 
    />
  )
}
