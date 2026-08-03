"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function NewInscriptionPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [students, setStudents] = useState<any[]>([])
  const [classes, setClasses] = useState<any[]>([])
  const [years, setYears] = useState<any[]>([])

  useEffect(() => {
    fetch('/api/students')
      .then(r => r.json())
      .then(d => {
        console.log("Students data:", d)
        if (Array.isArray(d)) setStudents(d)
      })
      .catch(err => console.error("Error fetching students:", err))
    
    fetch('/api/classes')
      .then(r => r.json())
      .then(d => {
        console.log("Classes data:", d)
        if (Array.isArray(d)) setClasses(d)
      })
      .catch(err => console.error("Error fetching classes:", err))
    
    fetch('/api/academic-years')
      .then(r => r.json())
      .then(d => {
        console.log("Academic years data:", d)
        if (Array.isArray(d)) setYears(d)
      })
      .catch(err => console.error("Error fetching academic years:", err))
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true); setError(null)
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
    
    console.log("Form data being sent:", formData)
    console.log("Raw form values:", { studentId, classId, academicYearId, enrollmentType, notes })
    
    try {
      const res = await fetch('/api/enrollments', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      
      const responseData = await res.json()
      console.log("API response:", responseData)
      
      if (!res.ok) { throw new Error(responseData.error || 'Erreur inconnue') }
      router.push('/dashboard/inscriptions'); router.refresh()
    } catch (err: any) { 
      console.error("Form submission error:", err)
      setError(err.message) 
    }
    finally { setIsLoading(false) }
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
      {error && <div className="p-3 bg-red-50 text-red-600 rounded-md text-sm">{error}</div>}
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
