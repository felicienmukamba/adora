import { getSession } from "@/lib/auth"
import { DashboardShell } from "@/components/dashboard-shell"
import { RolesClient } from "@/components/roles-client"

export default async function RolesPage() {
  const session = await getSession()
  const user = session?.user

  return (
    <DashboardShell user={user} title="Gestion des rôles" description="Consultez les rôles et permissions du système.">
      <RolesClient />
    </DashboardShell>
  )
}
