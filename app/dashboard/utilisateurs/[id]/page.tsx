"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function EditUserPage() {
  const router = useRouter()
  const params = useParams()
  const id = params.id as string
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [roles, setRoles] = useState<any[]>([])
  const [userData, setUserData] = useState<any>(null)

  useEffect(() => {
    Promise.all([
      fetch('/api/roles').then(r => r.json()).then(d => Array.isArray(d) && setRoles(d)),
      fetch(`/api/users?id=${id}`).then(r => r.json()).then(d => setUserData(d))
    ]).catch(err => setError("Erreur lors du chargement des données"))
  }, [id])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true); setError(null)
    const fd = new FormData(e.currentTarget)
    try {
      const res = await fetch(`/api/users?id=${id}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: fd.get('firstName'), lastName: fd.get('lastName'),
          username: fd.get('username'), email: fd.get('email'),
          phone: fd.get('phone'), roleId: fd.get('roleId'),
          isActive: fd.get('isActive') === 'true',
        })
      })
      if (!res.ok) { const r = await res.json(); throw new Error(r.error) }
      router.push('/dashboard/utilisateurs'); router.refresh()
    } catch (err: any) { setError(err.message) }
    finally { setIsLoading(false) }
  }

  const handleDelete = async () => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) return
    setIsLoading(true)
    try {
      const res = await fetch(`/api/users?id=${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Erreur lors de la suppression')
      router.push('/dashboard/utilisateurs'); router.refresh()
    } catch (err: any) { setError(err.message) }
    finally { setIsLoading(false) }
  }

  if (!userData) return <div className="p-6">Chargement...</div>

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-center space-x-2">
        <Link href="/dashboard/utilisateurs" className="text-gray-500 hover:text-gray-700"><ChevronLeft className="h-5 w-5" /></Link>
        <div><h2 className="text-2xl font-bold text-gray-900">Modifier l'utilisateur</h2></div>
      </div>
      {error && <div className="p-3 bg-red-50 text-red-600 rounded-md text-sm">{error}</div>}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom *</label>
            <input name="lastName" defaultValue={userData.lastName} required className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Prénom *</label>
            <input name="firstName" defaultValue={userData.firstName} required className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Identifiant *</label>
            <input name="username" defaultValue={userData.username} required className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
            <input name="email" type="email" defaultValue={userData.email} required className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
            <input name="phone" defaultValue={userData.phone || ''} className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Statut</label>
            <select name="isActive" defaultValue={userData.isActive.toString()} className="w-full rounded-md border border-gray-300 p-2 bg-white">
              <option value="true">Actif</option>
              <option value="false">Désactivé</option>
            </select>
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Rôle *</label>
            <select name="roleId" defaultValue={userData.roleId} required className="w-full rounded-md border border-gray-300 p-2 bg-white">
              <option value="">-- Sélectionner un rôle --</option>
              {roles.map(r => <option key={r.id} value={r.id}>{r.description || r.name}</option>)}
            </select>
          </div>
        </div>
        <div className="flex justify-between gap-3 pt-4 border-t">
          <Button type="button" variant="destructive" onClick={handleDelete} disabled={isLoading}>Supprimer</Button>
          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={() => router.back()}>Annuler</Button>
            <Button type="submit" className="bg-blue-700 hover:bg-blue-800" disabled={isLoading}>{isLoading ? "Modification..." : "Enregistrer"}</Button>
          </div>
        </div>
      </form>
    </div>
  )
}
