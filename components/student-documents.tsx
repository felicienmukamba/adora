"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Upload, FileText, Download, Trash2, Calendar } from "lucide-react"
import { SchoolDocument } from "@prisma/client"

interface StudentDocumentsProps {
  studentId: string
  documents: (SchoolDocument & { documentType: { name: string } })[]
}

export function StudentDocuments({ studentId, documents }: StudentDocumentsProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [uploadSuccess, setUploadSuccess] = useState(false)

  const handleUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsUploading(true)
    setUploadError(null)
    setUploadSuccess(false)

    const formData = new FormData(e.currentTarget)
    formData.append('studentId', studentId)

    try {
      const response = await fetch('/api/documents', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Erreur lors du téléchargement')
      }

      setUploadSuccess(true)
      // Refresh the page to show the new document
      window.location.reload()
    } catch (error: any) {
      setUploadError(error.message)
    } finally {
      setIsUploading(false)
    }
  }

  const documentTypes = [
    { value: 'bulletin', label: 'Bulletin scolaire' },
    { value: 'fiche_inscription', label: 'Fiche d\'inscription' },
    { value: 'cahier_retrait', label: 'Cahier de retrait de dossier' },
    { value: 'photo', label: 'Photo d\'identité' },
    { value: 'certificat', label: 'Certificat' },
    { value: 'autre', label: 'Autre document' },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-4 w-4" />
          Documents et archives
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Upload Form */}
        <form onSubmit={handleUpload} className="space-y-4 border-b pb-6">
          <h3 className="font-semibold">Télécharger un nouveau document</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="documentType">Type de document *</Label>
              <select
                name="documentTypeId"
                required
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">Sélectionner le type</option>
                {documentTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="title">Titre *</Label>
              <Input name="title" required placeholder="Titre du document" />
            </div>
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea name="description" rows={2} placeholder="Description du document" />
          </div>

          <div>
            <Label htmlFor="file">Fichier *</Label>
            <Input
              name="file"
              type="file"
              required
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              className="cursor-pointer"
            />
            <p className="text-xs text-gray-500 mt-1">
              Formats acceptés: PDF, DOC, DOCX, JPG, JPEG, PNG (max 5 Mo)
            </p>
          </div>

          {uploadError && (
            <div className="text-red-600 text-sm bg-red-50 p-2 rounded">
              {uploadError}
            </div>
          )}

          {uploadSuccess && (
            <div className="text-green-600 text-sm bg-green-50 p-2 rounded">
              Document téléchargé avec succès !
            </div>
          )}

          <Button type="submit" disabled={isUploading} className="w-full">
            <Upload className="mr-2 h-4 w-4" />
            {isUploading ? 'Téléchargement...' : 'Télécharger le document'}
          </Button>
        </form>

        {/* Documents List */}
        <div>
          <h3 className="font-semibold mb-4">Documents existants ({documents.length})</h3>
          
          {documents.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              Aucun document archivé pour cet élève
            </p>
          ) : (
            <div className="space-y-3">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-8 w-8 text-blue-600" />
                    <div>
                      <p className="font-medium">{doc.title}</p>
                      <p className="text-sm text-gray-500">
                        {doc.documentType.name} • {new Date(doc.createdAt).toLocaleDateString('fr-FR')}
                      </p>
                      {doc.description && (
                        <p className="text-xs text-gray-400 mt-1">{doc.description}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      title="Télécharger"
                      onClick={() => window.open(doc.fileUrl, '_blank')}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
