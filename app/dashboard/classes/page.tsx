import { getSession } from "@/lib/auth"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"
import { ClassesClient } from "@/components/classes-client"

export default async function ClassesPage() {
  const session = await getSession()
  const user = session?.user

  return (
    <DashboardShell user={user} title="Gestion des classes" description="Gérez les classes et effectifs."
      actions={<Link href="/dashboard/classes/new"><Button className="bg-blue-700 hover:bg-blue-800"><PlusCircle className="mr-2 h-4 w-4" /> Nouvelle classe</Button></Link>}
    >
      <ClassesClient />
    </DashboardShell>
  )
}
