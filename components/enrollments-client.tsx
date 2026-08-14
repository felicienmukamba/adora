"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trash2, Edit, Search } from "lucide-react"
import { toast } from "sonner"

interface Enrollment {
  id: string
  enrollmentNumber: string
  student: { id: string; firstName: string; lastName: string; registrationNumber: string }
  schoolClass: { id: string; name: string }
  academicYear: { id: string; name: string }
  enrollmentType: string
  status: string
  enrollmentDate: string
}

export function EnrollmentsClient() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([])
  const [filteredEnrollments, setFilteredEnrollments] = useState<Enrollment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    fetchEnrollments()
  }, [])

  useEffect(() => {
    if (searchTerm) {
      const filtered = enrollments.filter(e =>
        e.student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.student.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.enrollmentNumber.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredEnrollments(filtered)
    } else {
      setFilteredEnrollments(enrollments)
    }
  }, [searchTerm, enrollments])

  const fetchEnrollments = async () => {
    try {
      const res = await fetch('/api/enrollments')
      if (!res.ok) throw new Error('Erreur lors du chargement')
      const data = await res.json()
      setEnrollments(data)
      setFilteredEnrollments(data)
    } catch (error) {
      toast.error('Erreur lors du chargement des inscriptions')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette inscription ?')) return
    
    try {
      const res = await fetch(`/api/enrollments?id=${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Erreur lors de la suppression')
      toast.success('Inscription supprimée avec succès')
      fetchEnrollments()
    } catch (error) {
      toast.error('Erreur lors de la suppression')
    }
  }

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      ACTIVE: "bg-green-100 text-green-800",
      WITHDRAWN: "bg-red-100 text-red-800",
      COMPLETED: "bg-blue-100 text-blue-800",
    }
    return (
      <Badge className={colors[status] || "bg-gray-100 text-gray-800"}>
        {status === 'ACTIVE' ? 'Actif' : status === 'WITHDRAWN' ? 'Retiré' : 'Terminé'}
      </Badge>
    )
  }

  const getTypeBadge = (type: string) => {
    const labels: Record<string, string> = {
      NEW: "Nouvelle",
      RE_ENROLLMENT: "Réinscription",
      TRANSFER: "Transfert",
    }
    return <Badge variant="outline">{labels[type] || type}</Badge>
  }

  if (isLoading) {
    return <div className="text-center py-12">Chargement...</div>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Search className="h-4 w-4 text-gray-500" />
        <Input
          placeholder="Rechercher par nom, matricule ou numéro d'inscription..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
      </div>

      {filteredEnrollments.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12 text-gray-500">
            {searchTerm ? 'Aucun résultat trouvé' : 'Aucune inscription trouvée'}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {filteredEnrollments.map((enrollment) => (
            <Card key={enrollment.id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="font-semibold">{enrollment.student.lastName} {enrollment.student.firstName}</span>
                      <span className="text-sm text-gray-500">{enrollment.student.registrationNumber}</span>
                      {getStatusBadge(enrollment.status)}
                      {getTypeBadge(enrollment.enrollmentType)}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      {enrollment.schoolClass.name} • {enrollment.academicYear.name} • {enrollment.enrollmentNumber}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="destructive"
                      onClick={() => handleDelete(enrollment.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
