"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function NewAcademicYearPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true); setError(null)
    const fd = new FormData(e.currentTarget)
    const data = {
      name: fd.get('name'),
      startDate: fd.get('startDate'),
      endDate: fd.get('endDate'),
      isCurrent: fd.get('isCurrent') === 'on',
    }
    try {
      const res = await fetch('/api/academic-years', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
      })
      if (!res.ok) { const r = await res.json(); throw new Error(r.error) }
      router.push('/dashboard/annees-scolaires'); router.refresh()
    } catch (err: any) { setError(err.message) }
    finally { setIsLoading(false) }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-center space-x-2">
        <Link href="/dashboard/annees-scolaires" className="text-gray-500 hover:text-gray-700"><ChevronLeft className="h-5 w-5" /></Link>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Nouvelle année scolaire</h2>
          <p className="text-sm text-gray-500">Créez une nouvelle année scolaire.</p>
        </div>
      </div>
      {error && <div className="p-3 bg-red-50 text-red-600 rounded-md text-sm">{error}</div>}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nom (ex: 2025-2026) *</label>
          <input name="name" required className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date de début *</label>
            <input type="date" name="startDate" required className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date de fin *</label>
            <input type="date" name="endDate" required className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <input type="checkbox" name="isCurrent" id="isCurrent" className="rounded" />
          <label htmlFor="isCurrent" className="text-sm text-gray-700">Définir comme année courante</label>
        </div>
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button type="button" variant="outline" onClick={() => router.back()}>Annuler</Button>
          <Button type="submit" className="bg-blue-700 hover:bg-blue-800" disabled={isLoading}>
            {isLoading ? "Création..." : "Créer l'année scolaire"}
          </Button>
        </div>
      </form>
    </div>
  )
}
