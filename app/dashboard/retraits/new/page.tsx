"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function NewRetraitPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [students, setStudents] = useState<any[]>([])

  useEffect(() => {
    fetch('/api/students').then(r => r.json()).then(d => Array.isArray(d) && setStudents(d))
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true); setError(null)
    const fd = new FormData(e.currentTarget)
    try {
      const res = await fetch('/api/withdrawals', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: fd.get('studentId'),
          requesterName: fd.get('requesterName'),
          requesterType: fd.get('requesterType'),
          requesterPhone: fd.get('requesterPhone'),
          reason: fd.get('reason'),
          expectedReturnDate: fd.get('expectedReturnDate') || undefined,
          conditionOnWithdrawal: fd.get('conditionOnWithdrawal'),
        })
      })
      if (!res.ok) { const r = await res.json(); throw new Error(r.error) }
      router.push('/dashboard/retraits'); router.refresh()
    } catch (err: any) { setError(err.message) }
    finally { setIsLoading(false) }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-center space-x-2">
        <Link href="/dashboard/retraits" className="text-gray-500 hover:text-gray-700"><ChevronLeft className="h-5 w-5" /></Link>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Nouveau retrait de dossier</h2>
          <p className="text-sm text-gray-500">Enregistrez le retrait d'un dossier scolaire.</p>
        </div>
      </div>
      {error && <div className="p-3 bg-red-50 text-red-600 rounded-md text-sm">{error}</div>}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Élève concerné *</label>
          <select name="studentId" required className="w-full rounded-md border border-gray-300 p-2 bg-white">
            <option value="">-- Sélectionner --</option>
            {students.map(s => <option key={s.id} value={s.id}>{s.registrationNumber} — {s.lastName} {s.firstName}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom du demandeur *</label>
            <input name="requesterName" required className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Qualité du demandeur *</label>
            <select name="requesterType" required className="w-full rounded-md border border-gray-300 p-2 bg-white">
              <option value="PARENT">Parent</option>
              <option value="GUARDIAN">Tuteur</option>
              <option value="STUDENT">Élève</option>
              <option value="OTHER">Autre</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone du demandeur</label>
          <input name="requesterPhone" className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Motif du retrait *</label>
          <textarea name="reason" required rows={2} className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date de retour attendue</label>
          <input type="date" name="expectedReturnDate" className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">État du dossier au retrait</label>
          <select name="conditionOnWithdrawal" className="w-full rounded-md border border-gray-300 p-2 bg-white">
            <option value="GOOD">Bon état</option>
            <option value="DAMAGED">Endommagé</option>
            <option value="INCOMPLETE">Incomplet</option>
          </select>
        </div>
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button type="button" variant="outline" onClick={() => router.back()}>Annuler</Button>
          <Button type="submit" className="bg-blue-700 hover:bg-blue-800" disabled={isLoading}>{isLoading ? "Enregistrement..." : "Enregistrer le retrait"}</Button>
        </div>
      </form>
    </div>
  )
}
