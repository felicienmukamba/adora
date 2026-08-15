import { getSession } from "@/lib/auth"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"
import { DocumentsClient } from "@/components/documents-client"

export default async function DocumentsPage() {
  const session = await getSession()
  const user = session?.user

  return (
    <DashboardShell
      user={user}
      title="Centre d'archives"
      description="Consultez et gérez les pièces scolaires numérisées."
      actions={
        <Link href="/dashboard/documents/new">
          <Button className="bg-blue-700 hover:bg-blue-800">
            <PlusCircle className="mr-2 h-4 w-4" /> Ajouter une pièce
          </Button>
        </Link>
      }
    >
      <DocumentsClient />
    </DashboardShell>
  )
}
