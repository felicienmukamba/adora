import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SettingsForm } from "@/components/settings/settings-form"

export default async function ParametresPage() {
  const session = await getServerSession(authOptions)
  const user = session?.user

  if (user?.role !== 'SUPER_ADMIN') {
    return (
      <DashboardShell user={user} title="Paramètres" description="Accès non autorisé.">
        <div className="text-center py-12 text-gray-500">
          Seul le Super Administrateur peut accéder aux paramètres.
        </div>
      </DashboardShell>
    )
  }

  const settings = await prisma.schoolSetting.findFirst()

  return (
    <DashboardShell user={user} title="Paramètres de l'établissement" description="Configurez les informations du Collège Adora.">
      <Card>
        <CardHeader><CardTitle>Informations de l'établissement</CardTitle></CardHeader>
        <CardContent>
          <SettingsForm initialData={settings} />
        </CardContent>
      </Card>
    </DashboardShell>
  )
}
