import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { DashboardShell } from "@/components/dashboard-shell"
import { DataTable } from "@/components/ui/data-table"

export default async function AuditPage() {
  const session = await getSession()
  const user = session?.user

  if (user?.role !== 'SUPER_ADMIN') {
    return (
      <DashboardShell user={user} title="Journal d'audit" description="Accès non autorisé.">
        <div className="text-center py-12 text-gray-500">
          Vous n'avez pas les permissions nécessaires pour consulter le journal d'audit.
        </div>
      </DashboardShell>
    )
  }

  const logs = await prisma.auditLog.findMany({
    include: { user: { select: { firstName: true, lastName: true } } },
    orderBy: { createdAt: 'desc' },
    take: 200,
  })

  const data = logs.map((l) => ({
    id: l.id,
    userName: `${l.user.firstName} ${l.user.lastName}`,
    action: l.action,
    entityType: l.entityType,
    entityId: l.entityId.substring(0, 8) + '...',
    success: l.success,
    createdAt: l.createdAt.toLocaleString('fr-FR'),
  }))

  return (
    <DashboardShell user={user} title="Journal d'audit" description="Historique des actions sensibles du système.">
      <DataTable
        columns={[]}
        data={data}
        searchKey=""
        searchPlaceholder="Rechercher par action..."
      />
    </DashboardShell>
  )
}
