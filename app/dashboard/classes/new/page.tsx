"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function NewClassPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sections, setSections] = useState<any[]>([])
  const [years, setYears] = useState<any[]>([])

  useEffect(() => {
    fetch('/api/sections').then(r => r.json()).then(d => Array.isArray(d) && setSections(d))
    fetch('/api/academic-years').then(r => r.json()).then(d => Array.isArray(d) && setYears(d))
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true); setError(null)
    const fd = new FormData(e.currentTarget)
    try {
      const res = await fetch('/api/classes', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fd.get('name'), level: fd.get('level'), cycle: fd.get('cycle'),
          capacity: parseInt(fd.get('capacity') as string),
          sectionId: fd.get('sectionId') || undefined,
          academicYearId: fd.get('academicYearId'),
        })
      })
      if (!res.ok) { const r = await res.json(); throw new Error(r.error) }
      router.push('/dashboard/classes'); router.refresh()
    } catch (err: any) { setError(err.message) }
    finally { setIsLoading(false) }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-center space-x-2">
        <Link href="/dashboard/classes" className="text-gray-500 hover:text-gray-700"><ChevronLeft className="h-5 w-5" /></Link>
        <div><h2 className="text-2xl font-bold text-gray-900">Nouvelle classe</h2></div>
      </div>
      {error && <div className="p-3 bg-red-50 text-red-600 rounded-md text-sm">{error}</div>}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom de la classe *</label>
            <input name="name" required className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Niveau *</label>
            <input name="level" required className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="ex: 1, 2, 3..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cycle</label>
            <input name="cycle" className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="ex: Secondaire" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Capacité *</label>
            <input name="capacity" type="number" min="1" required className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Section</label>
            <select name="sectionId" className="w-full rounded-md border border-gray-300 p-2 bg-white">
              <option value="">-- Aucune --</option>
              {sections.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Année scolaire *</label>
            <select name="academicYearId" required className="w-full rounded-md border border-gray-300 p-2 bg-white">
              <option value="">-- Sélectionner --</option>
              {years.map(y => <option key={y.id} value={y.id}>{y.name}</option>)}
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button type="button" variant="outline" onClick={() => router.back()}>Annuler</Button>
          <Button type="submit" className="bg-blue-700 hover:bg-blue-800" disabled={isLoading}>{isLoading ? "Création..." : "Créer la classe"}</Button>
        </div>
      </form>
    </div>
  )
}
