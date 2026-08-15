"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trash2, Download, Search, FileText } from "lucide-react"
import { toast } from "sonner"

interface Document {
  id: string
  title: string
  fileName: string
  fileUrl: string
  mimeType: string
  fileSize: number
  archiveStatus: string
  createdAt: string
  student: { id: string; firstName: string; lastName: string; registrationNumber: string }
  documentType: { id: string; name: string; code: string }
  uploadedBy: { firstName: string; lastName: string }
}

export function DocumentsClient() {
  const [documents, setDocuments] = useState<Document[]>([])
  const [filteredDocuments, setFilteredDocuments] = useState<Document[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    fetchDocuments()
  }, [])

  useEffect(() => {
    if (searchTerm) {
      const filtered = documents.filter(d =>
        d.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.student.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.documentType.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredDocuments(filtered)
    } else {
      setFilteredDocuments(documents)
    }
  }, [searchTerm, documents])

  const fetchDocuments = async () => {
    try {
      const res = await fetch('/api/documents')
      if (!res.ok) throw new Error('Erreur lors du chargement')
      const data = await res.json()
      setDocuments(data)
      setFilteredDocuments(data)
    } catch (error) {
      toast.error('Erreur lors du chargement des documents')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce document ?')) return
    
    try {
      const res = await fetch(`/api/documents?id=${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Erreur lors de la suppression')
      toast.success('Document supprimé avec succès')
      fetchDocuments()
    } catch (error) {
      toast.error('Erreur lors de la suppression')
    }
  }

  const handleDownload = async (document: Document) => {
    try {
      const res = await fetch(document.fileUrl)
      if (!res.ok) throw new Error('Erreur lors du téléchargement')
      
      const blob = await res.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = document.fileName
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      toast.error('Erreur lors du téléchargement')
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  }

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      ACTIVE: "bg-green-100 text-green-800",
      ARCHIVED: "bg-gray-100 text-gray-800",
      PENDING: "bg-yellow-100 text-yellow-800",
    }
    return (
      <Badge className={colors[status] || "bg-gray-100 text-gray-800"}>
        {status === 'ACTIVE' ? 'Actif' : status === 'ARCHIVED' ? 'Archivé' : status}
      </Badge>
    )
  }

  if (isLoading) {
    return <div className="text-center py-12">Chargement...</div>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Search className="h-4 w-4 text-gray-500" />
        <Input
          placeholder="Rechercher par titre, élève, type..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
      </div>

      {filteredDocuments.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12 text-gray-500">
            {searchTerm ? 'Aucun résultat trouvé' : 'Aucun document trouvé'}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredDocuments.map((doc) => (
            <Card key={doc.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <span className="text-sm font-medium text-gray-600">{doc.documentType.name}</span>
                  </div>
                  {getStatusBadge(doc.archiveStatus)}
                </div>
                
                <h3 className="font-semibold mb-2 line-clamp-2">{doc.title}</h3>
                
                <div className="text-sm text-gray-600 space-y-1 mb-3">
                  <p>Élève: {doc.student.lastName} {doc.student.firstName}</p>
                  <p className="text-xs">{doc.student.registrationNumber}</p>
                  <p className="text-xs">{formatFileSize(doc.fileSize)}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(doc.createdAt).toLocaleDateString('fr-FR')}
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleDownload(doc)}
                  >
                    <Download className="h-4 w-4 mr-1" />
                    Télécharger
                  </Button>
                  <Button 
                    size="sm" 
                    variant="destructive"
                    onClick={() => handleDelete(doc.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
