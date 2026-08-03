"use client"

import { useState } from "react"
import { getSession } from "@/lib/auth"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { ArrowLeft, Upload } from "lucide-react"
import prisma from "@/lib/prisma"

const Label = ({ children, htmlFor, className = "" }: { children: React.ReactNode, htmlFor?: string, className?: string }) => (
  <label htmlFor={htmlFor} className={`text-sm font-medium leading-none ${className}`}>
    {children}
  </label>
)

const Textarea = ({ className = "", ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea
    className={`flex min-h-[80px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    {...props}
  />
)

export default async function NewDocumentPage() {
  const session = await getSession()
  const user = session?.user

  const students = await prisma.student.findMany({
    orderBy: { lastName: 'asc' },
    select: { id: true, firstName: true, lastName: true, registrationNumber: true }
  })

  const documentTypes = await prisma.documentType.findMany({
    orderBy: { name: 'asc' }
  })

  return (
    <DashboardShell
      user={user}
      title="Ajouter une pièce"
      description="Téléverser une nouvelle pièce scolaire dans les archives."
      actions={
        <Link href="/dashboard/documents">
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" /> Retour aux archives
          </Button>
        </Link>
      }
    >
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <DocumentForm students={students} documentTypes={documentTypes} userId={user?.id} />
      </div>
    </DashboardShell>
  )
}

function DocumentForm({ students, documentTypes, userId }: { students: any[], documentTypes: any[], userId?: string }) {
  const [isLoading, setIsLoading] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const formData = new FormData(e.currentTarget)
      
      // Upload file first
      if (selectedFile) {
        const uploadFormData = new FormData()
        uploadFormData.append('file', selectedFile)
        
        const uploadResponse = await fetch('/api/upload', {
          method: 'POST',
          body: uploadFormData
        })
        
        if (!uploadResponse.ok) {
          throw new Error('Erreur lors du téléversement du fichier')
        }
        
        const uploadData = await uploadResponse.json()
        
        // Now create document record
        const documentData = {
          studentId: formData.get('studentId'),
          documentTypeId: formData.get('documentTypeId'),
          title: formData.get('title'),
          description: formData.get('description'),
          fileName: uploadData.filename,
          fileUrl: uploadData.fileUrl,
          mimeType: uploadData.type,
          fileSize: uploadData.size,
          uploadedById: userId
        }
        
        const response = await fetch('/api/documents', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(documentData)
        })
        
        if (!response.ok) {
          throw new Error('Erreur lors de la création du document')
        }
        
        window.location.href = '/dashboard/documents'
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-3 text-sm font-medium text-red-600 bg-red-100 rounded-md">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="studentId">Élève *</Label>
          <select
            id="studentId"
            name="studentId"
            required
            className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Sélectionner un élève</option>
            {students.map((student) => (
              <option key={student.id} value={student.id}>
                {student.registrationNumber} - {student.lastName} {student.firstName}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="documentTypeId">Type de document *</Label>
          <select
            id="documentTypeId"
            name="documentTypeId"
            required
            className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Sélectionner un type</option>
            {documentTypes.map((type) => (
              <option key={type.id} value={type.id}>
                {type.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="title">Titre du document *</Label>
        <Input id="title" name="title" required placeholder="Ex: Acte de naissance - Jean Dupont" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" rows={3} placeholder="Description optionnelle du document..." />
      </div>

      <div className="space-y-2">
        <Label htmlFor="file">Fichier *</Label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
          <input
            id="file"
            type="file"
            onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
            required
            className="hidden"
          />
          <label htmlFor="file" className="cursor-pointer">
            <Upload className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-2 text-sm text-gray-600">
              {selectedFile ? selectedFile.name : "Cliquez pour sélectionner un fichier"}
            </p>
            <p className="text-xs text-gray-500">PDF, JPG, PNG (max 10MB)</p>
          </label>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Link href="/dashboard/documents">
          <Button type="button" variant="outline">Annuler</Button>
        </Link>
        <Button type="submit" disabled={isLoading} className="bg-blue-700 hover:bg-blue-800">
          {isLoading ? "Téléversement..." : "Ajouter le document"}
        </Button>
      </div>
    </form>
  )
}
