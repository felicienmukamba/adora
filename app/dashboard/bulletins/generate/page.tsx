import { getSession } from "@/lib/auth"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default async function GenerateBulletinsPage() {
  const session = await getSession()
  const user = session?.user

  return (
    <DashboardShell
      user={user}
      title="Générer les bulletins"
      description="Génération automatique des bulletins scolaires."
    >
      <div className="flex flex-col items-center justify-center py-12">
        <div className="text-center space-y-4">
          <h3 className="text-lg font-medium">Génération de bulletins</h3>
          <p className="text-gray-500">Cette fonctionnalité sera bientôt disponible.</p>
          <Link href="/dashboard/bulletins">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" /> Retour aux bulletins
            </Button>
          </Link>
        </div>
      </div>
    </DashboardShell>
  )
}
