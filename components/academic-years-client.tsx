"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trash2, Edit, Search } from "lucide-react"
import { toast } from "sonner"

interface AcademicYear {
  id: string
  name: string
  startDate: string
  endDate: string
  isCurrent: boolean
  status: string
}

export function AcademicYearsClient() {
  const [years, setYears] = useState<AcademicYear[]>([])
  const [filteredYears, setFilteredYears] = useState<AcademicYear[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    fetchYears()
  }, [])

  useEffect(() => {
    if (searchTerm) {
      const filtered = years.filter(y =>
        y.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredYears(filtered)
    } else {
      setFilteredYears(years)
    }
  }, [searchTerm, years])

  const fetchYears = async () => {
    try {
      const res = await fetch('/api/academic-years')
      if (!res.ok) throw new Error('Erreur lors du chargement')
      const data = await res.json()
      setYears(data)
      setFilteredYears(data)
    } catch (error) {
      toast.error('Erreur lors du chargement des années scolaires')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette année scolaire ?')) return
    
    try {
      const res = await fetch(`/api/academic-years?id=${id}`, { method: 'DELETE' })
      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || 'Erreur lors de la suppression')
      }
      toast.success('Année scolaire supprimée avec succès')
      fetchYears()
    } catch (error: any) {
      toast.error(error.message || 'Erreur lors de la suppression')
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR')
  }

  if (isLoading) {
    return <div className="text-center py-12">Chargement...</div>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Search className="h-4 w-4 text-gray-500" />
        <Input
          placeholder="Rechercher une année scolaire..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
      </div>

      {filteredYears.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12 text-gray-500">
            {searchTerm ? 'Aucun résultat trouvé' : 'Aucune année scolaire trouvée'}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {filteredYears.map((year) => (
            <Card key={year.id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="font-semibold">{year.name}</span>
                      {year.isCurrent && (
                        <Badge className="bg-green-100 text-green-800">Courante</Badge>
                      )}
                      <Badge variant="outline">{year.status === 'ACTIVE' ? 'Active' : year.status}</Badge>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      {formatDate(year.startDate)} — {formatDate(year.endDate)}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="destructive"
                      onClick={() => handleDelete(year.id)}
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
