import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ProfileForm } from "@/components/profile-form"
import { redirect } from "next/navigation"

export default async function ProfilPage() {
  const session = await getSession()
  const user = session?.user

  if (!user || !user.id) {
    redirect("/login")
  }

  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
    include: { role: true }
  })

  if (!dbUser) {
    redirect("/login")
  }

  const roleLabels: Record<string, string> = {
    SUPER_ADMIN: "Super Administrateur",
    ADMIN: "Secrétaire",
    DIRECTOR: "Directeur",
    TEACHER: "Enseignant",
    ARCHIVE_AGENT: "Agent des archives",
  }

  return (
    <DashboardShell user={user} title="Mon profil" description="Informations de votre compte.">
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Informations personnelles</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Nom complet</p>
                <p className="font-medium">{dbUser.firstName} {dbUser.lastName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Identifiant</p>
                <p className="font-medium">{dbUser.username}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">{dbUser.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Téléphone</p>
                <p className="font-medium">{dbUser.phone || 'Non renseigné'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Rôle</p>
                <p className="font-medium">{roleLabels[dbUser.role.name] || dbUser.role.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Dernière connexion</p>
                <p className="font-medium">{dbUser.lastLoginAt?.toLocaleString('fr-FR') || 'Première connexion'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Compte créé le</p>
                <p className="font-medium">{dbUser.createdAt.toLocaleDateString('fr-FR')}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Statut</p>
                <p className="font-medium">{dbUser.isActive ? '✅ Actif' : '❌ Désactivé'}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <ProfileForm user={dbUser} />
      </div>
    </DashboardShell>
  )
}
