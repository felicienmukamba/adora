"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChevronLeft, Upload } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"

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

export default function NewDocumentPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [isFetching, setIsFetching] = useState(true)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [students, setStudents] = useState<any[]>([])
  const [documentTypes, setDocumentTypes] = useState<any[]>([])

  useEffect(() => {
    const fetchData = async () => {
      setIsFetching(true)
      try {
        const [studentsRes, typesRes] = await Promise.all([
          fetch('/api/students'),
          fetch('/api/document-types')
        ])

        const studentsData = await studentsRes.json()
        const typesData = await typesRes.json()

        if (Array.isArray(studentsData)) setStudents(studentsData)
        if (Array.isArray(typesData)) setDocumentTypes(typesData)
      } catch (error) {
        toast.error('Erreur lors du chargement des données')
      } finally {
        setIsFetching(false)
      }
    }

    fetchData()
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const formData = new FormData(e.currentTarget)
      
      if (!selectedFile) {
        toast.error('Veuillez sélectionner un fichier')
        setIsLoading(false)
        return
      }

      formData.append('file', selectedFile)

      const res = await fetch('/api/documents', {
        method: 'POST',
        body: formData
      })

      const responseData = await res.json()
      
      if (!res.ok) {
        toast.error(responseData.error || 'Erreur lors de l\'envoi du document')
        return
      }

      toast.success('Document ajouté avec succès')
      router.push('/dashboard/documents')
      router.refresh()
    } catch (err: any) {
      toast.error('Erreur lors de l\'envoi du document')
    } finally {
      setIsLoading(false)
    }
  }

  if (isFetching) {
    return <div className="text-center py-12">Chargement...</div>
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-center space-x-2">
        <Link href="/dashboard/documents" className="text-gray-500 hover:text-gray-700"><ChevronLeft className="h-5 w-5" /></Link>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Ajouter une pièce</h2>
          <p className="text-sm text-gray-500">Téléverser une nouvelle pièce scolaire dans les archives.</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Élève *</label>
            <select name="studentId" required className="w-full rounded-md border border-gray-300 p-2 bg-white">
              <option value="">-- Sélectionner un élève --</option>
              {students.map(s => <option key={s.id} value={s.id}>{s.registrationNumber} — {s.lastName} {s.firstName}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type de document *</label>
            <select name="documentTypeId" required className="w-full rounded-md border border-gray-300 p-2 bg-white">
              <option value="">-- Sélectionner un type --</option>
              {documentTypes.map((t: any) => <option key={t.id} value={t.code}>{t.name}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Titre *</label>
          <Input name="title" required placeholder="Ex: Acte de naissance" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <Textarea name="description" rows={2} placeholder="Description optionnelle..." />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Fichier *</label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
            <input
              type="file"
              onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
              required
              accept=".pdf,.jpg,.jpeg,.png"
              className="hidden"
              id="file-upload"
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <Upload className="mx-auto h-12 w-12 text-gray-400" />
              <p className="mt-2 text-sm text-gray-600">
                {selectedFile ? selectedFile.name : "Cliquez pour sélectionner un fichier"}
              </p>
              <p className="text-xs text-gray-500">PDF, JPG, PNG (max 5MB)</p>
            </label>
          </div>
        </div>
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button type="button" variant="outline" onClick={() => router.back()}>Annuler</Button>
          <Button type="submit" className="bg-blue-700 hover:bg-blue-800" disabled={isLoading}>{isLoading ? "Téléversement..." : "Ajouter le document"}</Button>
        </div>
      </form>
    </div>
  )
}
