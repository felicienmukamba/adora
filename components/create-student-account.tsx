"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Key, CheckCircle, AlertCircle } from "lucide-react"
import { toast } from "sonner"

interface CreateStudentAccountProps {
  studentId: string
  hasAccount: boolean
  accountActive: boolean
  username?: string
}

export function CreateStudentAccount({ studentId, hasAccount, accountActive, username }: CreateStudentAccountProps) {
  const [isCreating, setIsCreating] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    username: username || '',
    password: '',
    confirmPassword: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.username || !formData.password) {
      toast.error("Tous les champs sont requis")
      return
    }

    if (formData.username.length < 3) {
      toast.error("Le nom d'utilisateur doit contenir au moins 3 caractères")
      return
    }

    if (formData.password.length < 6) {
      toast.error("Le mot de passe doit contenir au moins 6 caractères")
      return
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Les mots de passe ne correspondent pas")
      return
    }

    setIsCreating(true)

    try {
      const res = await fetch(`/api/students/${studentId}/account`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password
        })
      })

      const data = await res.json()

      if (!res.ok) {
        toast.error(data.error || 'Erreur lors de la création du compte')
        return
      }

      toast.success('Compte élève créé avec succès')
      setIsEditing(false)
      
      // Reset form
      setFormData({
        username: formData.username,
        password: '',
        confirmPassword: ''
      })
      
      // Reload page to show updated data
      setTimeout(() => {
        window.location.reload()
      }, 1500)
    } catch (err: any) {
      toast.error(err.message || 'Erreur lors de la création du compte')
    } finally {
      setIsCreating(false)
    }
  }

  if (hasAccount && !isEditing) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-600">
            <CheckCircle className="h-5 w-5" />
            Compte élève actif
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div>
              <Label>Nom d'utilisateur</Label>
              <p className="text-sm font-medium">{username}</p>
            </div>
            <div>
              <Label>Statut</Label>
              <p className="text-sm">
                {accountActive ? (
                  <span className="text-green-600">Actif</span>
                ) : (
                  <span className="text-red-600">Désactivé</span>
                )}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditing(true)}
              className="w-full"
            >
              <Key className="mr-2 h-4 w-4" />
              Modifier le compte
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Key className="h-5 w-5" />
          {hasAccount ? 'Modifier le compte élève' : 'Créer un compte élève'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="username">Nom d'utilisateur *</Label>
            <Input
              id="username"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              placeholder="ex: jean.dupont2025"
              required
              minLength={3}
            />
            <p className="text-xs text-gray-500 mt-1">Minimum 3 caractères</p>
          </div>

          <div>
            <Label htmlFor="password">Mot de passe *</Label>
            <Input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="Au moins 6 caractères"
              required
              minLength={6}
            />
            <p className="text-xs text-gray-500 mt-1">Minimum 6 caractères</p>
          </div>

          <div>
            <Label htmlFor="confirmPassword">Confirmer le mot de passe *</Label>
            <Input
              id="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              placeholder="Répéter le mot de passe"
              required
            />
          </div>

          <div className="flex gap-2">
            <Button type="submit" disabled={isCreating} className="flex-1">
              {isCreating ? 'Création...' : hasAccount ? 'Modifier' : 'Créer le compte'}
            </Button>
            {hasAccount && (
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsEditing(false)}
                disabled={isCreating}
              >
                Annuler
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
