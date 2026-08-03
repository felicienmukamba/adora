import { getSession } from "@/lib/auth"
import { DashboardShell } from "@/components/dashboard-shell"
import { StudentForm } from "@/components/students/student-form"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default async function NewElevePage() {
  const session = await getSession()
  const user = session?.user

  return (
    <DashboardShell
      user={user}
      title="Nouvel élève"
      description="Ajouter un nouvel élève au système."
      actions={
        <Link href="/dashboard/eleves">
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" /> Retour à la liste
          </Button>
        </Link>
      }
    >
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <StudentForm />
      </div>
    </DashboardShell>
  )
}
