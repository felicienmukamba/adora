import { getSession } from "@/lib/auth"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"
import { PeriodesClient } from "@/components/periodes-client"

export default async function PeriodesPage() {
  const session = await getSession()
  const user = session?.user

  return (
    <DashboardShell user={user} title="Périodes d'évaluation" description="Gérez les trimestres et semestres."
      actions={<Link href="/dashboard/periodes/new"><Button className="bg-blue-700 hover:bg-blue-800"><PlusCircle className="mr-2 h-4 w-4" /> Nouvelle période</Button></Link>}
    >
      <PeriodesClient />
    </DashboardShell>
  )
}
