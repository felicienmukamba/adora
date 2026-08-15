import { getSession } from "@/lib/auth"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"
import { AcademicYearsClient } from "@/components/academic-years-client"

export default async function AnneesScolairesPage() {
  const session = await getSession()
  const user = session?.user

  return (
    <DashboardShell
      user={user}
      title="Années scolaires"
      description="Gérez les années scolaires du Collège Adora."
      actions={
        <Link href="/dashboard/annees-scolaires/new">
          <Button className="bg-blue-700 hover:bg-blue-800">
            <PlusCircle className="mr-2 h-4 w-4" /> Nouvelle année
          </Button>
        </Link>
      }
    >
      <AcademicYearsClient />
    </DashboardShell>
  )
}
