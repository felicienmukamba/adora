"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"

export default function NewInscriptionPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [isFetching, setIsFetching] = useState(true)
  const [students, setStudents] = useState<any[]>([])
  const [classes, setClasses] = useState<any[]>([])
  const [years, setYears] = useState<any[]>([])

  useEffect(() => {
    const fetchData = async () => {
      setIsFetching(true)
      try {
        const [studentsRes, classesRes, yearsRes] = await Promise.all([
          fetch('/api/students'),
          fetch('/api/classes'),
          fetch('/api/academic-years')
        ])

        const studentsData = await studentsRes.json()
        const classesData = await classesRes.json()
        const yearsData = await yearsRes.json()

        if (Array.isArray(studentsData)) setStudents(studentsData)
        if (Array.isArray(classesData)) setClasses(classesData)
        if (Array.isArray(yearsData)) setYears(yearsData)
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

    const fd = new FormData(e.currentTarget)
    
    const studentId = fd.get('studentId')
    const classId = fd.get('classId')
    const academicYearId = fd.get('academicYearId')
    const enrollmentType = fd.get('enrollmentType')
    const notes = fd.get('notes')
    
    const formData = {
      studentId: studentId && studentId !== '' ? studentId : undefined,
      classId: classId && classId !== '' ? classId : undefined,
      academicYearId: academicYearId && academicYearId !== '' ? academicYearId : undefined,
      enrollmentType: enrollmentType || 'NEW',
      notes: notes || undefined,
    }
    
    try {
      const res = await fetch('/api/enrollments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      
      const responseData = await res.json()
      
      if (!res.ok) {
        toast.error(responseData.error || 'Erreur lors de l\'inscription')
        return
      }

      toast.success('Inscription créée avec succès')
      router.push('/dashboard/inscriptions')
      router.refresh()
    } catch (err: any) {
      toast.error('Erreur lors de l\'inscription')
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
        <Link href="/dashboard/inscriptions" className="text-gray-500 hover:text-gray-700"><ChevronLeft className="h-5 w-5" /></Link>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Nouvelle inscription</h2>
          <p className="text-sm text-gray-500">Inscrire ou réinscrire un élève dans une classe.</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Élève *</label>
          <select name="studentId" required className="w-full rounded-md border border-gray-300 p-2 bg-white">
            <option value="">-- Sélectionner un élève --</option>
            {students.map(s => <option key={s.id} value={s.id}>{s.registrationNumber} — {s.lastName} {s.firstName}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Classe *</label>
            <select name="classId" required className="w-full rounded-md border border-gray-300 p-2 bg-white">
              <option value="">-- Sélectionner --</option>
              {classes.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Année scolaire *</label>
            <select name="academicYearId" required className="w-full rounded-md border border-gray-300 p-2 bg-white">
              <option value="">-- Sélectionner --</option>
              {years.map(y => <option key={y.id} value={y.id}>{y.name} {y.isCurrent ? '(Courante)' : ''}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Type d'inscription</label>
          <select name="enrollmentType" className="w-full rounded-md border border-gray-300 p-2 bg-white">
            <option value="NEW">Nouvelle inscription</option>
            <option value="RE_ENROLLMENT">Réinscription</option>
            <option value="TRANSFER">Transfert</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Observations</label>
          <textarea name="notes" rows={2} className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button type="button" variant="outline" onClick={() => router.back()}>Annuler</Button>
          <Button type="submit" className="bg-blue-700 hover:bg-blue-800" disabled={isLoading}>{isLoading ? "Inscription..." : "Inscrire l'élève"}</Button>
        </div>
      </form>
    </div>
  )
}
