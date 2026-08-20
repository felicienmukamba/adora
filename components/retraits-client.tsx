"use client"

import { useState, useEffect } from "react"
import { DataTable } from "@/components/ui/data-table"
import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, XCircle, Clock } from "lucide-react"
import { toast } from "sonner"

type WithdrawalRow = {
  id: string
  studentName: string
  requesterName: string
  requesterType: string
  reason: string
  withdrawalDate: string
  expectedReturnDate: string
  status: string
}

const statusLabels: Record<string, string> = {
  WITHDRAWN: "Sorti",
  RETURNED: "Retourné",
  OVERDUE: "En retard",
}

const statusColors: Record<string, string> = {
  WITHDRAWN: "bg-yellow-100 text-yellow-800",
  RETURNED: "bg-green-100 text-green-800",
  OVERDUE: "bg-red-100 text-red-800",
}

export function RetraitsClient() {
  const [data, setData] = useState<WithdrawalRow[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchWithdrawals()
  }, [])

  const fetchWithdrawals = async () => {
    try {
      const res = await fetch('/api/withdrawals')
      if (!res.ok) throw new Error('Erreur lors du chargement')
      const withdrawals = await res.json()
      
      const formattedData: WithdrawalRow[] = withdrawals.map((w: any) => ({
        id: w.id,
        studentName: `${w.student?.lastName} ${w.student?.firstName}`,
        requesterName: w.requesterName,
        requesterType: w.requesterType,
        reason: w.reason,
        withdrawalDate: new Date(w.withdrawalDate).toLocaleDateString('fr-FR'),
        expectedReturnDate: w.expectedReturnDate ? new Date(w.expectedReturnDate).toLocaleDateString('fr-FR') : '-',
        status: w.status,
      }))
      
      setData(formattedData)
    } catch (error) {
      toast.error('Erreur lors du chargement des retraits')
    } finally {
      setIsLoading(false)
    }
  }

  const handleReturn = async (id: string) => {
    if (!confirm('Confirmer le retour de ce dossier ?')) return
    
    try {
      const res = await fetch(`/api/withdrawals?id=${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'RETURNED', actualReturnDate: new Date() })
      })
      if (!res.ok) throw new Error('Erreur lors de la mise à jour')
      toast.success('Dossier marqué comme retourné')
      fetchWithdrawals()
    } catch (error) {
      toast.error('Erreur lors de la mise à jour')
    }
  }

  const columns: ColumnDef<WithdrawalRow>[] = [
    { accessorKey: "studentName", header: "Élève" },
    { accessorKey: "requesterName", header: "Demandeur" },
    { accessorKey: "requesterType", header: "Type" },
    { accessorKey: "reason", header: "Motif" },
    { accessorKey: "withdrawalDate", header: "Date retrait" },
    { accessorKey: "expectedReturnDate", header: "Retour prévu" },
    {
      accessorKey: "status",
      header: "État",
      cell: ({ row }) => {
        const status = row.getValue("status") as string
        return (
          <Badge className={statusColors[status] || "bg-gray-100 text-gray-800"}>
            {statusLabels[status] || status}
          </Badge>
        )
      }
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const withdrawal = row.original
        if (withdrawal.status === 'WITHDRAWN' || withdrawal.status === 'OVERDUE') {
          return (
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleReturn(withdrawal.id)}
            >
              <CheckCircle className="h-4 w-4 mr-1" />
              Retour
            </Button>
          )
        }
        return null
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
      searchKey="studentName" 
      searchPlaceholder="Rechercher par élève ou demandeur..." 
    />
  )
}
