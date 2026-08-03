'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, GraduationCap, Lock, Mail } from 'lucide-react'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { loginAction } from '@/app/actions/auth'

const loginSchema = z.object({
  email: z.string().email('Veuillez saisir une adresse e-mail valide.'),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères.'),
})

export function LoginView() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const result = loginSchema.safeParse(form)

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? 'Veuillez vérifier les informations saisies.')
      return
    }

    setLoading(true)
    const loginResult = await loginAction(form.email, form.password)
    setLoading(false)

    if (loginResult.success) {
      setError('')
      router.push('/dashboard')
      return
    }

    setError(loginResult.error || 'Identifiants invalides')
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(16,38,65,0.18),_transparent_60%)] px-4 py-10">
      <Card className="w-full max-w-md border-0 shadow-2xl">
        <CardHeader className="space-y-4 text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <GraduationCap className="size-7" />
          </div>
          <div>
            <CardTitle className="font-serif text-2xl">Collège Adora</CardTitle>
            <CardDescription>Connexion à la plateforme de gestion des pièces scolaires</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="email">Adresse e-mail</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="email" onChange={(event) => setForm((value) => ({ ...value, email: event.target.value }))} placeholder="jean@adora.edu" value={form.email} className="pl-9" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="password">Mot de passe</label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="password" onChange={(event) => setForm((value) => ({ ...value, password: event.target.value }))} placeholder="Mot de passe" type={showPassword ? 'text' : 'password'} value={form.password} className="pl-9 pr-10" />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" onClick={() => setShowPassword((value) => !value)} type="button" aria-label="Afficher le mot de passe">
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>
            {error ? <p className="rounded-lg border border-destructive/20 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p> : null}
            <Button className="w-full" disabled={loading} type="submit">{loading ? 'Connexion...' : 'Se connecter'}</Button>
          </form>
          <div className="mt-4 rounded-lg border bg-muted/40 p-3 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Comptes de démonstration</p>
            <p>Admin : jean@adora.edu / Admin123!</p>
            <p>Professeur : marie@adora.edu / User123!</p>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
