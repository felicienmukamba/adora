import { getSession } from "@/lib/auth"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"
import { RetraitsClient } from "@/components/retraits-client"

export default async function RetraitsPage() {
  const session = await getSession()
  const user = session?.user

  return (
    <DashboardShell
      user={user}
      title="Cahier de retrait"
      description="Suivi des dossiers sortis, retournés et en retard."
      actions={
        <Link href="/dashboard/retraits/new">
          <Button className="bg-blue-700 hover:bg-blue-800">
            <PlusCircle className="mr-2 h-4 w-4" /> Enregistrer un retrait
          </Button>
        </Link>
      }
    >
      <RetraitsClient />
    </DashboardShell>
  )
}
